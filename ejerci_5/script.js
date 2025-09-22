document.addEventListener('DOMContentLoaded', () => {
  const clickMeBtn = document.getElementById('clickMe');
  const removeEventBtn = document.getElementById('removeEvent');
  const addEventBtn = document.getElementById('addEvent');
  const delegationArea = document.getElementById('delegationArea');

  function handleClickMe() {
    alert('¡Botón ClickMe pulsado!');
  }

  clickMeBtn.addEventListener('click', handleClickMe);

  removeEventBtn.addEventListener('click', () => {
    clickMeBtn.removeEventListener('click', handleClickMe);
    console.log('Evento ClickMe removido');
  });

  addEventBtn.addEventListener('click', () => {
    clickMeBtn.addEventListener('click', handleClickMe);
    console.log('Evento ClickMe agregado');
  });

  delegationArea.addEventListener('click', (e) => {
    const item = e.target.closest('.item');
    if (!item || !delegationArea.contains(item)) return;
    console.log('DelegationArea manejó:', item.textContent.trim());
    item.style.transform = 'scale(0.98)';
    setTimeout(() => item.style.transform = '', 120);
  });
});
