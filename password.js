import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAuth, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBJ3CNK3ya5xUftrVh_1_Jaxz9PhnVs6U8",
  authDomain: "abcd-8058f.firebaseapp.com",
  databaseURL: "https://abcd-8058f-default-rtdb.firebaseio.com", // Important for Realtime DB
  projectId: "abcd-8058f",
  storageBucket: "abcd-8058f.firebasestorage.app",
  messagingSenderId: "778990594892",
  appId: "1:778990594892:web:d0cd767d5e0bcf328d7de9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("resetBtn").addEventListener("click", async () => {
  let email = document.getElementById("email").value.trim();

  if (!email) {
    alert("Enter your email");
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    alert("Password reset email sent! Check your inbox.");
  } catch (error) {
    console.error(error);
    alert("Error: " + error.message);
  }
});
