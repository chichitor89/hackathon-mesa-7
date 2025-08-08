
// script.js
const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

// Credenciales simuladas
const validUsername = 'admin';
const validPassword = '1234';

loginForm.addEventListener('submit', function (e) {
  e.preventDefault(); // Evita el envío del formulario

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if (username === validUsername && password === validPassword) {
    message.style.color = 'green';
    message.textContent = '¡Inicio de sesión exitoso!';
  } else {
    message.style.color = 'red';
    message.textContent = 'Usuario o contraseña incorrectos.';
  }
});
