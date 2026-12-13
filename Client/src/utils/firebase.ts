// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: "auth-471218.firebaseapp.com",
//   projectId: "auth-471218",
//   storageBucket: "auth-471218.firebasestorage.app",
//   messagingSenderId: "652815052459",
//   appId: "1:652815052459:web:094d9bda2a655829e2d1ee"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// const auth = getAuth(app);
// const provider = new GoogleAuthProvider();

// export { auth, provider };


import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: "auth-471218.firebaseapp.com",
    projectId: "auth-471218",
    storageBucket: "auth-471218.firebasestorage.app",
    messagingSenderId: "652815052459",
    appId: "1:652815052459:web:094d9bda2a655829e2d1ee",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();

provider.setCustomParameters({
    prompt: "select_account",
});
