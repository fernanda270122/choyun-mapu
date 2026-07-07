// Formulario de contacto (placeholder: reemplazar con envío real, ej. mailto, EmailJS o backend propio)
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // TODO: conectar con servicio de envío real (EmailJS, Formspree, backend propio, etc.)
  formNote.textContent = '¡Gracias! Tu mensaje fue recibido (conectar formulario a un servicio real antes de publicar).';
  contactForm.reset();
});
