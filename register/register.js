document
  .getElementById("formContainer")
  .addEventListener("submit", function data(e) {
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile_no = document.getElementById("mobile_no").value;
    let password = document.getElementById("password").value;

    // console.log(name);
    // console.log(email);
    // console.log(mobile_no);
    // console.log(password);
    let errorMail = document.getElementById("errorMail");
    let errorpas = document.getElementById("errorpas");
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordPattern =
      /(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@!$*]).{8,})$/;
    if (!emailPattern.test(email)) {
      errorMail.textContent = "Please fill correct email";
      return;
    }
    if (!passwordPattern.test(password)) {
      passwordPattern.textContent = "Password is not matching";
      return;
    }

    let userData = {
      userName: name,
      email: email,
      password: password,
      mobile_no: mobile_no,
    };
    // console.log(userData);
    localStorage.setItem("userData", JSON.stringify(userData));
    alert("Registration successfully!!");
    window.location.href = "../Login/login.html";
  });
