const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle?.addEventListener('click', () => {
  const expanded = siteNav.classList.toggle('nav-open');
  navToggle.textContent = expanded ? 'Close' : 'Menu';
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (siteNav.classList.contains('nav-open')) {
      siteNav.classList.remove('nav-open');
      navToggle.textContent = 'Menu';
    }
  });
});
