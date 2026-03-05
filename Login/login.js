document
  .getElementById("Login")
  .addEventListener("submit", function datacompare(e) {
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let userstore = JSON.parse(localStorage.getItem("userData"));
    console.log(userstore);
    console.log(email);
    console.log(password);
    if (userstore.email === email && userstore.password === password) {
      alert("Login successful..");
      window.location.href = "../Home/home.html";
    } else {
      alert("Enter valid credientials");
    }
  });
