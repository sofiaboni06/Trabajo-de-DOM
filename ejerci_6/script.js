document.addEventListener('DOMContentLoaded', () => {
  const texto = document.getElementById('textoDemo');
  const btnColor = document.getElementById('cambiarColor');
  const btnFondo = document.getElementById('cambiarFondo');
  const btnTamano = document.getElementById('cambiarTamaño');
  const btnReset = document.getElementById('resetear');

  btnColor.addEventListener('click', () => {
    texto.style.color = texto.style.color === 'yellow' ? '#fff' : 'yellow';
  });

  btnFondo.addEventListener('click', () => {
    texto.style.backgroundColor = texto.style.backgroundColor === 'crimson' ? 'rgba(255,255,255,0.05)' : 'crimson';
  });

  btnTamano.addEventListener('click', () => {
    texto.style.fontSize = texto.style.fontSize === '2rem' ? '1rem' : '2rem';
  });

  btnReset.addEventListener('click', () => {
    texto.style.color = '#fff';
    texto.style.backgroundColor = 'rgba(255,255,255,0.05)';
    texto.style.fontSize = '1rem';
  });

  // Gestión de tareas
  const tareaInput = document.getElementById('tareaInput');
  const agregarTareaBtn = document.getElementById('agregarTarea');
  const listaTareas = document.getElementById('listaTareas');

  function crearTarea(texto) {
    // Crear el contenedor de la tarea
    const tareaDiv = document.createElement('div');
    tareaDiv.className = 'tarea-item';
    tareaDiv.style.display = 'flex';
    tareaDiv.style.alignItems = 'center';
    tareaDiv.style.justifyContent = 'space-between';
    tareaDiv.style.background = 'rgba(255,255,255,0.05)';
    tareaDiv.style.margin = '8px 0';
    tareaDiv.style.padding = '8px 12px';
    tareaDiv.style.borderRadius = '8px';

    // Texto de la tarea
    const textoSpan = document.createElement('span');
    textoSpan.textContent = texto;
    textoSpan.style.flex = '1';

    // Icono de realizado
    const checkBtn = document.createElement('button');
    checkBtn.innerHTML = '✔️';
    checkBtn.title = 'Marcar como realizada';
    checkBtn.style.background = 'none';
    checkBtn.style.border = 'none';
    checkBtn.style.fontSize = '1.3rem';
    checkBtn.style.cursor = 'pointer';
    checkBtn.style.color = 'orange';
    checkBtn.style.marginRight = '10px';
    checkBtn.addEventListener('click', () => {
      if (checkBtn.style.color === 'orange') {
        checkBtn.style.color = 'green';
        textoSpan.style.textDecoration = 'line-through';
      } else {
        checkBtn.style.color = 'orange';
        textoSpan.style.textDecoration = 'none';
      }
    });

    // Icono de eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '🗑️';
    deleteBtn.title = 'Eliminar tarea';
    deleteBtn.style.background = 'none';
    deleteBtn.style.border = 'none';
    deleteBtn.style.fontSize = '1.3rem';
    deleteBtn.style.cursor = 'pointer';
    deleteBtn.style.color = 'red';
    deleteBtn.addEventListener('click', () => {
      tareaDiv.remove();
    });

    tareaDiv.appendChild(textoSpan);
    tareaDiv.appendChild(checkBtn);
    tareaDiv.appendChild(deleteBtn);
    listaTareas.appendChild(tareaDiv);
  }

  agregarTareaBtn.addEventListener('click', () => {
    const texto = tareaInput.value.trim();
    if (texto) {
      crearTarea(texto);
      tareaInput.value = '';
      tareaInput.focus();
    }
  });

  tareaInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      agregarTareaBtn.click();
    }
  });
});
