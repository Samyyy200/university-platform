(() => {
    const button = document.getElementById('themeToggleBtn');
    const sun = document.getElementById('themeSunIcon');
    const moon = document.getElementById('themeMoonIcon');
    if (!button || !sun || !moon) return;

    function applyTheme(theme) {
      const isLight = theme === 'light';
      document.body.classList.toggle('light-mode', isLight);
      sun.classList.toggle('hidden', isLight);
      moon.classList.toggle('hidden', !isLight);
      const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      try { localStorage.setItem('site-theme', theme); } catch (_) {}
    }

    let savedTheme = 'dark';
    try { savedTheme = localStorage.getItem('site-theme') || 'dark'; } catch (_) {}
    applyTheme(savedTheme === 'light' ? 'light' : 'dark');
    button.addEventListener('click', () => {
      applyTheme(document.body.classList.contains('light-mode') ? 'dark' : 'light');
    });
  })();
