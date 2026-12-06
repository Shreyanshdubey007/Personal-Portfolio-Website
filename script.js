const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('#main-menu');
const mobileNav = window.matchMedia('(max-width: 800px)');

function setMenuOpen(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menuBtn.addEventListener('click', () => {
  setMenuOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});

menuBtn.closest('nav').addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
    event.preventDefault();
    setMenuOpen(false);
    menuBtn.focus();
  }
});

mobileNav.addEventListener('change', event => {
  if (!event.matches) setMenuOpen(false);
});

window.addEventListener('scroll', () => {
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 20);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();