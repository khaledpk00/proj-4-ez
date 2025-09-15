
    let email = document.querySelector("#email");
let password = document.querySelector("#password");
let login_but = document.querySelector("#login-btn");

// القيم اللي متخزنة من صفحة التسجيل
let getemail = localStorage.getItem("email");
let getpassword = localStorage.getItem("password");

login_but.addEventListener("click", function (e) {
  e.preventDefault();

  if (email.value === "" || password.value === "") {
    alert("Please fill in your info...");
  } else {
    if (
      getemail && getemail.trim() === email.value.trim() &&
      getpassword && getpassword.trim() === password.value.trim()
    ) {
      // تحويل لصفحة تانية بعد تسجيل الدخول
      window.location.href = "index.html";
    } else {
      alert("Email or password is wrong");
    }
  }
});