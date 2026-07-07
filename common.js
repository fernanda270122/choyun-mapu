// Menú móvil
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('is-open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('is-open'));
});

// Desplegables del nav (Unidades, Actividades)
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
  const toggle = dropdown.querySelector('.dropdown__toggle');
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen);
  });
});

document.addEventListener('click', (e) => {
  dropdowns.forEach(dropdown => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('is-open');
      dropdown.querySelector('.dropdown__toggle').setAttribute('aria-expanded', 'false');
    }
  });
});

// Tarjetas desplegables "Sobre Nosotros"
document.querySelectorAll('.stat__toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const stat = toggle.closest('.stat');
    const isOpen = stat.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen);
  });
});

// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();
