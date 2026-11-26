(function () {
  'use strict';
  const FS = window.FS;
  const esc = FS.esc;
  const list = document.getElementById('profList');
  const search = document.getElementById('profSearchInput');
  if (!list) return;

  let professors = [];

  function render(filter = '') {
    const q = filter.trim().toLowerCase();
    const filtered = professors.filter((p) =>
      p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q));
    if (!filtered.length) {
      list.innerHTML = `<div class="glass-card rounded-2xl p-8 text-center text-slate-400 text-sm">${
        professors.length ? `Aucun professeur trouvé pour "${esc(filter)}".` : 'Aucun professeur enregistré.'}</div>`;
      return;
    }
    list.innerHTML = filtered.map((p) => `
      <div class="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div class="flex items-center gap-5">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400/20 to-indigo-500/20 border border-white/15 flex items-center justify-center text-amber-300 font-serif text-3xl flex-shrink-0">${esc(p.name.charAt(0))}</div>
          <div>
            <h3 class="font-serif text-3xl text-white">${esc(p.name)}</h3>
            <p class="text-sm text-slate-300 mt-1">email: <span class="text-amber-300">${esc(p.email)}</span></p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button type="button" data-copy="${esc(p.email)}" class="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition">Copier email</button>
          <button type="button" data-prof-id="${p.id}" class="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400/15 hover:bg-amber-400 hover:text-obsidian border border-amber-400/30 text-amber-300 text-sm font-medium transition">
            <span>Show more</span><span class="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>`).join('');
  }

  async function load() {
    list.innerHTML = '<div class="glass-card rounded-2xl p-8 text-center text-slate-400 text-sm">Loading…</div>';
    try {
      professors = await FS.api.getAll('academic', '/api/academic/professors/');
      render(search ? search.value : '');
    } catch (err) {
      list.innerHTML = `<div class="glass-card rounded-2xl p-8 text-center text-sm text-slate-300">${esc(err.message)}
        <div><button type="button" id="retryProf" class="btn-gold mt-5 px-5 py-2.5 rounded-xl text-sm font-semibold">Try again</button></div></div>`;
      document.getElementById('retryProf').addEventListener('click', load);
    }
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (__) { /* ignore */ }
      ta.remove();
    }
  }

  search?.addEventListener('input', (e) => render(e.target.value));
  list.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      copy(copyBtn.dataset.copy);
      FS.toast(`Email copié : ${copyBtn.dataset.copy}`);
      return;
    }
    const btn = e.target.closest('[data-prof-id]');
    if (!btn) return;
    const p = professors.find((x) => String(x.id) === btn.dataset.profId);
    if (!p) return;
    FS.openModal(`
      <span class="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">${esc(p.department_block)}</span>
      <h3 class="font-serif text-3xl text-white mt-1 mb-2">${esc(p.name)}</h3>
      <p class="text-sm text-slate-300 mb-5">Adresse : <span class="text-amber-300">${esc(p.email)}</span></p>
      <a href="mailto:${esc(p.email)}" class="btn-gold inline-flex items-center justify-center w-full py-3 rounded-xl text-sm font-semibold">Send email →</a>
    `);
  });

  load();
})();
