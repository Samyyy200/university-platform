/* Curriculum pages (Computer Science, ST, Mathematics).
   Data comes from the academic service: GET /api/academic/curriculum/<code>/ */
(function () {
  'use strict';
  const FS = window.FS;
  const esc = FS.esc;
  const root = document.getElementById('portalRoot');
  if (!root) return;

  const LMD_CATEGORIES = {
    math: {
      label: 'Mathematics',
      badge: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19h16M4 5h16l-6 7 6 7"/></svg>'
    },
    info: {
      label: 'Computer Science',
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m8 9 3 3-3 3m5 0h3M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/></svg>'
    },
    phys: {
      label: 'Physics',
      badge: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/></svg>'
    },
    elec: {
      label: 'Electronics',
      badge: 'bg-amber-400/15 text-amber-300 border-amber-400/35',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>'
    },
    comp: {
      label: 'Complementary Subjects',
      badge: 'bg-slate-400/15 text-slate-300 border-slate-400/30',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>'
    }
  };

  function createLmdPortal(filiereKey, root, data) {
    const state = {
      cat: 'all',
      query: ''
    };

    function renderModuleCard(m, yr, sem) {
      const catInfo = LMD_CATEGORIES[m.cat] || LMD_CATEGORIES.comp;
      return `
        <div class="w-full flex items-start gap-3.5 px-5 py-4 rounded-xl bg-white/[0.05] hover:bg-amber-400/15 border border-white/10 hover:border-amber-400/50 text-left transition-all duration-300 group">
          <div class="w-9 h-9 rounded-lg border ${catInfo.badge} flex items-center justify-center shrink-0 mt-0.5">
            ${catInfo.icon}
          </div>
          <div class="min-w-0 flex-1">
            <div class="font-medium text-base text-white group-hover:text-amber-300 transition-colors">${esc(m.name)}</div>
            <div class="flex flex-wrap items-center gap-1.5 mt-2">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-medium border ${catInfo.badge}">${catInfo.label}</span>
              <span class="px-2 py-0.5 rounded-md bg-white/[0.06] text-[11px] text-slate-300 border border-white/10">${esc(data.filiere)}</span>
              <span class="px-2 py-0.5 rounded-md bg-amber-400/10 text-[11px] text-amber-300 border border-amber-400/25 font-medium">${esc(yr.code)}</span>
              <span class="px-2 py-0.5 rounded-md bg-white/[0.06] text-[11px] text-slate-200 border border-white/10">${esc(sem)}</span>
            </div>
          </div>
        </div>
      `;
    }

    function renderCycleGroup(cycleTitle, cycleSub, yearsSlice, defaultOpenFirst) {
      const yearsHtml = yearsSlice.map((yr, idx) => {
        const isOpenYear = defaultOpenFirst && idx === 0;
        const totalMods = Object.values(yr.semesters).reduce((s, a) => s + a.length, 0);

        const semsHtml = yr.tabs.map((sem, sIdx) => {
          const mods = yr.semesters[sem] || null;
          const filtered = mods ? mods.filter(m => state.cat === 'all' || m.cat === state.cat) : null;
          const semLabel = sem === 'M1' ? 'Programme M1' : sem;
          const isSemOpen = sIdx === 0 || (mods && mods.length > 0 && sIdx === yr.tabs.indexOf(yr.defaultSem));

          let bodyHtml = '';
          if (!mods) {
            bodyHtml = `<div class="px-4 py-4 rounded-xl bg-white/[0.02] border border-dashed border-white/15 text-sm text-slate-400 italic">Program not provided</div>`;
          } else if (filtered.length === 0) {
            bodyHtml = `<div class="px-4 py-4 rounded-xl bg-white/[0.02] border border-dashed border-white/15 text-sm text-slate-400">No modules in this category.</div>`;
          } else {
            bodyHtml = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${filtered.map(m => renderModuleCard(m, yr, sem)).join('')}</div>`;
          }

          return `
            <div class="accordion-item ${isSemOpen ? 'open' : ''} rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden sm:ml-6">
              <button type="button" class="accordion-trigger w-full px-5 py-3.5 flex items-center justify-between text-left">
                <div class="flex items-center gap-3">
                  <span class="font-serif text-xl sm:text-2xl text-amber-300">${esc(semLabel)}</span>
                  <span class="text-xs text-slate-400">${mods ? mods.length + ' modules' : 'Program not provided'}</span>
                </div>
                <svg class="accordion-chevron w-5 h-5 text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <div class="accordion-content px-5 pb-4">
                ${bodyHtml}
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="accordion-item ${isOpenYear ? 'open' : ''} rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden sm:ml-6">
            <button type="button" class="accordion-trigger w-full px-6 py-4 flex items-center justify-between text-left">
              <div>
                <span class="font-serif text-2xl sm:text-3xl text-slate-100">${esc(yr.code)} — ${esc(yr.title)}</span>
                <span class="block text-xs text-amber-300/90 mt-0.5">${esc(yr.specialite)} • ${totalMods} modules</span>
              </div>
              <svg class="accordion-chevron w-5 h-5 text-slate-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div class="accordion-content px-6 pb-5 space-y-3">
              ${semsHtml}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="accordion-item open glass-card rounded-2xl overflow-hidden">
          <button type="button" class="accordion-trigger w-full px-6 sm:px-8 py-5 flex items-center justify-between text-left">
            <div>
              <span class="font-serif text-3xl sm:text-4xl text-white">${cycleTitle}</span>
              <span class="block text-xs text-slate-400 mt-0.5">${cycleSub}</span>
            </div>
            <svg class="accordion-chevron w-6 h-6 text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="accordion-content px-6 sm:px-8 pb-6 space-y-4">
            ${yearsHtml}
          </div>
        </div>
      `;
    }

    function render() {
      const q = state.query.trim().toLowerCase();
      const catButtonsHtml = [
        { key: 'all', label: 'All' },
        ...Object.entries(LMD_CATEGORIES).map(([k, v]) => ({ key: k, label: v.label }))
      ].map(c => {
        const active = state.cat === c.key;
        return `<button type="button" data-lmd-cat="${c.key}" class="px-3 py-1.5 rounded-full text-xs font-medium border transition ${active ? 'bg-amber-400 text-obsidian border-amber-400 font-semibold' : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-amber-400/40 hover:text-white'}">${c.label}</button>`;
      }).join('');

      let mainContent = '';
      if (q) {
        const results = [];
        data.years.forEach(yr => {
          Object.entries(yr.semesters).forEach(([sem, mods]) => {
            mods.forEach(m => {
              if (m.name.toLowerCase().includes(q) && (state.cat === 'all' || m.cat === state.cat)) {
                results.push({ m, yr, sem });
              }
            });
          });
        });
        mainContent = `
          <div class="glass-card rounded-2xl p-6 sm:p-8 lmd-animate-in">
            <h2 class="font-serif text-2xl sm:text-3xl text-white mb-4">Results for "${esc(state.query)}" (${results.length})</h2>
            ${results.length === 0
              ? '<p class="text-sm text-slate-400">No modules found.</p>'
              : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${results.map(r => renderModuleCard(r.m, r.yr, r.sem)).join('')}</div>`
            }
          </div>
        `;
      } else {
        if (filiereKey === 'info') {
          mainContent = `
            <div class="space-y-5 lmd-animate-in">
              ${renderCycleGroup('Computer Science Engineering (Years 1 — 5)', esc(data.filiere) + ' • Software Engineering • S1 to S10', data.years, true)}
            </div>
          `;
        } else {
          const licenceYears = data.years.filter(y => y.code.startsWith('L'));
          const masterYears = data.years.filter(y => y.code.startsWith('M'));
          mainContent = `
            <div class="space-y-5 lmd-animate-in">
              ${renderCycleGroup('Bachelor (L1 — L3)', esc(data.filiere) + ' • Year 1, Year 2 &amp; Year 3', licenceYears, true)}
              ${renderCycleGroup('Master (M1 — M2)', esc(data.filiere) + ' • Master 1 &amp; Master 2', masterYears, false)}
            </div>
          `;
        }
      }

      root.innerHTML = `
        <div class="space-y-6">
          <div class="glass-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="relative flex-1 max-w-md">
              <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="text" data-lmd-search value="${esc(state.query)}" placeholder="Search a module in ${esc(data.shortName)}..." class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400/60" />
            </div>
            <div class="flex flex-wrap items-center gap-2">
              ${catButtonsHtml}
            </div>
          </div>
          ${mainContent}
        </div>
      `;

      root.querySelectorAll('[data-lmd-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.cat = btn.dataset.lmdCat;
          render();
        });
      });
      const searchInp = root.querySelector('[data-lmd-search]');
      if (searchInp) {
        searchInp.addEventListener('input', (e) => {
          const pos = e.target.selectionStart;
          state.query = e.target.value;
          render();
          const nextInp = root.querySelector('[data-lmd-search]');
          if (nextInp) {
            nextInp.focus();
            nextInp.setSelectionRange(pos, pos);
          }
        });
      }
    }

    render();
  }

  /* The API returns program -> years -> semesters -> modules. The renderer
     below works with a flatter shape, so convert once. */
  function normalize(program) {
    return {
      filiere: program.name,
      shortName: program.short_name || program.name,
      years: program.years.map((y) => {
        const semesters = {};
        y.semesters.forEach((s) => {
          if (s.modules.length) semesters[s.code] = s.modules.map((m) => ({ name: m.name, cat: m.category }));
        });
        return {
          code: y.code,
          title: y.title,
          specialite: y.specialty,
          defaultSem: y.default_semester || (y.semesters[0] && y.semesters[0].code),
          tabs: y.semesters.map((s) => s.code),
          semesters,
        };
      }),
    };
  }

  function showError(err) {
    root.innerHTML = `
      <div class="glass-card rounded-2xl p-8 text-center">
        <p class="text-slate-300 text-sm">${esc(err.message || 'Could not load the curriculum.')}</p>
        <button type="button" id="retryCurriculum" class="btn-gold mt-5 px-5 py-2.5 rounded-xl text-sm font-semibold">Try again</button>
      </div>`;
    document.getElementById('retryCurriculum').addEventListener('click', load);
  }

  async function load() {
    root.innerHTML = '<div class="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">Loading curriculum…</div>';
    const code = root.dataset.program;
    try {
      const program = await FS.api.get('academic', `/api/academic/curriculum/${encodeURIComponent(code)}/`);
      createLmdPortal(code, root, normalize(program));
      FS.triggerReveals();
    } catch (err) {
      showError(err);
    }
  }

  document.getElementById('lmdInfoBtn')?.addEventListener('click', () => {
    FS.openModal(`
      <span class="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">Parcours LMD</span>
      <h3 class="font-serif text-3xl text-white mt-1 mb-3">Computer Science LMD</h3>
      <p class="text-sm text-slate-300 leading-relaxed mb-5">Cursus Licence (L1, L2, L3) et Master (M1, M2) en Informatique au sein du Département d’Informatique (Bloc 5).</p>
      <button type="button" id="lmdCloseBtn" class="btn-gold px-5 py-2.5 rounded-xl text-sm font-semibold">Compris</button>
    `);
    document.getElementById('lmdCloseBtn')?.addEventListener('click', FS.closeModal);
  });

  load();
})();
