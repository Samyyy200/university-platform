/* Staff dashboard: list requests, change status, leave a comment. */
(function () {
  'use strict';
  const FS = window.FS;
  const esc = FS.esc;
  const root = document.getElementById('staffRoot');
  if (!root) return;

  const INPUT = 'px-3 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-white text-sm placeholder-slate-400 focus:outline-none focus:border-amber-400/60';
  const STATUSES = [
    ['submitted', 'Submitted'], ['in_review', 'In review'], ['approved', 'Approved'],
    ['rejected', 'Rejected'], ['ready', 'Ready for pick-up'],
  ];
  const state = { status: '', q: '', page: 1 };

  function gate(message) {
    root.innerHTML = `
      <div class="glass-card rounded-2xl p-8 text-center">
        <p class="text-slate-300 text-sm">${esc(message)}</p>
        <button type="button" id="staffSignIn" class="btn-gold mt-5 px-5 py-2.5 rounded-xl text-sm font-semibold">Sign in</button>
      </div>`;
    document.getElementById('staffSignIn').addEventListener('click', () => FS.auth.openLogin());
  }

  function shell() {
    root.innerHTML = `
      <div class="glass-card rounded-2xl p-5 flex flex-col md:flex-row gap-3 md:items-center justify-between mb-6">
        <input id="staffSearch" type="search" placeholder="Search by name or matricule" value="${esc(state.q)}" class="${INPUT} md:w-80" />
        <select id="staffStatus" class="${INPUT}" aria-label="Filter by status">
          <option value="">All statuses</option>
          ${STATUSES.map(([v, l]) => `<option value="${v}" ${state.status === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
      </div>
      <div id="staffList" class="space-y-4"></div>
      <div id="staffPager" class="flex items-center justify-between mt-6 text-sm text-slate-400"></div>`;
    document.getElementById('staffSearch').addEventListener('input', FS.debounce((e) => {
      state.q = e.target.value.trim(); state.page = 1; load();
    }, 300));
    document.getElementById('staffStatus').addEventListener('change', (e) => {
      state.status = e.target.value; state.page = 1; load();
    });
  }

  function card(r) {
    return `
      <div class="glass-card rounded-2xl px-6 py-5" data-id="${r.id}">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span class="text-[11px] tracking-wider text-slate-400">${esc(r.reference)} · ${esc(FS.formatDate(r.submitted_at))}</span>
            <h3 class="font-serif text-2xl text-white">${esc(r.request_type.title)}</h3>
            <p class="text-sm text-slate-300">${esc(r.full_name)} · <span class="text-amber-300">${esc(r.matricule)}</span></p>
          </div>
          ${FS.statusBadge(r.status, r.status_label)}
        </div>
        ${r.note ? `<p class="text-sm text-slate-300 mt-3 whitespace-pre-line">${esc(r.note)}</p>` : ''}
        <div class="mt-4 flex flex-col lg:flex-row gap-3 lg:items-center">
          <select data-field="status" class="${INPUT}" aria-label="Status">
            ${STATUSES.map(([v, l]) => `<option value="${v}" ${r.status === v ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
          <input data-field="staff_comment" type="text" maxlength="1000" value="${esc(r.staff_comment)}" placeholder="Message to the student (optional)" class="${INPUT} flex-1" />
          <button type="button" data-save class="btn-gold px-5 py-2.5 rounded-xl text-sm font-semibold">Save</button>
          ${r.has_attachment ? `<button type="button" data-download class="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition">Download document</button>` : ''}
        </div>
      </div>`;
  }

  async function load() {
    const user = FS.auth.user();
    if (!user) return gate('Sign in with a staff account to see the student requests.');
    if (user.role !== 'staff') return gate('This page is reserved for staff accounts. Sign in with one to continue.');
    if (!document.getElementById('staffList')) shell();
    const list = document.getElementById('staffList');
    const pager = document.getElementById('staffPager');
    list.innerHTML = '<div class="glass-card rounded-2xl p-8 text-center text-slate-400 text-sm">Loading…</div>';
    try {
      const data = await FS.api.get('requests', '/api/requests/manage/', {
        auth: true, params: { status: state.status, q: state.q, page: state.page },
      });
      list.innerHTML = data.results.map(card).join('')
        || '<div class="glass-card rounded-2xl p-8 text-center text-slate-400 text-sm">No request matches these filters.</div>';
      pager.innerHTML = `
        <span>${data.count} request${data.count === 1 ? '' : 's'}</span>
        <div class="flex gap-2">
          <button type="button" data-page="${state.page - 1}" ${data.previous ? '' : 'disabled'} class="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/10 disabled:opacity-40">Previous</button>
          <button type="button" data-page="${state.page + 1}" ${data.next ? '' : 'disabled'} class="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/10 disabled:opacity-40">Next</button>
        </div>`;
    } catch (err) {
      list.innerHTML = `<div class="glass-card rounded-2xl p-8 text-center text-sm text-rose-300">${esc(err.message)}</div>`;
    }
  }

  root.addEventListener('click', async (e) => {
    const pageBtn = e.target.closest('[data-page]');
    if (pageBtn && !pageBtn.disabled) { state.page = Number(pageBtn.dataset.page); load(); return; }

    const cardEl = e.target.closest('[data-id]');
    if (!cardEl) return;
    const id = cardEl.dataset.id;

    if (e.target.closest('[data-save]')) {
      const btn = e.target.closest('[data-save]');
      btn.disabled = true;
      try {
        await FS.api.patch('requests', `/api/requests/manage/${id}/`, {
          auth: true,
          body: {
            status: cardEl.querySelector('[data-field=status]').value,
            staff_comment: cardEl.querySelector('[data-field=staff_comment]').value,
          },
        });
        FS.toast('Request updated — the student has been notified');
        load();
      } catch (err) {
        FS.toast(err.message);
        btn.disabled = false;
      }
    } else if (e.target.closest('[data-download]')) {
      try {
        await FS.api.download('requests', `/api/requests/${id}/attachment/`, `request-${id}`);
      } catch (err) {
        FS.toast(err.status === 404 ? 'No document found.' : err.message);
      }
    }
  });

  FS.auth.onChange(() => { root.innerHTML = ''; load(); });
  load();
})();
