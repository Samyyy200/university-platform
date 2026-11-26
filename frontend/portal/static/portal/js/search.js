/* Global search: pages + request types (cached) + modules/professors (API). */
(function () {
  'use strict';
  const FS = window.FS;
  const esc = FS.esc;

  const modalEl = document.getElementById('searchModal');
  const input = document.getElementById('globalSearchInput');
  const results = document.getElementById('globalSearchResults');
  if (!modalEl || !input || !results) return;

  const PAGES = [
    { label: 'Accueil — Bienvenue à l’université', page: 'accueil' },
    { label: 'MAP INIM — Plan de la Faculté des Sciences', page: 'map' },
    { label: 'Informatique — Ingénieur (Génie Logiciel 1ère - 5ème)', page: 'informatique' },
    { label: 'Informatique LMD', page: 'informatique' },
    { label: 'Filière Sciences et Technologies (ST) — L1, L2, L3, M1, M2', page: 'st' },
    { label: 'Filière Mathématiques (MI) — L1, L2, L3, M1, M2', page: 'mi' },
    { label: 'Mon espace — Se connecter', page: 'demande' },
  ];

  let requestTypes = null; // cached after first load
  let remote = { modules: [], professors: [] };
  let seq = 0;

  const pageFor = (program) => (program === 'info' ? 'informatique' : program);

  function items(query) {
    const q = query.trim().toLowerCase();
    const list = [...PAGES];
    (requestTypes || []).forEach((t) => list.push({ label: t.title, page: 'demande' }));
    const local = list.filter((i) => i.label.toLowerCase().includes(q));
    remote.modules.forEach((m) => local.push({
      label: `${m.name} — ${m.program_name} ${m.year} (${m.semester})`,
      page: pageFor(m.program),
    }));
    remote.professors.forEach((p) => local.push({ label: `${p.name} (${p.email})`, page: 'emails' }));
    return local;
  }

  function render(query = '') {
    const list = items(query);
    results.innerHTML = list.map((i) => `
      <button type="button" data-search-page="${esc(i.page)}" class="w-full text-left px-4 py-2.5 rounded-xl hover:bg-white/10 text-sm text-slate-200 flex items-center justify-between gap-3 transition">
        <span>${esc(i.label)}</span>
        <span class="text-xs text-amber-400 uppercase shrink-0">${esc(i.page)}</span>
      </button>`).join('') || '<p class="text-xs text-slate-400 px-4 py-3">Aucun résultat.</p>';
  }

  const remoteSearch = FS.debounce(async (query) => {
    const mine = ++seq;
    if (query.trim().length < 2) { remote = { modules: [], professors: [] }; render(query); return; }
    try {
      const data = await FS.api.get('academic', '/api/academic/search/', { params: { q: query.trim() } });
      if (mine !== seq) return; // a newer query is already running
      remote = data;
    } catch (_) {
      remote = { modules: [], professors: [] };
    }
    render(query);
  }, 250);

  async function loadRequestTypes() {
    if (requestTypes) return;
    try {
      requestTypes = await FS.api.get('requests', '/api/requests/types/');
    } catch (_) {
      requestTypes = [];
    }
    render(input.value);
  }

  function open() {
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    render('');
    setTimeout(() => input.focus(), 50);
    loadRequestTypes();
  }
  FS.closeSearch = function () {
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  };

  document.getElementById('openSearchBtn')?.addEventListener('click', open);
  document.getElementById('closeSearchBtn')?.addEventListener('click', FS.closeSearch);
  modalEl.addEventListener('click', (e) => { if (e.target === modalEl) FS.closeSearch(); });
  input.addEventListener('input', (e) => { render(e.target.value); remoteSearch(e.target.value); });
  results.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-page]');
    if (!btn) return;
    FS.closeSearch();
    FS.navigateTo(btn.dataset.searchPage);
  });
})();
