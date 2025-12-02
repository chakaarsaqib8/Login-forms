// Firebase SDK imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";


const firebaseConfig = {
  apiKey: "AIzaSyA3D0ob5m1scJZ_9sIFORUE22kt0iLNyT4",
  authDomain: "login-form-7a1d0.firebaseapp.com",
  databaseURL: "https://login-form-7a1d0-default-rtdb.firebaseio.com",
  projectId: "login-form-7a1d0",
  storageBucket: "login-form-7a1d0.firebasestorage.app",
  messagingSenderId: "1099250497420",
  appId: "1:1099250497420:web:e3d6c266aa907be3b148a9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Function to save user data
window.saveData = function () {
    console.log("saveData called"); // 👈 add this
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    console.log({ name, email }); // 👈 check values

    if (name === "" || email === "") {
        alert("Please Put valid values 👀");
        return;
    }

    set(ref(db, "Users/" + name), {
        username: name,
        email: email
    })
    .then(() => {
        alert("Data Saved Successfully 🎉");
        console.log("Data saved"); // 👈 check success
    })
    .catch((error) => {
        alert("Error: " + error);
        console.error(error); // 👈 check error
    });
};

