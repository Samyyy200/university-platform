/* Core UI helpers shared by every page: config, escaping, toast, modal,
   navigation, accordions, scroll reveal and the ambient background. */
(function () {
  'use strict';

  const FS = (window.FS = window.FS || {});
  const cfgEl = document.getElementById('fs-config');
  FS.config = cfgEl ? JSON.parse(cfgEl.textContent) : { api: {}, routes: {}, static: {} };

  /* Always escape data coming from the API before putting it in innerHTML. */
  FS.esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  };

  FS.debounce = function (fn, wait) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  };

  FS.formatDate = function (iso) {
    try {
      return new Date(iso).toLocaleDateString('fr-DZ', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch (_) {
      return iso;
    }
  };

  /* ---- Toast ---------------------------------------------------------- */
  let toastTimer = null;
  FS.toast = function (msg) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toastText');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.setAttribute('role', 'status');
    toast.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('opacity-0', 'translate-y-4'), 3200);
  };

  /* ---- Modal ---------------------------------------------------------- */
  const modal = document.getElementById('appModal');
  const modalBody = document.getElementById('modalBody');
  FS.openModal = function (html) {
    modalBody.innerHTML = html;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    const focusable = modalBody.querySelector('input, textarea, select, button, a');
    if (focusable) setTimeout(() => focusable.focus(), 30);
    return modalBody;
  };
  FS.closeModal = function () {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modalBody.innerHTML = '';
  };
  document.getElementById('closeModalBtn')?.addEventListener('click', FS.closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) FS.closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal && !modal.classList.contains('hidden')) FS.closeModal();
    FS.closeSearch?.();
  });

  /* ---- Navigation ----------------------------------------------------- */
  FS.navigateTo = function (key) {
    const url = FS.config.routes[key];
    if (url) window.location.href = url;
  };
  // Buttons injected in modals use data-nav="<key>".
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-nav]');
    if (el) FS.navigateTo(el.dataset.nav);
  });

  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  mobileMenuBtn?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('hidden') === false;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('[data-toast]').forEach((btn) => {
    btn.addEventListener('click', () => FS.toast(btn.dataset.toast));
  });

  /* ---- Accordions ----------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    const item = trigger.closest('.accordion-item');
    if (item) item.classList.toggle('open');
  });

  /* ---- Status badges (used by requests + staff pages) ------------------ */
  FS.STATUS = {
    submitted: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
    in_review: 'bg-amber-400/15 text-amber-300 border-amber-400/35',
    approved: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    rejected: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    ready: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  };
  FS.statusBadge = function (status, label) {
    const cls = FS.STATUS[status] || FS.STATUS.submitted;
    return `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium border ${cls}">${FS.esc(label || status)}</span>`;
  };

  /* ---- Scroll reveal --------------------------------------------------- */
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
      }, { threshold: 0.1 })
    : null;
  FS.triggerReveals = function () {
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95 || !observer) el.classList.add('visible');
      else observer.observe(el);
    });
  };
  FS.triggerReveals();

  /* ---- Hero parallax ---------------------------------------------------- */
  const heroImg = document.getElementById('heroCampusImg');
  if (heroImg && !reduceMotion) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 500);
      heroImg.style.transform = `scale(1.06) translateY(${y * 0.08}px)`;
    }, { passive: true });
  }

  /* ---- Floating particles ------------------------------------------------ */
  const canvas = document.getElementById('particleCanvas');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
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
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
})();
