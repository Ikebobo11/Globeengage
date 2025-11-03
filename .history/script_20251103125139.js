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


// log in super base
// LOGIN FUNCTION
// document.querySelector("#loginForm").addEventListener("submit", async (e) => {
//   e.preventDefault();

//   const email = document.querySelector("#loginEmail").value;
//   const password = document.querySelector("#loginPassword").value;

//   const { data, error } = await supabase.auth.signInWithPassword({
//     email,
//     password,
//   });

//   if (error) {
//     alert("Login Error: " + error.message);
//   } else {
//     alert("Login successful!");
//     window.location.href = "home.html"; // redirect
//   }
// });

document.querySelector("#loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  let email = document.querySelector("#loginEmail").value;
  let password = document.querySelector("#loginPassword").value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    // 🚫 Show a friendly message when the password or email is wrong
    if (error.message.includes("Invalid login credentials")) {
      alert("Wrong email or password. Please try again.");
    } else {
      alert("Login failed: " + error.message);
    }
  } else {
    alert("✅ Login successful!");
    console.log(data);
    // 🌈 Move the user to the dashboard
    window.location.href = "home.html"; // change this to your page
  }
});

// forgoteen password
// 🧩 Handle "Forgot Password"
document.querySelector("#forgotPassword").addEventListener("click", async (event) => {
  event.preventDefault();

  let email = prompt("Enter your email address to reset your password:");

  if (!email) {
    alert("Please enter your email address.");
    return;
  }

  // 💫 Ask Supabase to send a reset link to that email
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: "https://yourwebsite.com/reset.html", // 👈🏽 change this to your own reset page
  });

  if (error) {
    alert("❌ Error: " + error.message);
  } else {
    alert("✅ A password reset link has been sent to your email. Check your inbox!");
  }
});
