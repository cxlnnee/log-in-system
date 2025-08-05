// Switch to the sign-up form
document.getElementById("showSignUpForm").addEventListener("click", function() {
  document.getElementById("loginSection").style.display = "none";
  document.getElementById("signUpSection").style.display = "block";
});

// Switch to the sign-in form
document.getElementById("showLoginForm").addEventListener("click", function() {
  document.getElementById("signUpSection").style.display = "none";
  document.getElementById("loginSection").style.display = "block";
});

// Sign Up functionality
document.getElementById("signUpForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("signUpUsername").value;
  const password = document.getElementById("signUpPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  alert("Sign-up successful!");
  
  document.getElementById("signUpSection").style.display = "none";
  document.getElementById("loginSection").style.display = "block";
});

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const storedUsername = localStorage.getItem("username");
  const storedPassword = localStorage.getItem("password");

  if (username === storedUsername && password === storedPassword) {

    document.getElementById("loginSection").style.display = "none";
    document.getElementById("welcomeSection").style.display = "block";
    document.getElementById("welcomeUsername").textContent = username;
  } else {
    alert("Invalid username or password!");
  }
});
