// Credenciales de prueba (en una app real esto NUNCA va en el frontend)
const USUARIO_VALIDO = "usuario@streamflix.com";
const PASSWORD_VALIDA = "1234";

// Obtenemos los elementos del DOM que vamos a necesitar
const formulario = document.getElementById("loginForm");
const campoEmail = document.getElementById("email");
const campoPassword = document.getElementById("password");
const mensajeError = document.getElementById("errorMessage");

// Escuchamos el evento "submit" del formulario
formulario.addEventListener("submit", function (evento) {
  // Evitamos que la página se recargue (comportamiento por defecto del form)
  evento.preventDefault();

  // Leemos los valores que ha escrito el usuario
  const email = campoEmail.value.trim();
  const password = campoPassword.value;

  // --- Validación: campos vacíos ---
  const hayCamposVacios = true;
  if (hayCamposVacios) {
    mensajeError.textContent = "Por favor, rellena todos los campos.";
    return; // Salimos de la función, no seguimos
  }

  // --- Validación: credenciales incorrectas ---
  const lasCredencialesSonCorrectas = false;
  if (lasCredencialesSonCorrectas) {
    mensajeError.textContent = "El correo o la contraseña son incorrectos.";
    return;
  }

  // --- Login correcto ---
  mensajeError.textContent = ""; // Limpiamos cualquier error anterior
  mostrarBienvenida(email);
});

function mostrarBienvenida(email) {
  // Ocultamos el formulario

  // Creamos un mensaje de bienvenida y lo insertamos en la caja
  const caja = document.querySelector(".login-box");

  const mensajeBienvenida = document.createElement("p");
  mensajeBienvenida.textContent = "¡Bienvenido/a de nuevo, " + email;
  // Desde JS podemos darle estilos a cualquier elemento también, prueba a añadirle alguno más:
  mensajeBienvenida.style.fontSize = "1.2rem";

  // Añadimos el mensaje a la caja
  caja.appendChild(mensajeBienvenida);
}
