// superbase connect

  import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

  const supabaseUrl = 'https://xnjmeqlcodgmpfcgvoid.supabase.co'
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhuam1lcWxjb2RnbXBmY2d2b2lkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMDU4NDUsImV4cCI6MjA3NzU4MTg0NX0.1eKG92oBY-HTR-2d-BSawbczLhXHKxnOOGXVA_nmCYs'
  const supabase = createClient(supabaseUrl, supabaseKey)


// connect superbase again







// let loginForm = document.getElementById('loginForm');
// let signupForm = document.getElementById('signupForm');
// let toSignIn = document.getElementById('toSignIn');
// let toLogin = document.getElementById('toLogin');

// // Switch to Sign Up
// toSignIn.addEventListener('click', () => {
//   loginForm.classList.add('hidden');
//   signupForm.classList.remove('hidden');
// });

// // Switch to Login
// toLogin.addEventListener('click', () => {
//   signupForm.classList.add('hidden');
//   loginForm.classList.remove('hidden');
// });

// // Example submission
// loginForm.addEventListener('submit', (e) => {
//   e.preventDefault();
//   alert('Login successful! Welcome back to GlobeEngage 🌍');
// });

// signupForm.addEventListener('submit', (e) => {
//   e.preventDefault();
//   alert('Account created! Welcome to GlobeEngage 🚀');
// });
