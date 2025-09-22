document.addEventListener('DOMContentLoaded', () => {
  const crearParrafoBtn = document.getElementById('crearParrafoBtn');
  const eliminarBtn = document.getElementById('eliminarBtn');
  const contenedor = document.getElementById('contenedorParrafos');

  crearParrafoBtn.addEventListener('click', () => {
    const nuevoP = document.createElement('p');
    nuevoP.textContent = 'Párrafo creado dinámicamente (' + new Date().toLocaleTimeString() + ')';
    contenedor.appendChild(nuevoP);
  });

  eliminarBtn.addEventListener('click', () => {
    const primerP = contenedor.querySelector('p');
    if (primerP) primerP.remove();
    else console.warn('No hay <p> para eliminar en el contenedor.');
  });
});
