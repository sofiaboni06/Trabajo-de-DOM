document.addEventListener('DOMContentLoaded', () => {


  const enlace = document.getElementById('miEnlace');
  console.log('Href original de miEnlace:', enlace.getAttribute('href'));


  enlace.setAttribute('href', 'https://www.google.com');

  console.log('Href actualizado de miEnlace:', enlace.getAttribute('href'));

  const tituloVisible = document.querySelector('.titulo');
  if (tituloVisible) {
    tituloVisible.textContent = 'Título modificado por Ejercicio 2';
  }


  document.title = 'Ejercicio 2 - DOM (modificado)';
  const caja = document.getElementById('cajaHTML');
  const htmlAnterior = caja.innerHTML;
  console.log('HTML anterior de #cajaHTML:', htmlAnterior);
  caja.innerHTML = '<p>Contenido <em>nuevo</em> insertado con <strong>innerHTML</strong>.</p>';
  const targetValor = enlace.getAttribute('target');
  console.log('target actual de miEnlace:', targetValor);
  document.body.style.backgroundImage = 'linear-gradient(135deg, #021021, #122b31)';

  console.log('Ejercicio 2 completado: href actualizado, título modificado, innerHTML reemplazado.');

});
