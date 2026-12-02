import {
  doc,
  getDoc,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase";
import { auth } from "./auth";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function authenticatedRequest(path, body) {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("Please sign in again.");

  const token = await currentUser.getIdToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "The request could not be completed.");
  }
  return data;
}

export const XP_REWARDS = {
  lesson: 10,
  quizCorrectAnswer: 10,
  quizCompletion: 20,
  codingProblem: 50,
  bossBattle: 100,
};

export const ACHIEVEMENTS = [
  {
    id: "first-lesson",
    name: "First Steps",
    icon: "📘",
    description: "Complete your first lesson.",
    check: (p) => (p.completedLessons || []).length >= 1,
  },
  {
    id: "lesson-explorer",
    name: "Lesson Explorer",
    icon: "🧭",
    description: "Complete 10 lessons.",
    check: (p) => (p.completedLessons || []).length >= 10,
  },
  {
    id: "quiz-starter",
    name: "Quiz Starter",
    icon: "🧠",
    description: "Complete your first quiz.",
    check: (p) => (p.completedQuizzes || []).length >= 1,
  },
  {
    id: "quiz-master",
    name: "Quiz Master",
    icon: "🏅",
    description: "Complete 5 different quizzes.",
    check: (p) => (p.completedQuizzes || []).length >= 5,
  },
  {
    id: "problem-solver",
    name: "Problem Solver",
    icon: "💻",
    description: "Solve your first coding problem.",
    check: (p) => (p.completedCodingProblems || []).length >= 1,
  },
  {
    id: "code-warrior",
    name: "Code Warrior",
    icon: "⚔️",
    description: "Solve all 3 coding problems.",
    check: (p) => (p.completedCodingProblems || []).length >= 3,
  },
  {
    id: "boss-slayer",
    name: "Boss Slayer",
    icon: "🐉",
    description: "Win your first boss battle.",
    check: (p) => (p.completedBossBattles || []).length >= 1,
  },
  {
    id: "xp-100",
    name: "Century Club",
    icon: "💯",
    description: "Earn 100 total XP.",
    check: (p) => (p.xp || 0) >= 100,
  },
  {
    id: "xp-500",
    name: "XP Collector",
    icon: "💎",
    description: "Earn 500 total XP.",
    check: (p) => (p.xp || 0) >= 500,
  },
  {
    id: "streak-3",
    name: "On a Roll",
    icon: "🔥",
    description: "Reach a 3-day learning streak.",
    check: (p) => (p.bestStreak || p.streak || 0) >= 3,
  },
  {
    id: "streak-7",
    name: "Consistency Champion",
    icon: "🌟",
    description: "Reach a 7-day learning streak.",
    check: (p) => (p.bestStreak || p.streak || 0) >= 7,
  },
];

// Profile creation and all XP-changing operations now go through the trusted backend.
export const createUserProfile = async (user, username) => {
  const token = await user.getIdToken();
  const response = await fetch(`${API_BASE_URL}/api/profile/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ username }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Could not create your profile.");
  return data;
};

export const getUserProfile = async (uid) => {
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? snapshot.data() : null;
};

export const getCompletedLessons = async (uid) => {
  const profile = await getUserProfile(uid);
  return profile?.completedLessons || [];
};

export const completeLesson = async (_uid, lessonId) => {
  return authenticatedRequest("/api/rewards/lesson", { lessonId });
};

export const checkQuizAnswer = async (language, difficulty, questionIndex, answer) => {
  return authenticatedRequest("/api/quizzes/check-answer", {
    language,
    difficulty,
    questionIndex,
    answer,
  });
};

export const awardQuizXP = async (_uid, language, difficulty, answers) => {
  return authenticatedRequest("/api/rewards/quiz", {
    language,
    difficulty,
    answers,
  });
};

export const checkBossAnswer = async (questionIndex, answer) => {
  return authenticatedRequest("/api/boss/check-answer", {
    questionIndex,
    answer,
  });
};

export const awardBossBattleXP = async (_uid, _bossId, answers) => {
  return authenticatedRequest("/api/rewards/boss", { answers });
};

// Coding XP is intentionally not awarded from browser-side test results.
// A server-side isolated code judge is required before this reward can be enabled.
export const awardCodingProblemXP = async () => {
  throw new Error("Coding XP is paused until secure server-side code judging is implemented.");
};


export const getLeaderboard = async (maxEntries = 100) => {
  const leaderboardQuery = query(
    collection(db, "leaderboard"),
    orderBy("xp", "desc"),
    limit(maxEntries)
  );
  const snapshot = await getDocs(leaderboardQuery);
  return snapshot.docs.map((entry) => ({
    id: entry.id,
    ...entry.data(),
  }));
};
