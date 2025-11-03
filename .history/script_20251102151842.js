// // superbase connect

//   import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

//   const supabaseUrl = 'https://xnjmeqlcodgmpfcgvoid.supabase.co'
//   const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhuam1lcWxjb2RnbXBmY2d2b2lkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMDU4NDUsImV4cCI6MjA3NzU4MTg0NX0.1eKG92oBY-HTR-2d-BSawbczLhXHKxnOOGXVA_nmCYs'
//   const supabase = createClient(supabaseUrl, supabaseKey)


// connect superbase again

  import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm"

  // 💡 Put your own Supabase info here
  const supabaseUrl = "https://xnjmeqlcodgmpfcgvoid.supabase.co"
  const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhuam1lcWxjb2RnbXBmY2d2b2lkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMDU4NDUsImV4cCI6MjA3NzU4MTg0NX0.1eKG92oBY-HTR-2d-BSawbczLhXHKxnOOGXVA_nmCYs"
  const supabase = createClient(supabaseUrl, supabaseKey)

  // 🧩 Handle sign-up form submission
  document.querySelector("#signupForm").addEventListener("submit", async (event) => {
    event.preventDefault() // stop page from refreshing

    // get what the user typed
    let fullName = document.querySelector("#fullname").value
    let email = document.querySelector("#email").value
    let password = document.querySelector("#password").value

    // create the account in Supabase
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: { full_name: fullName } // store their name too
      }
    })

    if (error) {
      alert("❌ Error: " + error.message)
    } else {
      alert("✅ Account created! Check your email to confirm.")
      console.log(data)
    }
     window.location.href = "home.html"; 
  });

// change form
let formshow = document.querySelector(".form")
let formhide = document.querySelector(".hidden")
let boxhide = document.getElementById("toSignIn")
let boxshow = document.getElementById("toLogin")

function showjoin(){
    formhide.style.display ="block"
    formshow.style.display = "none"
}
boxhide.addEventListener("click",showjoin)

function showlog(){
    formhide.style.display ="none"
    formshow.style.display = "block"
}
boxshow.addEventListener("click",showlog)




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



// log in super base
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = "https://xnjmeqlcodgmpfcgvoid.supabase.co";
const supabaseKey = "YOUR_ANON_PUBLIC_KEY";
const supabase = createClient(supabaseUrl, supabaseKey);

// SIGNUP FUNCTION
document.querySelector("#signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const fullName = document.querySelector("#fullname").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });

  if (error) {
    alert("Error: " + error.message);
  } else {
    alert("Account created! Check your email to confirm.");
    window.location.href = "dashboard.html"; // redirect
  }
});

// LOGIN FUNCTION
document.querySelector("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.querySelector("#loginEmail").value;
  const password = document.querySelector("#loginPassword").value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    alert("Login Error: " + error.message);
  } else {
    alert("Login successful!");
    window.location.href = "dashboard.html"; // redirect
  }
});
