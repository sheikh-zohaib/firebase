import { auth } from "../../firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

onAuthStateChanged(auth, function(user){
  if(user){ document.getElementById("userEmail").innerText = "Logged in as: " + user.email; }
  else{ window.location.replace("index.html"); }
});

let logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", function(){
  signOut(auth).then(function(){ window.location.replace("../../dashboard.html") });
});
