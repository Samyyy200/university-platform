/* Requests page: catalog, submission form (needs a student account) and the
   list of the student's own requests with their status. */
(function () {
  'use strict';
  const FS = window.FS;
  const esc = FS.esc;
  const listEl = document.getElementById('demandeList');
  const mineEl = document.getElementById('myRequests');
  if (!listEl) return;

  const INPUT = 'w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white text-sm placeholder-slate-400 focus:outline-none focus:border-amber-400/60';
  let types = [];

  /* ---- Catalog --------------------------------------------------------- */
  function renderTypes() {
    listEl.innerHTML = types.map((d) => `
      <button type="button" data-type-code="${esc(d.code)}" class="glass-card w-full rounded-2xl px-6 sm:px-8 py-5 flex items-center justify-between text-left group">
        <div>
          <span class="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">${esc(d.tag)}</span>
          <h3 class="font-serif text-2xl sm:text-3xl text-white mt-0.5 group-hover:text-amber-300 transition-colors">${esc(d.title)}</h3>
        </div>
        <svg class="w-6 h-6 text-slate-400 group-hover:text-amber-300 group-hover:translate-x-1.5 transition-all flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
      </button>`).join('') || '<div class="glass-card rounded-2xl p-8 text-center text-slate-400 text-sm">No request type is available yet.</div>';
  }

  async function loadTypes() {
    listEl.innerHTML = '<div class="glass-card rounded-2xl p-8 text-center text-slate-400 text-sm">Loading…</div>';
    try {
      types = await FS.api.get('requests', '/api/requests/types/');
      renderTypes();
    } catch (err) {
      listEl.innerHTML = `<div class="glass-card rounded-2xl p-8 text-center text-sm text-slate-300">${esc(err.message)}
        <div><button type="button" id="retryTypes" class="btn-gold mt-5 px-5 py-2.5 rounded-xl text-sm font-semibold">Try again</button></div></div>`;
      document.getElementById('retryTypes').addEventListener('click', loadTypes);
    }
  }

  /* ---- Modal with the form ------------------------------------------------ */
  function openType(item) {
    const u = FS.auth.user();
    const head = `
      <span class="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">${esc(item.tag)}</span>
      <h3 class="font-serif text-3xl text-white mt-1 mb-3">${esc(item.title)}</h3>
      <p class="text-sm text-slate-300 leading-relaxed mb-5">${esc(item.description)}</p>`;

    if (!u) {
      FS.openModal(`${head}
        <p class="text-sm text-slate-400 mb-4">Sign in with your student account to send this request.</p>
        <button type="button" id="signInToSubmit" class="btn-gold w-full py-3 rounded-xl text-sm font-semibold">Sign in</button>`);
      document.getElementById('signInToSubmit').addEventListener('click', () => FS.auth.openLogin(() => openType(item)));
      return;
    }
    if (u.role !== 'student') {
      FS.openModal(`${head}<p class="text-sm text-slate-400">Staff accounts cannot send student requests. Use the <a class="text-amber-300 underline" href="${esc(FS.config.routes.staff)}">staff dashboard</a> to process them.</p>`);
      return;
    }

    FS.openModal(`${head}
      <form id="demandeForm" class="space-y-3" novalidate>
        <p class="text-xs text-slate-400">Sending as <span class="text-amber-300">${esc(u.full_name)}</span> (${esc(u.matricule)})</p>
        <label class="block text-xs text-slate-300">Message (optional)
          <textarea name="note" rows="3" maxlength="1000" class="${INPUT} mt-1" placeholder="Anything the administration should know"></textarea>
        </label>
        <label class="block text-xs text-slate-300">Supporting document (PDF, JPG or PNG, max 5 MB)
          <input name="attachment" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/png,image/jpeg" class="${INPUT} mt-1 file:mr-3 file:rounded-lg file:border-0 file:bg-amber-400 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-obsidian" />
        </label>
        <p id="demandeError" role="alert" class="hidden text-sm text-rose-300"></p>
        <button type="submit" class="btn-gold w-full py-3 rounded-xl text-sm font-semibold">Send the request</button>
      </form>`);

    const form = document.getElementById('demandeForm');
    const error = document.getElementById('demandeError');
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const file = form.elements.attachment.files[0];
      if (file && file.size > 5 * 1024 * 1024) {
        error.textContent = 'The file is larger than 5 MB.';
        error.classList.remove('hidden');
        return;
      }
      const data = new FormData();
      data.append('request_type', item.code);
      data.append('note', form.elements.note.value.trim());
      if (file) data.append('attachment', file);
      const submit = form.querySelector('button[type=submit]');
      submit.disabled = true;
      submit.classList.add('opacity-60');
      try {
        const created = await FS.api.post('requests', '/api/requests/submit/', { form: data, auth: true });
        FS.closeModal();
        FS.toast(`${item.title} sent — reference ${created.reference}`);
        loadMine();
        mineEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {
        error.textContent = err.status === 401 ? 'Your session expired. Please sign in again.' : err.message;
        error.classList.remove('hidden');
        submit.disabled = false;
        submit.classList.remove('opacity-60');
      }
    });
  }

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-type-code]');
    if (!btn) return;
    const item = types.find((t) => t.code === btn.dataset.typeCode);
    if (item) openType(item);
  });

  /* ---- My requests ------------------------------------------------------ */
  const title = (extra = '') => `
    <h2 class="font-serif text-3xl sm:text-4xl text-white mb-2">My requests</h2>${extra}`;

  async function loadMine() {
    if (!mineEl) return;
    const u = FS.auth.user();
    if (!u) {
      mineEl.innerHTML = `${title('<p class="text-sm text-slate-400 mb-5">Sign in to follow the status of your requests.</p>')}
        <button type="button" id="mineSignIn" class="btn-gold px-5 py-2.5 rounded-xl text-sm font-semibold">Sign in</button>`;
      document.getElementById('mineSignIn').addEventListener('click', () => FS.auth.openLogin());
      return;
    }
    if (u.role !== 'student') {
      mineEl.innerHTML = `${title(`<p class="text-sm text-slate-400">Open the <a class="text-amber-300 underline" href="${esc(FS.config.routes.staff)}">staff dashboard</a> to process student requests.</p>`)}`;
      return;
    }
    mineEl.innerHTML = `${title('<p class="text-sm text-slate-400">Loading…</p>')}`;
    try {
      const items = await FS.api.getAll('requests', '/api/requests/mine/', { auth: true });
      if (!items.length) {
        mineEl.innerHTML = `${title('<p class="text-sm text-slate-400">You have not sent any request yet. Pick one above to get started.</p>')}`;
        return;
      }
      mineEl.innerHTML = `${title()}<div class="space-y-4 mt-6">${items.map((r) => `
        <div class="glass-card rounded-2xl px-6 py-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="text-[11px] tracking-wider text-slate-400">${esc(r.reference)} · ${esc(FS.formatDate(r.submitted_at))}</span>
              <h3 class="font-serif text-2xl text-white">${esc(r.request_type.title)}</h3>
            </div>
            ${FS.statusBadge(r.status, r.status_label)}
          </div>
          ${r.staff_comment ? `<p class="text-sm text-slate-300 mt-3 border-l-2 border-amber-400/50 pl-3">${esc(r.staff_comment)}</p>` : ''}
        </div>`).join('')}</div>`;
    } catch (err) {
      mineEl.innerHTML = `${title(`<p class="text-sm text-rose-300">${esc(err.message)}</p>`)}`;
    }
  }

  FS.auth.onChange(loadMine);
  loadTypes();
  loadMine();
})();
