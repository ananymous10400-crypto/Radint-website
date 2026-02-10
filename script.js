const current = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-list a').forEach((link) => {
  if (link.getAttribute('href') === current) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuButton && siteNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}
