
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB8Rh_ffSbsW4WgZjtkjrgm4TLt7rEwrWo",
  authDomain: "codequest-62365.firebaseapp.com",
  projectId: "codequest-62365",
  storageBucket: "codequest-62365.firebasestorage.app",
  messagingSenderId: "919363986754",
  appId: "1:919363986754:web:b29994235ff5ed4a7c54db"
};



const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export default app;
