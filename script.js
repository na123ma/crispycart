 const loginDialog = document.getElementById("loginDialog");
 const registerDialog = document.getElementById("registerDialog");
 const openLogin = document.getElementById("openLogin");
 const closeLogin = document.getElementById("closeLogin");
 const openRegister = document.getElementById("openRegister");
 const backToLogin = document.getElementById("backToLogin");

 function f1() {
     var x = document.getElementById('showpassword');
     if (x.type == "password") {
         x.type = "text";
     } else {
         x.type = "password";
     }
 }

 function f2() {
     var x = document.getElementById('showcreatepassword');
     if (x.type == "password") {
         x.type = "text";
     } else {
         x.type = "password";
     }

 }

 function f3() {
     var x = document.getElementById('showcreateregisterpassword');
     if (x.type == "password") {
         x.type = "text";
     } else {
         x.type = "password";
     }

 }
 openLogin.addEventListener("click", () => {
     loginDialog.showModal();
 });
 closeLogin.addEventListener("click", () => {
     loginDialog.close();
 });
 openRegister.addEventListener("click", () => {
     loginDialog.close();
     registerDialog.showModal();
 });
 backToLogin.addEventListener("click", () => {
     registerDialog.close();
     loginDialog.showModal();
 });

 /*Registration form Validations*/
 function registervalidation() {
     let username = document.getElementById("username").value.trim();
     let password = document.getElementById("showcreateregisterpassword").value.trim();
     let c_password = document.getElementById("showpassword").value.trim();
     let isValid = true;

     let password_match = /(?=.*[0-9])(?=.*[!@#$%^&*])(?=.*[A-Z])[a-zA-Z0-9!@#$%^&*]{10,30}$/;
     if (username === "") {
         document.getElementById("userError").innerHTML = "Username is required";
         isValid = false;
     }
     if (password === "") {
         document.getElementById("passError").innerHTML = "Password is required";
         isValid = false;
     } else if (password.length < 6) {
         document.getElementById("passError").innerHTML = "Password must be at least 6 characters";
         isValid = false;
     } else if (!password.match(password_match)) {
         document.getElementById("passError").innerHTML = "Password contains Charecters,symbols and Numbers";
         isValid = false;
     }
     if (c_password === "") {
         document.getElementById("c_passError").innerHTML = "Password is required";
         isValid = false;
     } else if (c_password != password) {
         document.getElementById("c_passError").innerHTML = "Password Not Match";
         isValid = false;
     }
     if (isValid) {
         alert("Registerd successfully!")
     }
     return false;
 }

 /*login form Validations*/
 function loginValidation() {
     let username = document.getElementById("username").value.trim();
     let login_username = document.getElementById("login_user").value.trim();
     let login_password = document.getElementById("showcreatepassword").value.trim();
     let password = document.getElementById("showcreateregisterpassword").value.trim();
     isValid = true;
     localStorage.setItem('username', username);
     localStorage.setItem('password', password);
     if (login_username === '') {
         document.getElementById("login_userError").innerHTML = "UserName Required";
         isValid = false;
     }
     const storedUser = localStorage.getItem('username');
     const storedPass = localStorage.getItem('password');
     if (username === storedUser && password === storedPass) {
         window.location.href = 'items.html';
         isValid = false;
     } else {
         document.getElementById("login_userError").innerHTML = "User Not Registerd";
         isValid = false;
     }
     if (login_password === "") {
         document.getElementById("login_passError").innerHTML = "Password Required";
         isValid = false;
     }

     return false;
 }

 function ordernow_btn() {
     confirm("User Not  Loggin??");
     alert("loggin First!!");
 }

 //  const loginbutton = document.getElementById("Login_button");

 //  loginbutton.addEventListener('click', () => {
 //      const orderpage = "items.html";
 //      window.open(orderpage, '_blank');
 //  });