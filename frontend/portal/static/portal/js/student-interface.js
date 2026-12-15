(function () {
      // Exact data from the Figma prototype
      const DEMANDES = (window.PORTAL_ADMIN_DB && Array.isArray(window.PORTAL_ADMIN_DB.demands) ? window.PORTAL_ADMIN_DB.demands.filter(d => d.enabled !== false) : [
        {
          id: 'macaro',
          title: 'Demande de Macaro',
          tag: 'Carte de parking',
          intro: 'Le Macaro est la carte nécessaire pour accéder au parking universitaire avec un véhicule.',
          steps: [
            'Préparez une photo lisible de la carte grise du véhicule.',
            'Préparez une photo lisible du permis de conduire.',
            'Ajoutez deux photos d’identité récentes.',
            'Demandez la feuille de renseignements auprès de l’administrateur.',
            'Remplissez la feuille et déposez le dossier complet auprès de l’administration.',
          ],
          feature: 'photo',
        },
        {
          id: 'chifa',
          title: 'Demande de carte Chifa',
          tag: 'Sécurité sociale',
          intro: 'Préparez l’ensemble des documents suivants avant de déposer votre dossier.',
          steps: [
            'Deux photos d’identité récentes.',
            'Une copie du certificat de naissance.',
            'Une copie du certificat de scolarité.',
            'Une copie de la carte nationale d’identité.',
            'Un chèque barré.',
            'Déposez le dossier complet auprès du service concerné.',
          ],
        },
        {
          id: 'email-univ',
          title: 'Demande d’email universitaire',
          tag: 'Compte numérique',
          intro: 'La demande se fait directement par email auprès du service informatique.',
          steps: [
            'Préparez une copie numérique lisible du certificat de scolarité de l’année universitaire en cours.',
            'Rédigez un email en indiquant clairement votre nom, votre prénom et votre demande d’adresse universitaire.',
            'Joignez le certificat de scolarité à votre message.',
            'Envoyez le message à l’adresse indiquée ci-dessous.',
          ],
          feature: 'email',
        },
        {
          id: 'certificat',
          title: 'Demande de certificat de scolarité',
          tag: 'Certificat de scolarité',
          intro: 'Cette démarche s’effectue directement au sein du département d’informatique.',
          steps: [
            'Rendez-vous au département d’informatique.',
            'Montez au 1er étage.',
            'Présentez-vous à la bibliothèque du département.',
            'Demandez votre certificat de scolarité auprès du service présent sur place.',
          ],
        },
        {
          id: 'perte',
          title: 'Déclaration de perte de la carte',
          tag: 'Carte étudiante',
          intro: 'En cas de perte de votre carte étudiante, effectuez rapidement les vérifications suivantes.',
          steps: [
            'Renseignez-vous d’abord auprès du service de sécurité au cas où la carte aurait été retrouvée.',
            'Si la carte reste introuvable, rendez-vous au service de la scolarité.',
            'Signalez la perte et suivez les indications du service pour demander son remplacement.',
          ],
        },
        {
          id: 'minha',
          title: 'Demande Minha',
          tag: 'Bourse universitaire',
          intro: 'La demande de bourse universitaire Minha s’effectue en ligne sur la plateforme officielle eMinha.',
          steps: [
            'Préparez une photo d’identité récente et les documents administratifs demandés.',
            'Ouvrez la plateforme officielle eMinha à partir du bouton ci-dessous.',
            'Connectez-vous avec vos identifiants ou créez votre accès si la plateforme vous le demande.',
            'Vérifiez vos informations personnelles et universitaires.',
            'Complétez le formulaire de demande et ajoutez les documents demandés.',
            'Relisez attentivement votre dossier, puis validez l’inscription.',
            'Conservez la confirmation ou le numéro de suivi affiché après la validation.',
          ],
          feature: 'minha',
        },
      ]);

      const PROFESSORS = (window.PORTAL_ADMIN_DB && Array.isArray(window.PORTAL_ADMIN_DB.professors) ? window.PORTAL_ADMIN_DB.professors.map(p => ({...p, dept: p.dept || p.department || '', facultyName: ((window.PORTAL_ADMIN_DB.faculties || []).find(f => f.id === p.facultyId) || {}).name || ''})) : [
        {
          id: 'yahiaten',
          name: 'Yahiaten',
          email: 'yahiaten@gmail.com',
          dept: 'Département d’informatique',
          office: 'Bloc 5 — Département d’informatique',
          linkedin: 'https://www.linkedin.com/search/results/people/?keywords=Yahiaten%20Universit%C3%A9%20de%20Boumerd%C3%A8s',
        },
        {
          id: 'boulif',
          name: 'Boulif',
          email: 'boulif@gmail.com',
          dept: 'Département d’informatique',
          office: 'Bloc 5 — Département d’informatique',
          linkedin: 'https://www.linkedin.com/search/results/people/?keywords=Boulif%20Universit%C3%A9%20de%20Boumerd%C3%A8s',
        },
        {
          id: 'mokrani',
          name: 'Mokrani',
          email: 'mokrani@gmail.com',
          dept: 'Département d’informatique',
          office: 'Bloc 5 — Département d’informatique',
          linkedin: 'https://www.linkedin.com/search/results/people/?keywords=Mokrani%20Universit%C3%A9%20de%20Boumerd%C3%A8s',
        },
      ]);

      const SEARCH_INDEX = [
        { label: 'Accueil — Bienvenue a l’universite', page: 'accueil' },
        { label: 'MAP INIM — Plan de la Faculté des Sciences', page: 'map' },
        ...DEMANDES.map(d => ({ label: d.title, page: 'demande' })),
        { label: 'INIM — Faculté des Sciences', page: 'inim' },
        { label: 'Informatique — Ingénieur (Génie Logiciel 1ère - 5ème)', page: 'infoEngineer' },
        { label: 'Informatique LMD — Génie Logiciel', page: 'infoLmd' },
        { label: 'Filière Sciences et Technologies (ST) — L1, L2, L3, M1, M2', page: 'st' },
        { label: 'Filière Mathématiques (MI) — L1, L2, L3, M1, M2', page: 'mi' },
        ...PROFESSORS.map(p => ({ label: `${p.name} (${p.email})`, page: 'emails' })),
      ];

      // Elements
      const pages = {
        accueil: document.getElementById('page-accueil'),
        map: document.getElementById('page-map'),
        demande: document.getElementById('page-demande'),
        demandeDetail: document.getElementById('page-demande-detail'),
        specialities: document.getElementById('page-specialities'),
        inim: document.getElementById('page-inim'),
        informatique: document.getElementById('page-informatique'),
        informatiqueLmd: document.getElementById('page-informatique-lmd'),
        infoEngineer: document.getElementById('page-info-engineer'),
        infoLmd: document.getElementById('page-info-lmd'),
        st: document.getElementById('page-st'),
        mi: document.getElementById('page-mi'),
        emails: document.getElementById('page-emails'),
        professorDetail: document.getElementById('page-professor-detail'),
      };

      const navPills = document.querySelectorAll('.nav-pill');
      const mobileNavPills = document.querySelectorAll('.mobile-nav-pill');
      const mobileMenu = document.getElementById('mobileMenu');
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');

      // Toast helper
      let toastTimer = null;
      function showToast(msg) {
        const toast = document.getElementById('toast');
        document.getElementById('toastText').textContent = msg;
        toast.classList.remove('opacity-0', 'translate-y-4');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.add('opacity-0', 'translate-y-4');
        }, 2800);
      }

      // Modal helpers
      const modal = document.getElementById('appModal');
      const modalBody = document.getElementById('modalBody');
      function openModal(html) {
        modalBody.innerHTML = html;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
      function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      document.getElementById('closeModalBtn').addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });

      // Navigation switcher
      function navigateTo(pageKey) {
        if (pageKey === 'speciality') pageKey = 'specialities';
        if (!pages[pageKey]) return;
        const navGroup = pageKey === 'demandeDetail' ? 'demande' : (pageKey === 'professorDetail' ? 'emails' : ((['specialities', 'inim', 'informatique', 'informatiqueLmd', 'infoEngineer', 'infoLmd', 'st', 'mi'].includes(pageKey) || String(pageKey).startsWith('faculty_')) ? 'specialities' : pageKey));
        Object.keys(pages).forEach(k => {
          pages[k].classList.toggle('active', k === pageKey);
        });
        navPills.forEach(btn => {
          const active = btn.dataset.nav === navGroup;
          btn.classList.toggle('bg-amber-400', active);
          btn.classList.toggle('text-obsidian', active);
          btn.classList.toggle('shadow-md', active);
          btn.classList.toggle('text-slate-300', !active);
        });
        mobileNavPills.forEach(btn => {
          const active = btn.dataset.nav === navGroup;
          btn.classList.toggle('bg-amber-400', active);
          btn.classList.toggle('text-obsidian', active);
          btn.classList.toggle('text-slate-300', !active);
        });
        mobileMenu.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        triggerReveals();
      }

      document.querySelectorAll('[data-nav]').forEach(el => {
        el.addEventListener('click', () => navigateTo(el.dataset.nav));
      });

      // ---- Faculties and fields added from the admin dashboard ----
      // The static INIM card stays as it is. Every other faculty saved in the admin
      // dashboard gets its own card + page, and extra INIM fields are listed on the INIM page.
      function renderAdminFaculties() {
        const adminDb = window.PORTAL_ADMIN_DB;
        if (!adminDb || !Array.isArray(adminDb.faculties)) return;
        const BUILTIN_FIELD_KEYS = ['info', 'infoLmd', 'st', 'mi'];
        const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const rows = (key) => (Array.isArray(adminDb[key]) ? adminDb[key] : []);
        const byOrder = (a, b) => (a.order || 0) - (b.order || 0);
        const empty = (text) => `<p class="text-sm text-slate-500 mt-2">${text}</p>`;

        function fieldTree(field) {
          const specialties = rows('specialties').filter((s) => s.fieldId === field.id);
          const inner = specialties.length ? specialties.map((sp) => {
            const years = rows('years').filter((y) => y.specialtyId === sp.id).sort(byOrder);
            const yearsHtml = years.length ? years.map((y) => {
              const sems = rows('semesters').filter((s) => s.yearId === y.id).sort(byOrder);
              const semsHtml = sems.length ? sems.map((sem) => {
                const mods = rows('modules').filter((m) => m.semesterId === sem.id).sort(byOrder);
                const modsHtml = mods.length
                  ? `<ul class="mt-2 grid sm:grid-cols-2 gap-2">${mods.map((m) => `<li class="px-3 py-2 rounded-lg bg-white/[0.05] border border-white/10 text-sm text-slate-200">${esc(m.name)}</li>`).join('')}</ul>`
                  : empty('No modules yet.');
                return `<div class="mt-4"><div class="text-xs uppercase tracking-[0.16em] text-sky-300 font-semibold">${esc(sem.name || sem.code)}</div>${modsHtml}</div>`;
              }).join('') : empty('No semesters yet.');
              return `<details class="mt-3 rounded-xl bg-white/[0.04] border border-white/10 p-4"><summary class="cursor-pointer font-medium text-white">${esc(y.title || y.name || y.code)}</summary>${semsHtml}</details>`;
            }).join('') : empty('No academic years yet.');
            return `<div class="mt-5"><h4 class="font-serif text-lg text-amber-300">${esc(sp.name)}</h4>${sp.description ? `<p class="text-sm text-slate-400 mt-1">${esc(sp.description)}</p>` : ''}${yearsHtml}</div>`;
          }).join('') : empty('No specialties yet.');
          return `<article class="glass-card rounded-2xl p-6 sm:p-7"><span class="text-[11px] uppercase tracking-[0.18em] text-amber-400 font-semibold">Academic field</span><h3 class="font-serif text-2xl text-white mt-1">${esc(field.name)}</h3>${field.description ? `<p class="text-sm text-slate-400 mt-2">${esc(field.description)}</p>` : ''}${inner}</article>`;
        }

        // Extra fields added to the existing INIM faculty
        const inimGrid = pages.inim && pages.inim.querySelector('.grid');
        const inimExtra = rows('fields').filter((f) => f.facultyId === 'fac_inim' && !BUILTIN_FIELD_KEYS.includes(f.pageKey));
        if (inimGrid && inimExtra.length) {
          const box = document.createElement('div');
          box.className = 'mt-8 grid grid-cols-1 gap-6';
          box.innerHTML = inimExtra.map(fieldTree).join('');
          inimGrid.insertAdjacentElement('afterend', box);
        }

        // New faculties
        const host = pages.specialities && pages.specialities.querySelector('.max-w-6xl');
        if (!host) return;
        const list = document.createElement('div');
        list.className = 'mt-6 space-y-6';
        host.appendChild(list);

        rows('faculties').filter((f) => f.id !== 'fac_inim').forEach((f) => {
          const key = 'faculty_' + f.id;
          const fields = rows('fields').filter((x) => x.facultyId === f.id);

          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'glass-card w-full rounded-3xl p-7 sm:p-9 text-left group grid md:grid-cols-[auto_1fr_auto] items-center gap-6';
          card.innerHTML = `
            <div class="w-16 h-16 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V8l7-5 7 5v13M9 12h6M9 16h6"/></svg>
            </div>
            <div>
              <span class="text-[11px] uppercase tracking-[0.18em] text-amber-400 font-semibold">${esc(f.description || 'Faculty')}</span>
              <h2 class="font-serif text-3xl sm:text-4xl text-white mt-1 group-hover:text-amber-300 transition-colors">${esc(f.name)}</h2>
              <p class="text-sm text-slate-400 mt-2 leading-relaxed">${fields.length} academic field${fields.length === 1 ? '' : 's'}</p>
            </div>
            <div class="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <span>Explore ${esc(f.name)}</span>
              <span class="group-hover:translate-x-1.5 transition-transform">→</span>
            </div>`;
          card.addEventListener('click', () => navigateTo(key));
          list.appendChild(card);

          // Card on the home page ("Universities of Boumerdes" section)
          const homeBtn = document.getElementById('inimShowMoreBtn');
          const homeAnchor = homeBtn && homeBtn.closest('.glass-card');
          if (homeAnchor && homeAnchor.parentNode) {
            const homeCard = document.createElement('div');
            homeCard.className = 'glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 max-w-3xl mt-6';
            homeCard.innerHTML = `
              <div class="flex items-center gap-6">
                <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex-shrink-0 flex items-center justify-center">
                  <svg class="w-10 h-10" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V8l7-5 7 5v13M9 12h6M9 16h6"/></svg>
                </div>
                <div>
                  <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-medium mb-2">Université de Boumerdes</span>
                  <h3 class="font-serif text-3xl sm:text-4xl text-white">${esc(f.name)}</h3>
                  ${f.description ? `<p class="text-slate-400 text-sm sm:text-base mt-1">${esc(f.description)}</p>` : ''}
                </div>
              </div>
              <button type="button" data-faculty-more class="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-obsidian border border-white/15 text-white font-medium text-sm transition-all duration-300 group">
                <span>Show more</span>
                <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>
              </button>`;
            homeCard.querySelector('[data-faculty-more]').addEventListener('click', () => navigateTo(key));
            homeAnchor.parentNode.appendChild(homeCard);
          }


          const section = document.createElement('section');
          section.id = 'page-' + key;
          section.className = 'page-section';
          section.innerHTML = `
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div class="mb-10">
                <button type="button" data-back class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-amber-400/15 border border-white/10 hover:border-amber-400/40 text-xs font-medium text-slate-300 hover:text-amber-300 transition mb-5">
                  <span>←</span><span>Back to University Faculties</span>
                </button>
                <span class="block text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">${esc(f.description || 'Faculty')} • ${esc(f.name)}</span>
                <h1 class="font-serif text-4xl sm:text-5xl text-white mt-2">Academic Fields</h1>
              </div>
              <div class="grid grid-cols-1 gap-6">${fields.length ? fields.map(fieldTree).join('') : '<p class="text-slate-400">No academic fields have been added to this faculty yet.</p>'}</div>
            </div>`;
          section.querySelector('[data-back]').addEventListener('click', () => navigateTo('specialities'));
          pages.inim.parentNode.insertBefore(section, pages.inim);
          pages[key] = section;
          SEARCH_INDEX.push({ label: esc(`${f.name}${f.description ? ' — ' + f.description : ''}`), page: key });
        });
      }
      renderAdminFaculties();

      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });

      // Hero CTA: New Students
      document.getElementById('heroBacheliersBtn').addEventListener('click', () => {
        const t = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('What are you looking for'));
        if (t) t.closest('.max-w-7xl').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      // INIM Show More
      document.getElementById('inimShowMoreBtn').addEventListener('click', () => {
        openModal(`
          <div class="flex items-center gap-4 mb-4">
            <img src="data:image/png;base64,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" alt="INIM" class="w-16 h-16 rounded-xl bg-white p-1.5 object-contain" />
            <div>
              <h3 class="font-serif text-3xl text-white">INIM</h3>
              <p class="text-sm text-amber-300">Faculty of Sciences — Université de Boumerdes</p>
            </div>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed mb-5">Retrouvez les départements de Chimie (Bloc 1), Biologie (Bloc 2), Mathématiques (Bloc 3), Informatique (Bloc 5) et Physique (Bloc 6) directement sur le plan interactif.</p>
          <div class="flex flex-wrap gap-3">
            <button type="button" id="inimMapBtn" class="btn-gold px-5 py-2.5 rounded-xl text-sm font-semibold">Ouvrir MAP INIM →</button>
            <button type="button" id="inimSpecBtn" class="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition">Voir Spécialités</button>
          </div>
        `);
        document.getElementById('inimMapBtn').addEventListener('click', () => { closeModal(); navigateTo('map'); });
        document.getElementById('inimSpecBtn').addEventListener('click', () => { closeModal(); navigateTo('speciality'); });
      });

      // MAP Zoom & Download
      let mapZoom = 1;
      const mapImg = document.getElementById('mapImage');
      if (mapImg && window.PORTAL_ADMIN_DB?.map) {
        const savedMap = window.PORTAL_ADMIN_DB.map;
        if (savedMap.src) mapImg.src = savedMap.src;
        if (savedMap.title) mapImg.alt = savedMap.title;
        if (savedMap.enabled === false) mapImg.closest('section')?.classList.add('hidden');
      }
      const zoomLabel = document.getElementById('zoomLabel');
      function updateZoom() {
        mapImg.style.transform = `scale(${mapZoom})`;
        zoomLabel.textContent = `${Math.round(mapZoom * 100)}%`;
      }
      document.getElementById('zoomInBtn').addEventListener('click', () => { mapZoom = Math.min(2.2, +(mapZoom + 0.2).toFixed(1)); updateZoom(); });
      document.getElementById('zoomOutBtn').addEventListener('click', () => { mapZoom = Math.max(0.8, +(mapZoom - 0.2).toFixed(1)); updateZoom(); });
      document.getElementById('zoomResetBtn').addEventListener('click', () => { mapZoom = 1; updateZoom(); });
      document.getElementById('downloadMapBtn').addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = mapImg.src;
        a.download = 'MAP_INIM_Faculte_des_Sciences.jpg';
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast('Téléchargement de MAP INIM lancé');
      });

      // Render Demande list
      const demandeList = document.getElementById('demandeList');
      const demandeDetail = document.getElementById('demandeDetail');
      demandeList.innerHTML = DEMANDES.map(d => `
        <button type="button" data-demande-id="${d.id}" class="glass-card w-full rounded-2xl px-6 sm:px-8 py-5 flex items-center justify-between text-left group">
          <div>
            <span class="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">${d.tag}</span>
            <h3 class="font-serif text-2xl sm:text-3xl text-white mt-0.5 group-hover:text-amber-300 transition-colors">${d.title}</h3>
          </div>
          <svg class="w-6 h-6 text-slate-400 group-hover:text-amber-300 group-hover:translate-x-1.5 transition-all flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>
        </button>
      `).join('');

      function renderDemandeDetail(item) {
        const featureContent = item.feature === 'email' ? `
          <aside class="glass-card rounded-2xl p-5 sm:p-6">
            <span class="text-[11px] uppercase tracking-[0.16em] text-slate-400 font-semibold">Adresse du service</span>
            <p class="mt-3 text-base sm:text-lg text-white font-medium break-all">itfs@univ-boumerdes.dz</p>
            <button type="button" id="copyEmailBtn" class="btn-gold mt-5 w-full rounded-xl px-4 py-3 text-sm font-semibold inline-flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/></svg>
              Copier l’adresse email
            </button>
          </aside>
        ` : item.feature === 'photo' ? `
          <aside class="glass-card rounded-2xl p-5 sm:p-6">
            <span class="text-[11px] uppercase tracking-[0.16em] text-slate-400 font-semibold">Photo d’identité à imprimer</span>
            <div id="macaroPhotoPrint" class="mt-4 aspect-[3/4] rounded-xl border-2 border-dashed border-white/15 bg-white/[0.03] overflow-hidden flex items-center justify-center text-center">
              <div id="macaroPhotoPlaceholder" class="p-5">
                <svg class="w-10 h-10 mx-auto text-slate-500" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 8h.01M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z"/><path stroke-linecap="round" stroke-linejoin="round" d="m4 15 4-4a2 2 0 0 1 3 0l5 5m-2-2 1-1a2 2 0 0 1 3 0l2 2"/></svg>
                <p class="mt-3 text-sm text-slate-400">Ajoutez votre photo d’identité</p>
              </div>
              <img id="macaroPhotoPreview" alt="Photo d’identité à imprimer" class="hidden w-full h-full object-cover" />
            </div>
            <label for="macaroPhotoInput" class="mt-4 w-full rounded-xl px-4 py-3 text-sm font-medium bg-white/10 hover:bg-white/15 text-white transition cursor-pointer inline-flex items-center justify-center gap-2">
              Choisir une photo
            </label>
            <input id="macaroPhotoInput" type="file" accept="image/*" class="sr-only" />
            <button type="button" id="printMacaroPhotoBtn" disabled class="btn-gold mt-2 w-full rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed">Imprimer la photo</button>
          </aside>
        ` : item.feature === 'minha' ? `
          <aside class="glass-card rounded-2xl overflow-hidden">
            <div class="p-5 sm:p-6">
              <span class="text-[11px] uppercase tracking-[0.16em] text-slate-400 font-semibold">Plateforme officielle</span>
              <a href="https://progres.mesrs.dz/eminha/pages/index.xhtml" target="_blank" rel="noopener noreferrer" class="btn-gold mt-4 w-full rounded-xl px-4 py-3 text-sm font-semibold inline-flex items-center justify-center gap-2">
                Accéder au site eMinha
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5h5v5m0-5-9 9"/><path stroke-linecap="round" stroke-linejoin="round" d="M19 14v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3"/></svg>
              </a>
            </div>
          </aside>
        ` : '';

        demandeDetail.innerHTML = `
          <div class="mb-8">
            <span class="inline-flex items-center rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-amber-300 font-semibold">${item.tag}</span>
            <h1 class="font-serif text-4xl sm:text-5xl text-white mt-4">${item.title}</h1>
            <p class="mt-3 max-w-3xl text-sm sm:text-base text-slate-400 leading-7">${item.intro}</p>
          </div>
          <div class="${featureContent ? 'grid lg:grid-cols-[1fr_320px] gap-6 items-start' : ''}">
            <div class="glass-card rounded-2xl p-5 sm:p-7">
              <div class="flex items-center gap-3 pb-5 border-b border-white/10">
                <div class="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/20 text-sky-300 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 11l3 3L22 4"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                </div>
                <div>
                  <h2 class="text-lg font-semibold text-white">Étapes à suivre</h2>
                  <p class="text-xs text-slate-400 mt-0.5">${item.steps.length} étapes</p>
                </div>
              </div>
              <ol class="mt-6 space-y-5">
                ${item.steps.map((step, index) => `
                  <li class="flex gap-4">
                    <span class="flex-shrink-0 w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-sm font-semibold flex items-center justify-center">${index + 1}</span>
                    <p class="pt-1 text-sm sm:text-base text-slate-300 leading-7">${step}</p>
                  </li>
                `).join('')}
              </ol>
            </div>
            ${featureContent}
          </div>
        `;

        if (item.feature === 'email') {
          document.getElementById('copyEmailBtn').addEventListener('click', async () => {
            const email = 'itfs@univ-boumerdes.dz';
            try {
              await navigator.clipboard.writeText(email);
            } catch (_) {
              const input = document.createElement('textarea');
              input.value = email;
              document.body.appendChild(input);
              input.select();
              document.execCommand('copy');
              input.remove();
            }
            showToast('Adresse email copiée');
          });
        }

        if (item.feature === 'photo') {
          const input = document.getElementById('macaroPhotoInput');
          const preview = document.getElementById('macaroPhotoPreview');
          const placeholder = document.getElementById('macaroPhotoPlaceholder');
          const printBtn = document.getElementById('printMacaroPhotoBtn');
          input.addEventListener('change', () => {
            const file = input.files && input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.addEventListener('load', () => {
              preview.src = reader.result;
              preview.classList.remove('hidden');
              placeholder.classList.add('hidden');
              printBtn.disabled = false;
            });
            reader.readAsDataURL(file);
          });
          printBtn.addEventListener('click', () => {
            const printWindow = window.open('', '_blank', 'width=720,height=900');
            if (!printWindow) {
              showToast('Autorisez les fenêtres contextuelles pour imprimer');
              return;
            }
            printWindow.document.write(`<html><head><title>Photo Macaro</title></head><body><img src="${preview.src}" alt="Photo d’identité">
</body></html>`);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
          });
        }
      }

      demandeList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-demande-id]');
        if (!btn) return;
        const item = DEMANDES.find(x => x.id === btn.dataset.demandeId);
        if (!item) return;
        renderDemandeDetail(item);
        navigateTo('demandeDetail');
      });
      document.getElementById('backToDemandesBtn').addEventListener('click', () => navigateTo('demande'));

      // Speciality Accordions & Year clicks
      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.accordion-trigger');
        if (!trigger) return;
        const item = trigger.closest('.accordion-item');
        if (item) item.classList.toggle('open');
      });

      document.querySelectorAll('.year-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const y = btn.dataset.year;
          openModal(`
            <span class="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">Informatique Ingénieur • Génie Logiciel</span>
            <h3 class="font-serif text-3xl text-white mt-1 mb-3">${y} Année</h3>
            <p class="text-sm text-slate-300 leading-relaxed mb-5">Cursus Ingénieur en Informatique (Génie Logiciel) — ${y} année à la Faculté des Sciences (INIM), Département d’Informatique (Bloc 5).</p>
            <div class="flex gap-3">
              <button type="button" id="yrMapBtn" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition">Localiser Bloc 5</button>
              <button type="button" id="yrEmailBtn" class="btn-gold px-4 py-2.5 rounded-xl text-sm font-semibold">Contacter un Prof</button>
            </div>
          `);
          document.getElementById('yrMapBtn').addEventListener('click', () => { closeModal(); navigateTo('map'); });
          document.getElementById('yrEmailBtn').addEventListener('click', () => { closeModal(); navigateTo('emails'); });
        });
      });

      // Professors Render & Search
      const profList = document.getElementById('profList');
      const profSearchInput = document.getElementById('profSearchInput');
      const professorDetail = document.getElementById('professorDetail');

      let profFaculty = '';
      function renderProfessors(filter = '') {
        const q = filter.trim().toLowerCase();
        const filtered = PROFESSORS.filter(p =>
          (!profFaculty || p.facultyId === profFaculty) && (p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || (p.facultyName || '').toLowerCase().includes(q))
        );
        if (!filtered.length) {
          profList.innerHTML = `<div class="glass-card rounded-2xl p-8 text-center text-slate-400 text-sm">Aucun professeur trouvé pour "${filter}".</div>`;
          return;
        }
        profList.innerHTML = filtered.map(p => `
          <div class="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div class="flex items-center gap-5">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400/20 to-indigo-500/20 border border-white/15 flex items-center justify-center text-amber-300 font-serif text-3xl flex-shrink-0">
                ${p.name.charAt(0)}
              </div>
              <div>
                <h3 class="font-serif text-3xl text-white">${p.name}</h3>
                <p class="text-sm text-slate-300 mt-1">email: <span class="text-amber-300">${p.email}</span></p>
                ${p.facultyName ? `<p class="text-xs uppercase tracking-[0.14em] text-amber-400 font-semibold mt-1.5">${p.facultyName}</p>` : ''}
              </div>
            </div>
            <div class="flex items-center gap-3">
              <button type="button" data-copy="${p.email}" class="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition">Copier email</button>
              <button type="button" data-prof-id="${p.id}" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400/15 hover:bg-amber-400 hover:text-obsidian border border-amber-400/30 text-amber-300 text-sm font-medium transition-all duration-300 group">
                <span>Show more</span>
                <span class="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        `).join('');
      }

      renderProfessors();
      profSearchInput.addEventListener('input', (e) => renderProfessors(e.target.value));
      // University filter buttons above the professors list
      (function buildProfFacultyFilter() {
        const usedIds = new Set(PROFESSORS.map(p => p.facultyId).filter(Boolean));
        const faculties = ((window.PORTAL_ADMIN_DB && window.PORTAL_ADMIN_DB.faculties) || []).filter(f => usedIds.has(f.id));
        if (!faculties.length) return;
        const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const bar = document.createElement('div');
        bar.id = 'profFacultyFilter';
        bar.className = 'flex flex-wrap items-center gap-2 mt-5 mb-6';
        const options = [{ id: '', name: 'All' }, ...faculties.map(f => ({ id: f.id, name: f.name }))];
        const base = 'px-4 py-2 rounded-full text-sm font-medium border transition ';
        const on = 'bg-amber-400 text-obsidian border-amber-400 font-semibold';
        const off = 'bg-white/[0.06] text-slate-200 border-white/10 hover:bg-white/15';
        bar.innerHTML = options.map(o => `<button type="button" data-prof-faculty="${esc(o.id)}" class="${base}${o.id === profFaculty ? on : off}">${esc(o.name)}</button>`).join('');
        bar.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-prof-faculty]');
          if (!btn) return;
          profFaculty = btn.dataset.profFaculty;
          bar.querySelectorAll('[data-prof-faculty]').forEach(b => {
            b.className = base + (b.dataset.profFaculty === profFaculty ? on : off);
          });
          renderProfessors(profSearchInput.value);
        });
        profList.parentNode.insertBefore(bar, profList);
      })();


      function renderProfessorDetail(professor) {
        professorDetail.innerHTML = `
          <div class="glass-card rounded-3xl overflow-hidden">
            <div class="relative p-6 sm:p-10 border-b border-white/10 bg-gradient-to-br from-amber-400/[0.08] via-transparent to-indigo-500/[0.08]">
              <div class="flex flex-col sm:flex-row sm:items-center gap-6">
                <div class="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400/20 to-indigo-500/20 border border-white/15 flex items-center justify-center text-amber-300 font-serif text-5xl flex-shrink-0">
                  ${professor.name.charAt(0)}
                </div>
                <div>
                  <span class="text-[11px] uppercase tracking-[0.18em] text-amber-400 font-semibold">${professor.facultyName ? professor.facultyName + ' • ' : ''}${professor.dept}</span>
                  <h1 class="font-serif text-4xl sm:text-5xl text-white mt-2">${professor.name}</h1>
                  <p class="mt-2 text-sm text-slate-400">Informations de contact et localisation</p>
                </div>
              </div>
            </div>
            <div class="p-6 sm:p-10 grid md:grid-cols-2 gap-5">
              <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div class="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/20 text-sky-300 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M6 21V7l6-4 6 4v14M9 10h.01M9 14h.01M9 18h.01M15 10h.01M15 14h.01M15 18h.01"/></svg>
                </div>
                <span class="block mt-4 text-[11px] uppercase tracking-[0.16em] text-slate-500 font-semibold">Bureau</span>
                <p class="mt-2 text-base text-white font-medium">${professor.office}</p>
                <p class="mt-2 text-xs text-slate-400 leading-relaxed">Le numéro exact du bureau peut être confirmé auprès du secrétariat du département.</p>
                <button type="button" id="professorMapBtn" class="mt-5 text-sm text-amber-300 hover:text-amber-200 font-medium transition">Voir le Bloc 5 sur la carte →</button>
              </div>
              <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div class="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-300 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="m3 7 9 6 9-6"/></svg>
                </div>
                <span class="block mt-4 text-[11px] uppercase tracking-[0.16em] text-slate-500 font-semibold">Email</span>
                <a href="mailto:${professor.email}" class="mt-2 block text-base text-amber-300 hover:text-amber-200 font-medium break-all transition">${professor.email}</a>
                <div class="mt-5 flex flex-col sm:flex-row gap-2">
                  <a href="mailto:${professor.email}" class="btn-gold flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-center">Envoyer un email</a>
                  <button type="button" id="copyProfessorEmailBtn" class="flex-1 rounded-xl px-4 py-2.5 text-sm font-medium bg-white/10 hover:bg-white/15 text-white transition">Copier l’email</button>
                </div>
              </div>
              <a href="${professor.linkedin}" target="_blank" rel="noopener noreferrer" class="md:col-span-2 rounded-2xl border border-[#0A66C2]/35 bg-[#0A66C2]/10 hover:bg-[#0A66C2]/15 p-5 flex items-center justify-between gap-4 transition group">
                <div class="flex items-center gap-4">
                  <div class="w-11 h-11 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center font-bold text-lg">in</div>
                  <div>
                    <span class="block text-[11px] uppercase tracking-[0.16em] text-slate-400 font-semibold">LinkedIn</span>
                    <p class="mt-1 text-sm sm:text-base text-white font-medium">Rechercher le profil de ${professor.name} sur LinkedIn</p>
                  </div>
                </div>
                <svg class="w-5 h-5 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5h5v5m0-5-9 9"/><path stroke-linecap="round" stroke-linejoin="round" d="M19 14v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3"/></svg>
              </a>
            </div>
          </div>
        `;

        document.getElementById('professorMapBtn').addEventListener('click', () => navigateTo('map'));
        document.getElementById('copyProfessorEmailBtn').addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(professor.email);
          } catch (_) {
            const input = document.createElement('textarea');
            input.value = professor.email;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            input.remove();
          }
          showToast(`Email copié : ${professor.email}`);
        });
      }

      profList.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('[data-copy]');
        if (copyBtn) {
          const email = copyBtn.dataset.copy;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).catch(() => {});
          } else {
            const ta = document.createElement('textarea');
            ta.value = email;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (_) {}
            ta.remove();
          }
          showToast(`Email copié : ${email}`);
          return;
        }
        const profBtn = e.target.closest('[data-prof-id]');
        if (profBtn) {
          const p = PROFESSORS.find(x => x.id === profBtn.dataset.profId);
          if (!p) return;
          renderProfessorDetail(p);
          navigateTo('professorDetail');
        }
      });
      document.getElementById('backToProfessorsBtn').addEventListener('click', () => navigateTo('emails'));

      // Global Search Modal
      const searchModal = document.getElementById('searchModal');
      const globalSearchInput = document.getElementById('globalSearchInput');
      const globalSearchResults = document.getElementById('globalSearchResults');

      function renderGlobalSearch(query = '') {
        const q = query.trim().toLowerCase();
        const items = SEARCH_INDEX.filter(i => i.label.toLowerCase().includes(q));
        globalSearchResults.innerHTML = items.map(i => `
          <button type="button" data-search-page="${i.page}" class="w-full text-left px-4 py-2.5 rounded-xl hover:bg-white/10 text-sm text-slate-200 flex items-center justify-between transition">
            <span>${i.label}</span>
            <span class="text-xs text-amber-400 uppercase">${i.page}</span>
          </button>
        `).join('') || '<p class="text-xs text-slate-400 px-4 py-3">Aucun résultat.</p>';
      }

      document.getElementById('openSearchBtn').addEventListener('click', () => {
        searchModal.classList.remove('hidden');
        searchModal.classList.add('flex');
        renderGlobalSearch('');
        setTimeout(() => globalSearchInput.focus(), 50);
      });
      document.getElementById('closeSearchBtn').addEventListener('click', () => {
        searchModal.classList.add('hidden');
        searchModal.classList.remove('flex');
      });
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
          searchModal.classList.add('hidden');
          searchModal.classList.remove('flex');
        }
      });
      globalSearchInput.addEventListener('input', (e) => renderGlobalSearch(e.target.value));
      globalSearchResults.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-search-page]');
        if (!btn) return;
        searchModal.classList.add('hidden');
        searchModal.classList.remove('flex');
        navigateTo(btn.dataset.searchPage);
      });

      // Footer toast buttons
      document.querySelectorAll('[data-toast]').forEach(btn => {
        btn.addEventListener('click', () => showToast(btn.dataset.toast));
      });

      // Scroll Reveal Observer
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.1 });

      function triggerReveals() {
        document.querySelectorAll('.reveal').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.95) {
            el.classList.add('visible');
          }
          observer.observe(el);
        });
      }
      triggerReveals();

      // Subtle Hero Parallax on Scroll
      const heroImg = document.getElementById('heroCampusImg');
      window.addEventListener('scroll', () => {
        if (!heroImg) return;
        const y = Math.min(window.scrollY, 500);
        heroImg.style.transform = `scale(1.06) translateY(${y * 0.08}px)`;
      }, { passive: true });

      // Subtle Floating Particles Canvas
      const canvas = document.getElementById('particleCanvas');
      const ctx = canvas.getContext('2d');
      let particles = [];
      function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      for (let i = 0; i < 36; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: Math.random() * 1.6 + 0.5,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          alpha: Math.random() * 0.45 + 0.15,
        });
      }
      function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha})`;
          ctx.fill();
        }
        requestAnimationFrame(animateParticles);
      }
      animateParticles();

      // =====================================================================
      // FORMATIONS UNIVERSITAIRES ST & MATHÉMATIQUES (SYSTÈME LMD)
      // =====================================================================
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

      const LMD_DATA = {
        info: {
          filiere: 'Informatique Ingénieur',
          shortName: 'Informatique',
          years: [
            {
              code: '1ère Année',
              title: 'Première année Ingénieur',
              specialite: 'Tronc commun Informatique',
              defaultSem: 'S1',
              tabs: ['S1', 'S2'],
              semesters: {
                S1: [
                  { name: 'ALGEBRE1', cat: 'math' },
                  { name: 'ANALYSE1', cat: 'math' },
                  { name: 'ASD1 (Algorithmes et Structures de Données)', cat: 'info' },
                  { name: 'ARCH ORD (Architecture des Ordinateurs)', cat: 'info' },
                  { name: "ISE (Introduction aux Systèmes d'Exploitation)", cat: 'info' },
                  { name: 'BTW', cat: 'comp' },
                  { name: 'TEC', cat: 'comp' }
                ],
                S2: [
                  { name: 'Algèbre1', cat: 'math' },
                  { name: 'Analyse1', cat: 'math' },
                  { name: 'ASD / ALGO S D', cat: 'info' },
                  { name: 'ISE', cat: 'info' },
                  { name: 'LM (Logique Mathématique)', cat: 'math' },
                  { name: 'Proba Stat / PS (Probabilités et Statistiques)', cat: 'math' },
                  { name: 'TEO', cat: 'comp' }
                ]
              }
            },
            {
              code: '2ème Année',
              title: 'Deuxième année Ingénieur',
              specialite: 'Informatique Ingénieur',
              defaultSem: 'S3',
              tabs: ['S3', 'S4'],
              semesters: {
                S3: [
                  { name: 'ALGEBRE', cat: 'math' },
                  { name: 'AM (Analyse Mathématique)', cat: 'math' },
                  { name: 'PROBA STAT', cat: 'math' },
                  { name: 'ALGO é COMPLEXITE', cat: 'info' },
                  { name: 'SFSD', cat: 'info' },
                  { name: 'ARCHITECTURE DES ORDINATEURS', cat: 'info' },
                  { name: 'POO (Programmation Orientée Objet)', cat: 'info' },
                  { name: 'ENTREPRENARIAT', cat: 'comp' }
                ],
                S4: [
                  { name: 'POO', cat: 'info' },
                  { name: 'IBD (Introduction aux Bases de Données)', cat: 'info' },
                  { name: 'IRI (Introduction aux Réseaux Informatiques)', cat: 'info' },
                  { name: "ISI (Introduction aux Systèmes d'Information)", cat: 'info' },
                  { name: 'TL (Théorie des Langages)', cat: 'info' },
                  { name: 'THG (Théorie des Graphes)', cat: 'math' },
                  { name: 'PRO PLI', cat: 'info' },
                  { name: 'ANGLAIS', cat: 'comp' }
                ]
              }
            },
            {
              code: '3ème Année',
              title: 'Troisième année Ingénieur',
              specialite: 'Informatique Ingénieur',
              defaultSem: 'S5',
              tabs: ['S5', 'S6'],
              semesters: {
                S5: [
                  { name: 'GL (Génie Logiciel)', cat: 'info' },
                  { name: "SYS2 (Systèmes d'Exploitation 2)", cat: 'info' },
                  { name: "FIA (Fondements de l'Intelligence Artificielle)", cat: 'info' },
                  { name: 'ACA', cat: 'info' },
                  { name: 'Adm Arch', cat: 'info' },
                  { name: 'Top', cat: 'math' }
                ],
                S6: [
                  { name: 'COMPILATION', cat: 'info' },
                  { name: 'PWEB (Programmation Web)', cat: 'info' },
                  { name: 'ISEC (Sécurité Informatique)', cat: 'info' },
                  { name: 'BDD OPTM GAC (Bases de Données)', cat: 'info' },
                  { name: 'ANALYSE N2 (Analyse Numérique 2)', cat: 'math' },
                  { name: 'CL', cat: 'comp' }
                ]
              }
            },
            {
              code: '4ème Année',
              title: 'Quatrième année Ingénieur',
              specialite: 'Génie Logiciel',
              defaultSem: 'S7',
              tabs: ['S7', 'S8'],
              semesters: {
                S7: [
                  { name: 'IHM (Interaction Homme-Machine)', cat: 'info' },
                  { name: 'DM (Data Mining)', cat: 'info' },
                  { name: 'COMP2 (Compilation 2)', cat: 'info' },
                  { name: 'CABD', cat: 'info' },
                  { name: 'GP (Gestion de Projets)', cat: 'comp' },
                  { name: 'WAMS', cat: 'info' },
                  { name: 'MMA', cat: 'math' },
                  { name: 'RP', cat: 'comp' }
                ],
                S8: [
                  { name: 'AL', cat: 'info' },
                  { name: 'TLAQ', cat: 'info' },
                  { name: 'BDBD', cat: 'info' },
                  { name: 'MGPL', cat: 'comp' },
                  { name: 'SEM', cat: 'comp' },
                  { name: 'MEP', cat: 'comp' }
                ]
              }
            },
            {
              code: '5ème Année',
              title: 'Cinquième année Ingénieur',
              specialite: 'Génie Logiciel',
              defaultSem: 'S9',
              tabs: ['S9', 'S10'],
              semesters: {
                S9: [
                  { name: 'Méthodes formelles pour GL', cat: 'info' },
                  { name: 'DevOps & Cloud Computing', cat: 'info' },
                  { name: 'Sécurité Logicielle', cat: 'info' },
                  { name: 'Développement mobile', cat: 'info' },
                  { name: 'Développement de logiciels', cat: 'info' },
                  { name: 'Internet of Things (IoT) : Concepts', cat: 'info' },
                  { name: 'Conception de jeux vidéo Théorie et Pratique', cat: 'info' },
                  { name: 'Aspects juridiques', cat: 'comp' }
                ]
              }
            }
          ]
        },
        infoLmd: {
          filiere: 'Computer Science LMD',
          shortName: 'Informatique LMD',
          years: [
            {
              code: 'L1',
              title: 'Première année Licence',
              specialite: 'Tronc commun Informatique',
              defaultSem: 'S1',
              tabs: ['S1', 'S2'],
              semesters: {
                S1: [
                  { name: 'Algorithmique et structures de données 1', cat: 'info' },
                  { name: 'Architecture des ordinateurs', cat: 'info' },
                  { name: 'Analyse 1', cat: 'math' },
                  { name: 'Algèbre 1', cat: 'math' },
                  { name: 'Terminologie scientifique', cat: 'comp' }
                ],
                S2: [
                  { name: 'Algorithmique et structures de données 2', cat: 'info' },
                  { name: 'Systèmes d’exploitation 1', cat: 'info' },
                  { name: 'Logique mathématique', cat: 'math' },
                  { name: 'Probabilités et statistiques', cat: 'math' },
                  { name: 'Techniques d’expression', cat: 'comp' }
                ]
              }
            },
            {
              code: 'L2',
              title: 'Deuxième année Licence',
              specialite: 'Informatique',
              defaultSem: 'S3',
              tabs: ['S3', 'S4'],
              semesters: {
                S3: [
                  { name: 'Structures de données et algorithmes avancés', cat: 'info' },
                  { name: 'Programmation orientée objet', cat: 'info' },
                  { name: 'Systèmes d’information', cat: 'info' },
                  { name: 'Théorie des graphes', cat: 'math' },
                  { name: 'Méthodes numériques', cat: 'math' }
                ],
                S4: [
                  { name: 'Bases de données', cat: 'info' },
                  { name: 'Réseaux informatiques', cat: 'info' },
                  { name: 'Théorie des langages', cat: 'info' },
                  { name: 'Systèmes d’exploitation 2', cat: 'info' },
                  { name: 'Génie logiciel 1', cat: 'info' }
                ]
              }
            },
            {
              code: 'L3',
              title: 'Troisième année Licence',
              specialite: 'Génie Logiciel',
              defaultSem: 'S5',
              tabs: ['S5', 'S6'],
              semesters: {
                S5: [
                  { name: 'Génie logiciel 2', cat: 'info' },
                  { name: 'Développement d’applications Web', cat: 'info' },
                  { name: 'Administration des bases de données', cat: 'info' },
                  { name: 'Sécurité informatique', cat: 'info' },
                  { name: 'Intelligence artificielle', cat: 'info' }
                ],
                S6: [
                  { name: 'Projet de fin de Licence', cat: 'info' },
                  { name: 'Développement mobile', cat: 'info' },
                  { name: 'Qualité logicielle', cat: 'info' },
                  { name: 'Entrepreneuriat', cat: 'comp' }
                ]
              }
            },
            {
              code: 'M1',
              title: 'Première année Master',
              specialite: 'Génie Logiciel',
              defaultSem: 'S1',
              tabs: ['S1', 'S2'],
              semesters: {
                S1: [
                  { name: 'Architecture logicielle', cat: 'info' },
                  { name: 'Méthodes formelles', cat: 'info' },
                  { name: 'Gestion de projets logiciels', cat: 'info' },
                  { name: 'Systèmes distribués', cat: 'info' },
                  { name: 'Anglais scientifique', cat: 'comp' }
                ],
                S2: [
                  { name: 'Cloud Computing', cat: 'info' },
                  { name: 'DevOps', cat: 'info' },
                  { name: 'Tests et validation des logiciels', cat: 'info' },
                  { name: 'Sécurité logicielle', cat: 'info' },
                  { name: 'Recherche opérationnelle', cat: 'math' }
                ]
              }
            },
            {
              code: 'M2',
              title: 'Deuxième année Master',
              specialite: 'Génie Logiciel',
              defaultSem: 'S3',
              tabs: ['S3', 'S4'],
              semesters: {
                S3: [
                  { name: 'Ingénierie dirigée par les modèles', cat: 'info' },
                  { name: 'Maintenance et évolution des logiciels', cat: 'info' },
                  { name: 'Applications intelligentes', cat: 'info' },
                  { name: 'Audit et qualité des systèmes', cat: 'info' }
                ],
                S4: [
                  { name: 'Mémoire de fin d’études', cat: 'info' }
                ]
              }
            }
          ]
        },
        st: {
          filiere: 'Science & Technology (ST)',
          shortName: 'ST',
          years: [
            {
              code: 'L1',
              title: 'Première année',
              specialite: 'Tronc commun ST',
              defaultSem: 'S1',
              tabs: ['S1', 'S2', 'S3', 'S4'],
              semesters: {
                S1: [
                  { name: 'Analyse 1', cat: 'math' },
                  { name: 'Algèbre 1', cat: 'math' },
                  { name: 'Éléments de mécanique', cat: 'phys' },
                  { name: 'Structure de la matière', cat: 'phys' },
                  { name: 'Structure des ordinateurs et applications', cat: 'info' },
                  { name: 'Dimension éthique', cat: 'comp' },
                  { name: 'Les métiers en sciences et technologies', cat: 'comp' }
                ],
                S2: [
                  { name: 'Analyse 2', cat: 'math' },
                  { name: 'Algèbre 2', cat: 'math' },
                  { name: 'Électricité et magnétisme', cat: 'phys' },
                  { name: 'Thermodynamique', cat: 'phys' },
                  { name: 'Initiation à la programmation (langage C)', cat: 'info' },
                  { name: 'Logiciels libres (Open Source)', cat: 'info' }
                ]
              }
            },
            {
              code: 'L2',
              title: 'Deuxième année',
              specialite: 'Spécialité Électronique',
              defaultSem: 'S3',
              tabs: ['S1', 'S2', 'S3', 'S4'],
              semesters: {
                S3: [
                  { name: 'Analyse 3', cat: 'math' },
                  { name: 'Ondes et vibrations', cat: 'phys' },
                  { name: 'Électronique fondamentale 1', cat: 'elec' },
                  { name: 'Électrotechnique 1', cat: 'elec' },
                  { name: 'Probabilités et statistique', cat: 'math' },
                  { name: 'Programmation Python', cat: 'info' },
                  { name: 'Énergies et environnement', cat: 'comp' }
                ],
                S4: [
                  { name: 'Électronique fondamentale 2', cat: 'elec' },
                  { name: 'Logique combinatoire et séquentielle', cat: 'elec' },
                  { name: 'Théorie du signal', cat: 'elec' },
                  { name: 'Composants électroniques', cat: 'elec' },
                  { name: 'Méthodes numériques', cat: 'math' },
                  { name: 'Mesures électriques et électroniques', cat: 'elec' }
                ]
              }
            },
            {
              code: 'L3',
              title: 'Troisième année',
              specialite: 'Spécialité Électronique',
              defaultSem: 'S5',
              tabs: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'],
              semesters: {
                S5: [
                  { name: 'Systèmes à microprocesseurs', cat: 'elec' },
                  { name: "Fonctions de l'électronique", cat: 'elec' },
                  { name: 'Traitement du signal', cat: 'elec' },
                  { name: 'Réseaux informatiques locaux', cat: 'info' },
                  { name: 'Technologie des circuits intégrés', cat: 'elec' },
                  { name: 'Propagation des ondes et antennes', cat: 'phys' },
                  { name: 'Travaux avant-projet', cat: 'comp' }
                ],
                S6: [
                  { name: 'Asservissements et régulation', cat: 'elec' },
                  { name: 'Capteurs et instrumentation', cat: 'elec' },
                  { name: 'Électronique de puissance', cat: 'elec' },
                  { name: 'Électronique des impulsions', cat: 'elec' },
                  { name: 'Optoélectronique', cat: 'elec' },
                  { name: 'Entrepreneuriat', cat: 'comp' },
                  { name: 'Projet de fin de cycle (PFC)', cat: 'comp' }
                ]
              }
            },
            {
              code: 'M1',
              title: 'Première année Master',
              specialite: 'Électronique des systèmes embarqués',
              defaultSem: 'M1',
              tabs: ['M1', 'S1', 'S2', 'S3', 'S4'],
              semesters: {
                M1: [
                  { name: 'Systèmes embarqués avancés', cat: 'elec' },
                  { name: 'Architecture des processeurs avancés', cat: 'info' },
                  { name: 'Programmation avancée', cat: 'info' },
                  { name: 'Contrôle numérique et traitement du signal', cat: 'elec' }
                ]
              }
            },
            {
              code: 'M2',
              title: 'Deuxième année Master',
              specialite: 'Électronique des systèmes embarqués',
              defaultSem: 'S3',
              tabs: ['S1', 'S2', 'S3', 'S4'],
              semesters: {
                S3: [
                  { name: 'Conception des systèmes complexes et embarqués', cat: 'elec' }
                ],
                S4: [
                  { name: 'Stage pratique', cat: 'comp' },
                  { name: 'Mémoire de Master', cat: 'comp' }
                ]
              }
            }
          ]
        },
        mi: {
          filiere: 'Mathematics (MI)',
          shortName: 'MI',
          years: [
            {
              code: 'L1',
              title: 'Première année',
              specialite: 'Tronc commun MI',
              defaultSem: 'S1',
              tabs: ['S1', 'S2', 'S3', 'S4'],
              semesters: {
                S1: [
                  { name: 'Analyse 1', cat: 'math' },
                  { name: 'Algèbre 1', cat: 'math' },
                  { name: 'Algorithmique et structure de données 1', cat: 'info' },
                  { name: 'Structure machine 1', cat: 'info' },
                  { name: 'Terminologie scientifique', cat: 'comp' },
                  { name: 'Langue étrangère', cat: 'comp' },
                  { name: 'Physique 1 (ou Électronique)', cat: 'phys' }
                ],
                S2: [
                  { name: 'Analyse 2', cat: 'math' },
                  { name: 'Algèbre 2', cat: 'math' },
                  { name: 'Algorithmique et structure de données 2', cat: 'info' },
                  { name: 'Structure machine 2', cat: 'info' },
                  { name: 'Probabilités et statistique descriptive', cat: 'math' },
                  { name: 'TIC', cat: 'info' },
                  { name: 'Outils de programmation pour les mathématiques', cat: 'info' },
                  { name: 'Physique 2 (Électricité générale)', cat: 'phys' }
                ]
              }
            },
            {
              code: 'L2',
              title: 'Deuxième année',
              specialite: 'Mathématiques',
              defaultSem: 'S3',
              tabs: ['S1', 'S2', 'S3', 'S4'],
              semesters: {
                S3: [
                  { name: 'Analyse 3', cat: 'math' },
                  { name: 'Algèbre 3', cat: 'math' },
                  { name: 'Introduction à la topologie', cat: 'math' },
                  { name: 'Analyse numérique 1', cat: 'math' },
                  { name: 'Logique mathématique', cat: 'math' },
                  { name: 'Outils de programmation 2', cat: 'info' },
                  { name: 'Histoire des mathématiques', cat: 'comp' }
                ],
                S4: [
                  { name: 'Analyse 4', cat: 'math' },
                  { name: 'Algèbre 4', cat: 'math' },
                  { name: 'Analyse complexe', cat: 'math' },
                  { name: 'Analyse numérique 2', cat: 'math' },
                  { name: 'Probabilités', cat: 'math' },
                  { name: 'Géométrie', cat: 'math' },
                  { name: 'Application des mathématiques aux autres sciences', cat: 'math' }
                ]
              }
            },
            {
              code: 'L3',
              title: 'Troisième année',
              specialite: 'Mathématiques',
              defaultSem: 'S5',
              tabs: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'],
              semesters: {
                S5: [
                  { name: 'Mesure et Intégration', cat: 'math' },
                  { name: 'Espaces vectoriels normés', cat: 'math' },
                  { name: 'Équations Différentielles', cat: 'math' },
                  { name: 'Équations de la physique mathématique', cat: 'math' },
                  { name: 'Optimisation sans contraintes', cat: 'math' },
                  { name: 'Initiation à la didactique des mathématiques', cat: 'comp' }
                ],
                S6: [
                  { name: 'Transformations intégrales dans les espaces Lp', cat: 'math' },
                  { name: 'Géométrie différentielle', cat: 'math' },
                  { name: 'Éthique et déontologie', cat: 'comp' }
                ]
              }
            },
            {
              code: 'M1',
              title: 'Première année Master',
              specialite: 'Mathématiques',
              defaultSem: 'S1',
              tabs: ['S1', 'S2', 'S3', 'S4'],
              semesters: {
                S1: [
                  { name: 'Analyse fonctionnelle', cat: 'math' },
                  { name: 'Distributions', cat: 'math' },
                  { name: 'Théorie spectrale des opérateurs', cat: 'math' },
                  { name: 'Fonctions analytiques', cat: 'math' },
                  { name: 'Fonctions spéciales', cat: 'math' },
                  { name: 'Analyse non archimédienne', cat: 'math' },
                  { name: 'Anglais', cat: 'comp' }
                ]
              }
            },
            {
              code: 'M2',
              title: 'Deuxième année Master',
              specialite: 'Mathématiques',
              defaultSem: 'S3',
              tabs: ['S1', 'S2', 'S3', 'S4'],
              semesters: {
                S3: [
                  { name: 'Analyse multivoque', cat: 'math' },
                  { name: 'Analyse asymptotique', cat: 'math' },
                  { name: 'Analyse numérique des EDP', cat: 'math' },
                  { name: 'Optimisation', cat: 'math' },
                  { name: 'Équations aux différences', cat: 'math' },
                  { name: 'Méthodologie du mémoire', cat: 'comp' },
                  { name: 'Législation', cat: 'comp' },
                  { name: 'Anglais', cat: 'comp' }
                ]
              }
            }
          ]
        }
      };

      // Register all LMD modules into SEARCH_INDEX
      Object.entries(LMD_DATA).forEach(([key, filiereObj]) => {
        filiereObj.years.forEach(yr => {
          Object.entries(yr.semesters).forEach(([sem, mods]) => {
            mods.forEach(m => {
              SEARCH_INDEX.push({
                label: `${m.name} — ${filiereObj.shortName} ${yr.code} (${sem})`,
                page: key === 'info' ? 'infoEngineer' : key
              });
            });
          });
        });
      });

      // If the administrator has saved academic data, use it in the existing student UI.
      if (window.PORTAL_ADMIN_DB) {
        const adminData = window.PORTAL_ADMIN_DB;
        for (const key of Object.keys(LMD_DATA)) {
          const field = (adminData.fields || []).find(f => f.pageKey === key);
          if (!field) continue;
          const specialtyIds = (adminData.specialties || []).filter(s => s.fieldId === field.id).map(s => s.id);
          const years = (adminData.years || []).filter(y => specialtyIds.includes(y.specialtyId)).sort((a,b)=>(a.order||0)-(b.order||0));
          LMD_DATA[key] = {
            ...LMD_DATA[key],
            filiere: field.name || LMD_DATA[key].filiere,
            years: years.map(year => {
              const sems = (adminData.semesters || []).filter(s => s.yearId === year.id).sort((a,b)=>(a.order||0)-(b.order||0));
              const semesterMap = {};
              sems.forEach(sem => {
                semesterMap[sem.code || sem.name] = (adminData.modules || []).filter(m => m.semesterId === sem.id).sort((a,b)=>(a.order||0)-(b.order||0)).map(m => ({name:m.name, cat:m.category || m.cat || 'comp'}));
              });
              const tabs = Array.isArray(year.tabs) && year.tabs.length ? year.tabs : sems.map(s => s.code || s.name);
              return {code:year.code || year.name, title:year.title || year.name, specialite:year.specialite || '', defaultSem:year.defaultSem || tabs[0], tabs, semesters:semesterMap};
            })
          };
        }
      }

      function createLmdPortal(filiereKey, rootId) {
        const root = document.getElementById(rootId);
        if (!root) return;
        const data = LMD_DATA[filiereKey];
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
                <div class="font-medium text-base text-white group-hover:text-amber-300 transition-colors">${m.name}</div>
                <div class="flex flex-wrap items-center gap-1.5 mt-2">
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-medium border ${catInfo.badge}">${catInfo.label}</span>
                  <span class="px-2 py-0.5 rounded-md bg-white/[0.06] text-[11px] text-slate-300 border border-white/10">${data.filiere}</span>
                  <span class="px-2 py-0.5 rounded-md bg-amber-400/10 text-[11px] text-amber-300 border border-amber-400/25 font-medium">${yr.code}</span>
                  <span class="px-2 py-0.5 rounded-md bg-white/[0.06] text-[11px] text-slate-200 border border-white/10">${sem === 'M1' ? 'M1' : sem}</span>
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
                      <span class="font-serif text-xl sm:text-2xl text-amber-300">${semLabel}</span>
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
                    <span class="font-serif text-2xl sm:text-3xl text-slate-100">${yr.code} — ${yr.title}</span>
                    <span class="block text-xs text-amber-300/90 mt-0.5">${yr.specialite} • ${totalMods} modules</span>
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
                <h2 class="font-serif text-2xl sm:text-3xl text-white mb-4">Results for "${state.query}" (${results.length})</h2>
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
                  ${renderCycleGroup('Informatique Ingénieur (Years 1 — 5)', data.filiere + ' • Software Engineering • S1 to S10', data.years, true)}
                </div>
              `;
            } else {
              const licenceYears = data.years.filter(y => y.code.startsWith('L'));
              const masterYears = data.years.filter(y => y.code.startsWith('M'));
              mainContent = `
                <div class="space-y-5 lmd-animate-in">
                  ${renderCycleGroup('Bachelor (L1 — L3)', data.filiere + ' • Year 1, Year 2 & Year 3', licenceYears, true)}
                  ${renderCycleGroup('Master (M1 — M2)', data.filiere + ' • Master 1 & Master 2', masterYears, false)}
                </div>
              `;
            }
          }

          root.innerHTML = `
            <div class="space-y-6">
              <div class="glass-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="relative flex-1 max-w-md">
                  <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="text" data-lmd-search value="${state.query.replace(/"/g, '&quot;')}" placeholder="Search a module in ${data.shortName}..." class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400/60" />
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

      createLmdPortal('info', 'infoPortalRoot');
      createLmdPortal('infoLmd', 'infoLmdPortalRoot');
      createLmdPortal('st', 'stPortalRoot');
      createLmdPortal('mi', 'miPortalRoot');
    })();