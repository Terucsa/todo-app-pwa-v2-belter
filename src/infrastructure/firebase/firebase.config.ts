import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAyZajuRp2Se-BhPDYZ-T_Z4gROROd3grM",
    authDomain: "practica-2y3.firebaseapp.com",
    projectId: "practica-2y3",
    storageBucket: "practica-2y3.firebasestorage.app",
    messagingSenderId: "519419228603",
    appId: "1:519419228603:web:3cbaaa2f6963e00218549e",
    measurementId: "G-B81B3C2J1G"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
