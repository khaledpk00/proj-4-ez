
let username = document.querySelector("#name");
let password = document.querySelector("#password");
let email = document.querySelector("#email");
let Register_but = document.querySelector("#register-btn");

Register_but.addEventListener("click", function(e) {
  e.preventDefault();
  if (username.value === "" || password.value === "" || email.value === "") {
    alert("Please write your info");
  } else {
    localStorage.setItem("name", username.value);
    localStorage.setItem("password", password.value);
    localStorage.setItem("email", email.value);
    setTimeout(() => {
      window.location = "loging.html";
    });
  }
});
