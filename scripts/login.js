import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signInWithRedirect } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
  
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
const provider = new GoogleAuthProvider();

onAuthStateChanged(auth, (user) => {
    if(user) {
        location.href = "welcome.html";
    }
});

document.querySelector(".login-button").addEventListener("click", () => {
    const email = document.querySelector(".log-in-email").value;
    const password = document.querySelector(".log-in-password").value;

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => { 
            const user = userCredential.user;
            location.href = "welcome.html";
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
        });
})

document.querySelector(".google-sign-in").addEventListener("click", () => {
    signInWithPopup(auth, provider)
        .then((result) => {
            // This gives you a Google Access Token. You can use it to access the Google API.
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;
            // The signed-in user info.
            const user = result.user;
            // IdP data available using getAdditionalUserInfo(result)
            // ...
        }).catch((error) => {
            // Handle Errors here.
            const errorCode = error.code;
            const errorMessage = error.message;
            // The email of the user's account used.
            const email = error.customData.email;
            // The AuthCredential type that was used.
            const credential = GoogleAuthProvider.credentialFromError(error);
            // ...
        });
})

document.querySelector(".create-account-link").addEventListener("click", ()=>{
    document.querySelector(".login-div").style.display = "none";
    document.querySelector(".signup-div").style.display = "block";
})

document.querySelector(".login-into-existing").addEventListener("click", ()=>{
    document.querySelector(".signup-div").style.display = "none";
    document.querySelector(".login-div").style.display = "block";
})