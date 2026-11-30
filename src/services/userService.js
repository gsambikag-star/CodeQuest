
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase";

// Create a new user profile
export const createUserProfile = async (user, username) => {
  const userRef = doc(db, "users", user.uid);

  await setDoc(userRef, {
    uid: user.uid,
    username: username,
    email: user.email,
    xp: 0,
    level: 1,
    createdAt: serverTimestamp()
  });
};

// Get user profile from Firestore
export const getUserProfile = async (uid) => {
  const userRef = doc(db, "users", uid);

  const document = await getDoc(userRef);

  if (document.exists()) {
    return document.data();
  }

  return null;
};