/* Tiny API client: talks to the four microservices, keeps the JWT session
   in localStorage and refreshes the access token when it expires. */
(function () {
  'use strict';
  const FS = window.FS;
  const KEY = 'fs_session';

  /* ---- Session storage ------------------------------------------------- */
  FS.session = {
    get() {
      try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (_) { return null; }
    },
    set(value) {
      try { localStorage.setItem(KEY, JSON.stringify(value)); } catch (_) { /* private mode */ }
    },
    clear() {
      try { localStorage.removeItem(KEY); } catch (_) { /* ignore */ }
    },
  };

  /* ---- Errors ---------------------------------------------------------- */
  function messageFrom(data, status) {
    if (status === 0) return 'Cannot reach the server. Check your connection and try again.';
    if (!data) return `Unexpected error (${status}).`;
    if (typeof data === 'string') return data;
    if (data.detail) return String(data.detail);
    const parts = [];
    Object.entries(data).forEach(([field, value]) => {
      const text = Array.isArray(value) ? value.join(' ') : String(value);
      parts.push(field === 'non_field_errors' ? text : `${field}: ${text}`);
    });
    return parts.join(' ') || `Unexpected error (${status}).`;
  }

  class ApiError extends Error {
    constructor(status, data) {
      super(messageFrom(data, status));
      this.status = status;
      this.data = data;
    }
  }
  FS.ApiError = ApiError;

  /* ---- Low level --------------------------------------------------------- */
  function buildUrl(service, path, params) {
    const origin = (FS.config.api[service] || '').replace(/\/$/, '');
    let url = origin + path;
    if (params) {
      const qs = new URLSearchParams();
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') qs.append(k, v);
      });
      const text = qs.toString();
      if (text) url += (url.includes('?') ? '&' : '?') + text;
    }
    return url;
  }

  async function send(url, { method, body, form, token, raw }) {
    const headers = { Accept: 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    let payload;
    if (form) {
      payload = form; // the browser sets the multipart boundary
    } else if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
      payload = JSON.stringify(body);
    }
    let res;
    try {
      res = await fetch(url, { method, headers, body: payload });
    } catch (_) {
      throw new ApiError(0, null);
    }
    if (raw) {
      if (res.status === 401) throw new ApiError(401, null);
      return res;
    }
    let data = null;
    const text = await res.text();
    if (text) { try { data = JSON.parse(text); } catch (_) { data = text; } }
    if (!res.ok) throw new ApiError(res.status, data);
    return data;
  }

  let refreshing = null;
  async function refreshAccess() {
    const session = FS.session.get();
    if (!session || !session.refresh) throw new ApiError(401, { detail: 'Session expired.' });
    if (!refreshing) {
      refreshing = send(buildUrl('auth', '/api/auth/refresh/'), {
        method: 'POST', body: { refresh: session.refresh },
      }).then((data) => {
        FS.session.set({ ...session, access: data.access, refresh: data.refresh || session.refresh });
        return data.access;
      }).finally(() => { refreshing = null; });
    }
    return refreshing;
  }

  function expire() {
    FS.session.clear();
    FS.auth?.refreshUi();
  }

  /* options: { method, params, body, form, auth (send the JWT), raw } */
  async function request(service, path, options = {}) {
    const opts = { method: 'GET', ...options };
    const url = buildUrl(service, path, opts.params);
    const session = opts.auth ? FS.session.get() : null;
    try {
      return await send(url, { ...opts, token: session && session.access });
    } catch (err) {
      if (!(err instanceof ApiError) || err.status !== 401 || !opts.auth || !session) throw err;
      try {
        const access = await refreshAccess();
        return await send(url, { ...opts, token: access });
      } catch (err2) {
        if (err2 instanceof ApiError && err2.status === 401) expire();
        throw err2;
      }
    }
  }

  FS.api = {
    request,
    get: (service, path, options) => request(service, path, { ...options, method: 'GET' }),
    post: (service, path, options) => request(service, path, { ...options, method: 'POST' }),
    patch: (service, path, options) => request(service, path, { ...options, method: 'PATCH' }),

    /* Follow DRF pagination and return every item (small collections only). */
    async getAll(service, path, options = {}) {
      let page = await request(service, path, { ...options, method: 'GET' });
      if (Array.isArray(page)) return page;
      const items = [...page.results];
      let guard = 0;
      while (page.next && guard++ < 20) {
        const next = new URL(page.next);
        page = await request(service, next.pathname + next.search, { ...options, method: 'GET' });
        items.push(...page.results);
      }
      return items;
    },

    /* Download a private file with the JWT and hand it to the browser. */
    async download(service, path, filename) {
      const res = await request(service, path, { auth: true, raw: true });
      if (!res.ok) throw new ApiError(res.status, null);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    },
  };
})();
