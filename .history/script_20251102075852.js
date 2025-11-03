// superbase connect

  import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

  const supabaseUrl = 'https://YOUR_PROJECT_URL.supabase.co'
  const supabaseKey = 'YOUR_PUBLIC_ANON_KEY'
  const supabase = createClient(supabaseUrl, supabaseKey)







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
