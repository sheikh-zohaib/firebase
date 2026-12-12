import { auth } from "../firebase.js/firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
let btn = document.getElementById("registerBtn");

btn.addEventListener("click", function(){
  let email = document.getElementById("email").value;

  let password = document.getElementById("password").value;
  createUserWithEmailAndPassword(auth, email, password)

   .then(function(){ alert("Account Ban Gaya"); window.location.replace("../index.html") })
  .catch(function(error){ alert(error.message); });
});
