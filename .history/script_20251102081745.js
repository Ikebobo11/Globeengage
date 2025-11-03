// superbase connect

  import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

  const supabaseUrl = 'https://xnjmeqlcodgmpfcgvoid.supabase.co'
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhuam1lcWxjb2RnbXBmY2d2b2lkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMDU4NDUsImV4cCI6MjA3NzU4MTg0NX0.1eKG92oBY-HTR-2d-BSawbczLhXHKxnOOGXVA_nmCYs'
  const supabase = createClient(supabaseUrl, supabaseKey)


// connect superbase again

  import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

//   const supabase = createClient('https://YOUR_PROJECT_URL.supabase.co', 'YOUR_PUBLIC_ANON_KEY')

  document.querySelector('#userForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    let name = document.querySelector('#name').value
    let email = document.querySelector('#email').value

    const { data, error } = await supabase
      .from('test_table')
      .insert([{ name: name, email: email }])

    if (error) {
      alert('❌ Something went wrong: ' + error.message)
    } else {
      alert('✅ Data sent to Supabase!')
      console.log(data)
    }
  });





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
