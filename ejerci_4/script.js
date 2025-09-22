document.addEventListener('DOMContentLoaded', () => {
  const reemplazarBtn = document.getElementById('reemplazarBtn');
  const restaurarBtn = document.getElementById('restaurarBtn');
  const area = document.getElementById('areaReemplazo');
  let originalHTML = area.innerHTML;
  reemplazarBtn.addEventListener('click', () => {
    const primerDiv = area.querySelector('div');
    if (!primerDiv) return;
    const nuevo = document.createElement('div');
    nuevo.className = 'bloque';
    nuevo.textContent = 'Este es el nuevo DIV reemplazando al primero.';
    primerDiv.parentNode.replaceChild(nuevo, primerDiv);
  });
  restaurarBtn.addEventListener('click', () => {
    area.innerHTML = originalHTML;
  });
});
