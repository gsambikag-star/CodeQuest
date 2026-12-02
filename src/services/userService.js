import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  runTransaction,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase";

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

const getLocalDateKey = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const daysBetween = (firstDate, secondDate) => {
  const first = new Date(`${firstDate}T00:00:00`);
  const second = new Date(`${secondDate}T00:00:00`);
  return Math.round((second - first) / 86400000);
};

const calculateLevel = (xp) => Math.floor(xp / 100) + 1;

const applyActivity = (profile, today) => {
  let streak = Number(profile.streak || 0);
  let streakFreezes = Number(profile.streakFreezes ?? 1);
  const lastActiveDate = profile.lastActiveDate || "";

  if (!lastActiveDate) {
    streak = 1;
  } else {
    const gap = daysBetween(lastActiveDate, today);

    if (gap === 0) {
      // Multiple activities on the same day do not increase the streak.
    } else if (gap === 1) {
      streak += 1;
    } else if (gap === 2 && streakFreezes > 0) {
      // Automatically use one available freeze to protect one missed day.
      streakFreezes -= 1;
      streak += 1;
    } else if (gap > 1) {
      streak = 1;
    }
  }

  return {
    streak,
    bestStreak: Math.max(Number(profile.bestStreak || 0), streak),
    streakFreezes,
    lastActiveDate: today,
    lastActivityAt: serverTimestamp(),
  };
};

const getUnlockedBadges = (profile) => {
  const existing = profile.unlockedBadges || [];
  return ACHIEVEMENTS
    .filter((badge) => badge.check(profile))
    .map((badge) => badge.id)
    .filter((id) => !existing.includes(id));
};

const updateProfileForActivity = (transaction, userRef, userData, changes) => {
  const nextProfile = { ...userData, ...changes };
  const newBadges = getUnlockedBadges(nextProfile);
  const unlockedBadges = [
    ...(userData.unlockedBadges || []),
    ...newBadges,
  ];

  transaction.update(userRef, {
    ...changes,
    unlockedBadges,
    updatedAt: serverTimestamp(),
  });

  const leaderboardRef = doc(db, "leaderboard", userData.uid);
  transaction.set(leaderboardRef, {
    uid: userData.uid,
    username: nextProfile.username || "Learner",
    xp: Number(nextProfile.xp || 0),
    level: Number(nextProfile.level || 1),
    updatedAt: serverTimestamp(),
  });

  return { newBadges, unlockedBadges };
};

// Create a new user profile. Existing profiles are not overwritten.
export const createUserProfile = async (user, username) => {
  const userRef = doc(db, "users", user.uid);
  const leaderboardRef = doc(db, "leaderboard", user.uid);

  await runTransaction(db, async (transaction) => {
    const existing = await transaction.get(userRef);

    if (!existing.exists()) {
      transaction.set(userRef, {
        uid: user.uid,
        username,
        email: user.email,
        xp: 0,
        level: 1,
        completedLessons: [],
        completedQuizzes: [],
        completedCodingProblems: [],
        completedBossBattles: [],
        unlockedBadges: [],
        streak: 0,
        bestStreak: 0,
        lastActiveDate: "",
        streakFreezes: 1,
        createdAt: serverTimestamp(),
      });

      transaction.set(leaderboardRef, {
        uid: user.uid,
        username,
        xp: 0,
        level: 1,
        updatedAt: serverTimestamp(),
      });
    }
  });
};

// Sync an existing account's current score (useful for accounts created before Phase 6).
export const syncLeaderboardEntry = async (uid) => {
  const userRef = doc(db, "users", uid);
  const leaderboardRef = doc(db, "leaderboard", uid);

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);
    if (!snapshot.exists()) throw new Error("User profile not found.");

    const profile = snapshot.data();
    transaction.set(leaderboardRef, {
      uid,
      username: profile.username || "Learner",
      xp: Number(profile.xp || 0),
      level: Number(profile.level || 1),
      updatedAt: serverTimestamp(),
    });
  });
};

// Return the highest-XP learners. Ties are ordered by username for stable display.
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

export const getUserProfile = async (uid) => {
  const userRef = doc(db, "users", uid);
  const document = await getDoc(userRef);
  return document.exists() ? document.data() : null;
};

export const getCompletedLessons = async (uid) => {
  const profile = await getUserProfile(uid);
  return profile?.completedLessons || [];
};

