// app.js - navegación por secciones + Ejercicio 1 (selección DOM)

document.addEventListener('DOMContentLoaded', () => {

  /* ====== NAVEGACIÓN: scroll suave y manejo de link 'activo' ====== */
  const navLinks = document.querySelectorAll('.nav-links a');

  // Activar scroll suave nativo (para navegadores modernos)
  // Alternativa: usar scrollIntoView con comportamiento 'smooth' por JS en cada click.
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // si href es ancla interna como #eje_1
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // marcar el enlace como activo (clase)
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });

  // Observador para actualizar link activo según la sección visible
  const sections = document.querySelectorAll('.section');
  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -40% 0px', // centra el foco en la sección
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const matchingLink = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (matchingLink) matchingLink.classList.add('active');
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));


  /* ====== EJERCICIO 1: Seleccionar y mostrar información del DOM ====== */
  // 1) getElementById -> #info
  const infoDiv = document.getElementById('info');
  console.log('Contenido de #info:', infoDiv ? infoDiv.textContent : 'No existe #info');

  // 2) querySelector -> primer .detalle
  const primerDetalle = document.querySelector('#eje_1 .detalle'); // acotado a la sección eje_1
  if (primerDetalle) primerDetalle.textContent = 'Este es un detalle modificado (desde JS)';

  // 3) querySelectorAll -> todos los <p> dentro de la sección eje_1
  const todosParrafos = document.querySelectorAll('#eje_1 p');
  todosParrafos.forEach(p => {
    p.style.backgroundColor = 'rgba(173,216,230,0.12)'; // lightblue suave
    p.style.padding = '6px';
    p.style.borderRadius = '6px';
  });

});
