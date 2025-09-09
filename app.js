// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

  // Estado de la aplicación
  const amigos = [];

  // Referencias del DOM (según tu HTML)
  const input = document.getElementById('amigo');
  const lista = document.getElementById('listaAmigos');
  const resultado = document.getElementById('resultado');
  const btnSortear = document.querySelector('.button-draw'); // para habilitar/deshabilitar

  // Habilita/deshabilita el botón de sorteo
  function actualizarBotonSorteo() {
    if (!btnSortear) return;
    const disabled = amigos.length === 0;
    btnSortear.disabled = disabled;
    btnSortear.setAttribute('aria-disabled', disabled ? 'true' : 'false');
  }

  // Limpia el área del resultado
  function limpiarResultado() {
    resultado.innerHTML = '';
  }

  // Renderiza la lista de amigos
  function renderLista() {
    lista.innerHTML = '';
    amigos.forEach((nombre) => {
      const li = document.createElement('li');
      li.textContent = nombre;
      lista.appendChild(li);
    });

    actualizarBotonSorteo();
    limpiarResultado();
  }

  // Función global para el botón "Añadir" (usada por onclick en tu HTML)
  window.agregarAmigo = function agregarAmigo() {
    const nombre = (input.value || '').trim();

    if (!nombre) {
      alert('Por favor, escribe un nombre válido.');
      input.focus();
      return;
    }

    // Se permiten duplicados por simplicidad
    amigos.push(nombre);

    input.value = '';
    input.focus();
    renderLista();
  };

  // Función global para el botón "Sortear amigo" (usada por onclick en tu HTML)
  window.sortearAmigo = function sortearAmigo() {
    if (amigos.length === 0) {
      alert('Agrega al menos un nombre antes de sortear.');
      return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const ganador = amigos[indice];

    // Mostrar el resultado en el <ul id="resultado"> como un único <li>
    resultado.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = `🎉 El amigo secreto es: ${ganador}`;
    resultado.appendChild(li);
  };

  // Permitir agregar con Enter desde el input
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      window.agregarAmigo();
    }
  });

  // Estado inicial
  renderLista();

