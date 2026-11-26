/* Sign-in / sign-out UI and the account chip in the header. */
(function () {
  'use strict';
  const FS = window.FS;
  const esc = FS.esc;
  const listeners = [];

  const INPUT = 'w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white text-sm placeholder-slate-400 focus:outline-none focus:border-amber-400/60';

  function user() {
    const s = FS.session.get();
    return s && s.user ? s.user : null;
  }

  function renderArea() {
    const area = document.getElementById('authArea');
    if (!area) return;
    const u = user();
    if (!u) {
      area.innerHTML = `<button type="button" id="signInBtn" class="px-4 py-2 rounded-full bg-amber-400/15 hover:bg-amber-400 hover:text-obsidian border border-amber-400/30 text-amber-300 text-sm font-medium transition">Sign in</button>`;
      document.getElementById('signInBtn').addEventListener('click', () => FS.auth.openLogin());
      return;
    }
    const first = (u.full_name || u.matricule).split(' ')[0];
    const staffLink = u.role === 'staff'
      ? `<a href="${esc(FS.config.routes.staff)}" class="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition">Staff</a>`
      : '';
    area.innerHTML = `
      ${staffLink}
      <span class="hidden sm:inline text-sm text-slate-200 max-w-[8rem] truncate" title="${esc(u.full_name)} (${esc(u.matricule)})">${esc(first)}</span>
      <button type="button" id="signOutBtn" class="px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition">Sign out</button>`;
    document.getElementById('signOutBtn').addEventListener('click', () => FS.auth.logout());
  }

  function notify() {
    listeners.forEach((fn) => { try { fn(user()); } catch (e) { console.error(e); } });
  }

  FS.auth = {
    user,
    isStaff: () => !!user() && user().role === 'staff',
    isStudent: () => !!user() && user().role === 'student',
    onChange(fn) { listeners.push(fn); },
    refreshUi() { renderArea(); notify(); },

    async login(matricule, password) {
      const data = await FS.api.post('auth', '/api/auth/login/', { body: { matricule, password } });
      FS.session.set({ access: data.access, refresh: data.refresh, user: data.user });
      this.refreshUi();
      return data.user;
    },

    logout() {
      FS.session.clear();
      this.refreshUi();
      FS.toast('You have been signed out');
    },

    /* Opens the sign-in modal; onSuccess(user) runs after a good login. */
    openLogin(onSuccess) {
      const hint = FS.config.debug
        ? `<p class="text-xs text-slate-400 mt-4">Demo accounts (development only): student <span class="text-amber-300">202031012345</span> / <span class="text-amber-300">student123</span> &middot; staff <span class="text-amber-300">staff01</span> / <span class="text-amber-300">staff12345</span></p>`
        : '';
      FS.openModal(`
        <span class="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">4 STUDENT account</span>
        <h3 class="font-serif text-3xl text-white mt-1 mb-4">Sign in</h3>
        <form id="loginForm" class="space-y-3" novalidate>
          <label class="block text-xs text-slate-300">Matricule
            <input name="matricule" type="text" required autocomplete="username" inputmode="numeric" class="${INPUT} mt-1" />
          </label>
          <label class="block text-xs text-slate-300">Password
            <input name="password" type="password" required autocomplete="current-password" class="${INPUT} mt-1" />
          </label>
          <p id="loginError" role="alert" class="hidden text-sm text-rose-300"></p>
          <button type="submit" class="btn-gold w-full py-3 rounded-xl text-sm font-semibold">Sign in</button>
        </form>
        ${hint}
      `);
      const form = document.getElementById('loginForm');
      const error = document.getElementById('loginError');
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const matricule = form.elements.matricule.value.trim();
        const password = form.elements.password.value;
        if (!matricule || !password) {
          error.textContent = 'Enter your matricule and your password.';
          error.classList.remove('hidden');
          return;
        }
        const submit = form.querySelector('button[type=submit]');
        submit.disabled = true;
        submit.classList.add('opacity-60');
        try {
          const u = await FS.auth.login(matricule, password);
          FS.closeModal();
          FS.toast(`Signed in as ${u.full_name}`);
          if (onSuccess) onSuccess(u);
        } catch (err) {
          error.textContent = err.status === 401
            ? 'Wrong matricule or password.'
            : err.message;
          error.classList.remove('hidden');
          submit.disabled = false;
          submit.classList.remove('opacity-60');
        }
      });
    },
  };

  renderArea();
})();
