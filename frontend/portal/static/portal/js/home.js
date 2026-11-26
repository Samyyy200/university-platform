(function () {
  'use strict';
  const FS = window.FS;

  document.getElementById('heroBacheliersBtn')?.addEventListener('click', () => {
    const heading = Array.from(document.querySelectorAll('h2'))
      .find((h) => h.textContent.includes('What are you looking for'));
    const block = heading && heading.closest('.max-w-7xl');
    if (block) block.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('inimShowMoreBtn')?.addEventListener('click', () => {
    FS.openModal(`
      <div class="flex items-center gap-4 mb-4">
        <img src="${FS.esc(FS.config.static.asset3)}" alt="INIM" class="w-16 h-16 rounded-xl bg-white p-1.5 object-contain" />
        <div>
          <h3 class="font-serif text-3xl text-white">INIM</h3>
          <p class="text-sm text-amber-300">Faculty of Sciences — Université de Boumerdes</p>
        </div>
      </div>
      <p class="text-sm text-slate-300 leading-relaxed mb-5">Retrouvez les départements de Chimie (Bloc 1), Biologie (Bloc 2), Mathématiques (Bloc 3), Informatique (Bloc 5) et Physique (Bloc 6) directement sur le plan du campus.</p>
      <div class="flex flex-wrap gap-3">
        <button type="button" data-nav="map" class="btn-gold px-5 py-2.5 rounded-xl text-sm font-semibold">Ouvrir MAP INIM →</button>
        <button type="button" data-nav="specialities" class="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition">Voir Spécialités</button>
      </div>
    `);
  });
})();
