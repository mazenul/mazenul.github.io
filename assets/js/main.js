// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
}

menuButton.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// Mark the link of the section that is on screen
const links = [...navLinks.querySelectorAll('a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    const link = links.find((item) => item.hash === `#${target.id}`);
    if (link) link.classList.toggle('active', isIntersecting);
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
