
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  updateDoc,
  arrayUnion,
  runTransaction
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

// Mark a lesson as completed
export const completeLesson = async (uid, lessonId) => {
  const userRef = doc(db, "users", uid);

  await updateDoc(userRef, {
    completedLessons: arrayUnion(lessonId)
  });
};

// Get completed lessons
export const getCompletedLessons = async (uid) => {
  const userRef = doc(db, "users", uid);
  const document = await getDoc(userRef);

  if (document.exists()) {
    return document.data().completedLessons || [];
  }

  return [];
};

// Award XP after completing a quiz
export const awardQuizXP = async (uid, quizId, correctAnswers) => {
  const userRef = doc(db, "users", uid);

  return await runTransaction(db, async (transaction) => {
    const userDocument = await transaction.get(userRef);

    if (!userDocument.exists()) {
      throw new Error("User profile not found.");
    }

    const userData = userDocument.data();

    const completedQuizzes = userData.completedQuizzes || [];

    // Prevent duplicate XP rewards
    if (completedQuizzes.includes(quizId)) {
      return {
        awarded: false,
        message: "XP already awarded for this quiz."
      };
    }

    // 10 XP per correct answer + 20 completion bonus
    const earnedXP = correctAnswers * 10 + 20;

    const currentXP = userData.xp || 0;
    const newXP = currentXP + earnedXP;

    // Every 100 XP increases the level
    const newLevel = Math.floor(newXP / 100) + 1;

    transaction.update(userRef, {
      xp: newXP,
      level: newLevel,
      completedQuizzes: arrayUnion(quizId)
    });

    return {
      awarded: true,
      earnedXP,
      totalXP: newXP,
      level: newLevel
    };
  });
};
