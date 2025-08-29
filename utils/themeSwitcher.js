// utils/themeSwitcher.js
export function initThemeSwitcher() {
  const switcher = document.getElementById('theme-switcher');
  if (!switcher) return;

  const html = document.documentElement;

  const getSystemPref = () =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  // initial theme
  const saved = localStorage.getItem('theme');
  const initial = saved || getSystemPref() || 'dark';
  html.setAttribute('data-theme', initial);

  const dispatch = (theme) => {
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
  };

  switcher.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    dispatch(next);
  });
}
