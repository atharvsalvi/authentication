import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
  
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

document.querySelector(".signup").addEventListener("click", () => {

    const email = document.querySelector(".sign-in-email").value;
    const password = document.querySelector(".sign-in-password").value;

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            location.href = "login.html";
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            
        });
})

