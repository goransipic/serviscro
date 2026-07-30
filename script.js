document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const iconMenu = menuToggle.querySelector('.icon-menu');
const iconX = menuToggle.querySelector('.icon-x');

function setMenuOpen(open) {
  mobileMenu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  iconMenu.toggleAttribute('hidden', open);
  iconX.toggleAttribute('hidden', !open);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(mobileMenu.hidden);
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
});
