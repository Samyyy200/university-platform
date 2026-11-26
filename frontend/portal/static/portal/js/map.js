(function () {
  'use strict';
  const FS = window.FS;
  const img = document.getElementById('mapImage');
  const label = document.getElementById('zoomLabel');
  if (!img) return;
  let zoom = 1;
  const apply = () => {
    img.style.transform = `scale(${zoom})`;
    if (label) label.textContent = `${Math.round(zoom * 100)}%`;
  };
  document.getElementById('zoomInBtn')?.addEventListener('click', () => { zoom = Math.min(2.2, +(zoom + 0.2).toFixed(1)); apply(); });
  document.getElementById('zoomOutBtn')?.addEventListener('click', () => { zoom = Math.max(0.8, +(zoom - 0.2).toFixed(1)); apply(); });
  document.getElementById('zoomResetBtn')?.addEventListener('click', () => { zoom = 1; apply(); });
  document.getElementById('downloadMapBtn')?.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = img.src;
    a.download = 'MAP_INIM_Faculte_des_Sciences.jpg';
    document.body.appendChild(a);
    a.click();
    a.remove();
    FS.toast('Téléchargement de MAP INIM lancé');
  });
})();
