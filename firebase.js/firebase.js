import { auth } from "../../firebase.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyC1OO3mq1Ev0ns0oS-rQ0XPUqDQDzU1Lk4",
  authDomain: "data-base-5db50.firebaseapp.com",
  projectId: "data-base-5db50",
  storageBucket: "data-base-5db50.firebasestorage.app",
  messagingSenderId: "943643704670",
  appId: "1:943643704670:web:8091edbffaf38ef6be23cf",
  measurementId: "G-VQWRE2ZDKY"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