// Awards lesson XP only once for each lesson ID.
export const completeLesson = async (uid, lessonId) => {
  const userRef = doc(db, "users", uid);

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);
    if (!snapshot.exists()) throw new Error("User profile not found.");

    const data = snapshot.data();
    const completedLessons = data.completedLessons || [];

    if (completedLessons.includes(lessonId)) {
      return {
        awarded: false,
        earnedXP: 0,
        totalXP: data.xp || 0,
        level: data.level || 1,
        message: "Lesson already completed.",
        newBadges: [],
      };
    }

    const earnedXP = XP_REWARDS.lesson;
    const xp = (data.xp || 0) + earnedXP;
    const changes = {
      completedLessons: [...completedLessons, lessonId],
      xp,
      level: calculateLevel(xp),
      ...applyActivity(data, getLocalDateKey()),
    };
    const { newBadges } = updateProfileForActivity(
      transaction,
      userRef,
      data,
      changes
    );

    return {
      awarded: true,
      earnedXP,
      totalXP: xp,
      level: calculateLevel(xp),
      newBadges,
    };
  });
};

// Quiz reward: 10 XP per correct answer + 20 XP completion bonus.
// Each language/difficulty quiz can award XP only once.
export const awardQuizXP = async (uid, quizId, correctAnswers) => {
  const userRef = doc(db, "users", uid);

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);
    if (!snapshot.exists()) throw new Error("User profile not found.");

    const data = snapshot.data();
    const completedQuizzes = data.completedQuizzes || [];

    if (completedQuizzes.includes(quizId)) {
      return {
        awarded: false,
        earnedXP: 0,
        totalXP: data.xp || 0,
        level: data.level || 1,
        newBadges: [],
      };
    }

    const earnedXP =
      Math.max(0, Number(correctAnswers) || 0) *
        XP_REWARDS.quizCorrectAnswer +
      XP_REWARDS.quizCompletion;
    const xp = (data.xp || 0) + earnedXP;
    const changes = {
      completedQuizzes: [...completedQuizzes, quizId],
      xp,
      level: calculateLevel(xp),
      ...applyActivity(data, getLocalDateKey()),
    };
    const { newBadges } = updateProfileForActivity(
      transaction,
      userRef,
      data,
      changes
    );

    return {
      awarded: true,
      earnedXP,
      totalXP: xp,
      level: calculateLevel(xp),
      newBadges,
    };
  });
};

// Coding problem reward is granted only once per problem, regardless of language.
export const awardCodingProblemXP = async (uid, problemId) => {
  const userRef = doc(db, "users", uid);

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);
    if (!snapshot.exists()) throw new Error("User profile not found.");

    const data = snapshot.data();
    const completed = data.completedCodingProblems || [];

    if (completed.includes(String(problemId))) {
      return {
        awarded: false,
        earnedXP: 0,
        totalXP: data.xp || 0,
        level: data.level || 1,
        newBadges: [],
      };
    }

    const earnedXP = XP_REWARDS.codingProblem;
    const xp = (data.xp || 0) + earnedXP;
    const changes = {
      completedCodingProblems: [...completed, String(problemId)],
      xp,
      level: calculateLevel(xp),
      ...applyActivity(data, getLocalDateKey()),
    };
    const { newBadges } = updateProfileForActivity(
      transaction,
      userRef,
      data,
      changes
    );

    return {
      awarded: true,
      earnedXP,
      totalXP: xp,
      level: calculateLevel(xp),
      newBadges,
    };
  });
};

// Boss battle reward is granted only once per boss ID.
export const awardBossBattleXP = async (uid, bossId) => {
  const userRef = doc(db, "users", uid);

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);
    if (!snapshot.exists()) throw new Error("User profile not found.");

    const data = snapshot.data();
    const completed = data.completedBossBattles || [];

    if (completed.includes(bossId)) {
      return {
        awarded: false,
        earnedXP: 0,
        totalXP: data.xp || 0,
        level: data.level || 1,
        newBadges: [],
      };
    }

    const earnedXP = XP_REWARDS.bossBattle;
    const xp = (data.xp || 0) + earnedXP;
    const changes = {
      completedBossBattles: [...completed, bossId],
      xp,
      level: calculateLevel(xp),
      ...applyActivity(data, getLocalDateKey()),
    };
    const { newBadges } = updateProfileForActivity(
      transaction,
      userRef,
      data,
      changes
    );

    return {
      awarded: true,
      earnedXP,
      totalXP: xp,
      level: calculateLevel(xp),
      newBadges,
    };
  });
};
