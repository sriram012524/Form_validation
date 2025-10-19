
document.getElementById("formvalidate").addEventListener("submit",function(event){
    event.preventDefault();
    let userName = document.getElementById("username").value.trim()
let useremail = document.getElementById("useremail").value.trim()
let userpass = document.getElementById("password").value.trim()
let con_pass = document.getElementById("Confirmpassword").value.trim()

let uname = document.getElementById("uname")
let uemail = document.getElementById("uemail")
let password_error = document.getElementById("password_error")
let confirmpass = document.getElementById("con_pass_error")

let isValid =true;
// username validation
let unamepattern = /^[A-Za-z]+ [A-Za-z]$/;
if(userName === ""){
    uname.innerText="*Name is Required"
    isValid=false;
}else if (!unamepattern.test(userName)){
    uname.innerText="Enter your Full Name"
}

// email validation
let emailpattern = /^[A-Za-z0-9]+@[a-z]{4,}\.[a-z]{2,}$/;
if(useremail === ""){
  uemail.innerText="*Email is Required"
}else if(!emailpattern.test(useremail)){
    uemail.innerText="Enter a Valid Email Id"
}

// password validation
let passwordpattern = /^[]$/
if(userpass===""){
    password_error.innerText="*Password is Required"
}else if(userpass.length<3 || userpass.length>10){
password_error.innerText="Enter a Valid Password"
}

// confrim password validation
if(con_pass ===""){
    confirmpass.innerText="*Password is Required"
}else if(con_pass!=userpass){
    confirmpass.innerText="Password Not Match"
}

if(isValid){
   alert("Hi "+userName+" Welcome to Our Website")
}
})