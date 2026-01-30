import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC6D7GtY562xanlzK4IxA27t3VZr_VFzyo",
  authDomain: "hackathon-db98b.firebaseapp.com",
  projectId: "hackathon-db98b",
  storageBucket: "hackathon-db98b.firebasestorage.app",
  messagingSenderId: "170539291659",
  appId: "1:170539291659:web:ccff27d99503274661a30e",
  measurementId: "G-Z24TJPNPSF"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);