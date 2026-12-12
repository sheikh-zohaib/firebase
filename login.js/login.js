import { auth } from "../../firebase.js";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
let loginBtn = document.getElementById("loginBtn");

let googleBtn = document.getElementById("googleBtn");

loginBtn.addEventListener("click", function(){
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  signInWithEmailAndPassword(auth, email, password)
  .then(function(){ window.location.replace("../../dashboard.html"); })
  .catch(function(error){ alert(error.message); });
});

googleBtn.addEventListener("click", function(){
  let provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
  .then(function(){ window.location.replace("../../dashboard.html"); })
  .catch(function(error){ alert(error.message); });
});
