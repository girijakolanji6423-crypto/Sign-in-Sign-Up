const signupForm=document.getElementById("signupForm");
const loginForm=document.getElementById("loginForm");

const signupBox=document.getElementById("signupBox");
const loginBox=document.getElementById("loginBox");

document.getElementById("showLogin").onclick=function(){
signupBox.classList.add("hidden");
loginBox.classList.remove("hidden");
}

document.getElementById("showSignup").onclick=function(){
loginBox.classList.add("hidden");
signupBox.classList.remove("hidden");
}

signupForm.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let phone=document.getElementById("phone").value.trim();
let city=document.getElementById("city").value.trim();
let password=document.getElementById("password").value;
let confirm=document.getElementById("confirmPassword").value;

let valid=true;

document.querySelectorAll("small").forEach(function(item){
item.innerHTML="";
});

if(name==""){
document.getElementById("nameError").innerHTML="Enter Full Name";
valid=false;
}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
document.getElementById("emailError").innerHTML="Invalid Email";
valid=false;
}

let phonePattern=/^[0-9]{10}$/;

if(!phone.match(phonePattern)){
document.getElementById("phoneError").innerHTML="Enter 10 Digit Phone";
valid=false;
}

let cityPattern=/^[A-Za-z ]+$/;

if(!city.match(cityPattern)){
document.getElementById("cityError").innerHTML="Only Alphabets Allowed";
valid=false;
}

let passPattern=/^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

if(!password.match(passPattern)){
document.getElementById("passwordError").innerHTML="Minimum 8 Characters with Letters & Numbers";
valid=false;
}

if(password!=confirm){
document.getElementById("confirmError").innerHTML="Passwords Do Not Match";
valid=false;
}

if(valid){

localStorage.setItem("email",email);
localStorage.setItem("password",password);

alert("Signup Successful");

signupBox.classList.add("hidden");
loginBox.classList.remove("hidden");

signupForm.reset();

}

});

loginForm.addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("loginEmail").value.trim();
let password=document.getElementById("loginPassword").value;

document.getElementById("loginEmailError").innerHTML="";
document.getElementById("loginPasswordError").innerHTML="";

let savedEmail=localStorage.getItem("email");
let savedPassword=localStorage.getItem("password");

if(email==savedEmail && password==savedPassword){

alert("Login Successful");

}else{

alert("Invalid Email or Password");

}

});