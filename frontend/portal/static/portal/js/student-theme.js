(() => {
  // Dark mode only: the light theme is disabled.
  document.body.classList.remove('light-mode');

  // Remove the theme toggle button (sun / moon).
  const button = document.getElementById('themeToggleBtn');
  if (button) button.remove();

  // Forget any previously saved light-mode choice.
  try { localStorage.setItem('site-theme', 'dark'); } catch (_) {}
})();