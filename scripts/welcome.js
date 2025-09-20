import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

const firebaseConfig = {
apiKey: "AIzaSyCZwjanROYB9bu1E3G1Suo5zOWx7xP5EJY",
authDomain: "test-7b931.firebaseapp.com",
projectId: "test-7b931",
storageBucket: "test-7b931.firebasestorage.app",
messagingSenderId: "714053241537",
appId: "1:714053241537:web:22a62023370204d4c9a240"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth();
// const user = auth.currentUser;

onAuthStateChanged(auth, (user) => {
  if (user) {
    document.querySelector(".display").innerText = user.email;
  } else {
    console.log("No user signed in.");
    location.href = "login.html"; // redirect if not signed in
  }
});

document.querySelector(".signout").addEventListener("click", ()=>{
    signOut(auth).then(() => {
        location.href = "login.html";
    }).catch((error) => {
        console.log(error);
    });
})
