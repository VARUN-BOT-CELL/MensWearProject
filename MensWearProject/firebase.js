import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCbWTlojVHaM5BQBrR0J0jEZQbfuUDfHHU",
  authDomain: "menswear-c9633.firebaseapp.com",
  projectId: "menswear-c9633",
  storageBucket: "menswear-c9633.firebasestorage.app",
  messagingSenderId: "795891110353",
  appId: "1:795891110353:web:c132bd74d0ed59562810f0"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);