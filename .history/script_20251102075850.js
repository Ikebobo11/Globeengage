// superbase connect









let loginForm = document.getElementById('loginForm');
let signupForm = document.getElementById('signupForm');
let toSignIn = document.getElementById('toSignIn');
let toLogin = document.getElementById('toLogin');

// Switch to Sign Up
toSignIn.addEventListener('click', () => {
  loginForm.classList.add('hidden');
  signupForm.classList.remove('hidden');
});

// Switch to Login
toLogin.addEventListener('click', () => {
  signupForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
});

// Example submission
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Login successful! Welcome back to GlobeEngage 🌍');
});

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Account created! Welcome to GlobeEngage 🚀');
});
