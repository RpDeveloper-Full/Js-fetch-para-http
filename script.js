// Seleccionamos el botón y el contenedor de resultado
const boton = document.getElementById('cargar');
const resultado = document.getElementById('resultado');

// Función que usa fetch para obtener un usuario aleatorio
function obtenerUsuario() {
  fetch('https://randomuser.me/api/')
    .then(respuesta => respuesta.json())
    .then(datos => {
      const usuario = datos.results[0];
      resultado.innerHTML = `
        <p><strong>Nombre:</strong> ${usuario.name.first} ${usuario.name.last}</p>
        <p><strong>Correo:</strong> ${usuario.email}</p>
        <img src="${usuario.picture.medium}" alt="Foto del usuario">
      `;
    })
    .catch(error => {
      resultado.innerHTML = `<p>Error al obtener los datos</p>`;
      console.error('Error:', error);
    });
}

// Evento click para el botón
boton.addEventListener('click', obtenerUsuario);