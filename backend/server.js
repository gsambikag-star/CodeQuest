
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { GoogleGenAI } from "@google/genai";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import lessonData from "../src/data/lessonData.js";
import quizAnswerKeys from "./quizAnswerKeys.js";
import bossAnswerKeys from "./bossAnswerKeys.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Check backend/.env");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
  ? resolve(process.cwd(), process.env.FIREBASE_SERVICE_ACCOUNT_PATH)
  : fileURLToPath(new URL("./serviceAccountKey.json", import.meta.url));

if (!existsSync(serviceAccountPath)) {
  console.error(
    "Firebase Admin credentials are missing. Place serviceAccountKey.json inside backend/ or set FIREBASE_SERVICE_ACCOUNT_PATH."
  );
  process.exit(1);
}

const serviceAccount = JSON.parse(
  readFileSync(serviceAccountPath, "utf8")
);

if (getApps().length === 0) {
  initializeApp({
    credential: cert(serviceAccount),
  });
}

const adminAuth = getAuth();
const db = getFirestore();

app.use(helmet());
app.use(express.json({ limit: "30kb" }));

const allowedOrigins = (
  process.env.CLIENT_ORIGIN ||
  "http://localhost:5173,http://localhost:4173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS."));
    },
  })
);

const mentorLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Too many requests. Please wait a minute and try again.",
  },
});

const rewardLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Too many requests. Please slow down and try again.",
  },
});

// Firebase authentication middleware
const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ")
      ? header.slice(7)
      : "";

    if (!token) {
      return res.status(401).json({
        error: "Please sign in to continue.",
      });
    }

    req.user = await adminAuth.verifyIdToken(token);

    return next();
  } catch {
    return res.status(401).json({
      error: "Your session is invalid or expired. Please sign in again.",
    });
  }
};

// XP and level calculation
const calculateLevel = (xp) =>
  Math.floor(Number(xp || 0) / 100) + 1;

// Get current date in Indian Standard Time
const getTodayKey = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
};

const daysBetween = (firstDate, secondDate) => {
  const [fy, fm, fd] = firstDate.split("-").map(Number);
  const [sy, sm, sd] = secondDate.split("-").map(Number);

  return Math.round(
    (Date.UTC(sy, sm - 1, sd) -
      Date.UTC(fy, fm - 1, fd)) /
      86400000
  );
};

// Update streak when a learner completes an activity
const applyActivity = (profile) => {
  let streak = Number(profile.streak || 0);
  let streakFreezes = Number(profile.streakFreezes ?? 1);

  const lastActiveDate = profile.lastActiveDate || "";
  const today = getTodayKey();

  if (!lastActiveDate) {
    streak = 1;
  } else {
    const gap = daysBetween(lastActiveDate, today);

    if (gap === 1) {
      streak += 1;
    } else if (gap === 2 && streakFreezes > 0) {
      streakFreezes -= 1;
      streak += 1;
    } else if (gap > 1) {
      streak = 1;
    }
  }

  return {
    streak,
    bestStreak: Math.max(
      Number(profile.bestStreak || 0),
      streak
    ),
    streakFreezes,
    lastActiveDate: today,
    lastActivityAt: FieldValue.serverTimestamp(),
  };
};

// Achievement conditions
const achievementChecks = [
  ["first-lesson", (p) => (p.completedLessons || []).length >= 1],
  ["lesson-explorer", (p) => (p.completedLessons || []).length >= 10],
  ["quiz-starter", (p) => (p.completedQuizzes || []).length >= 1],
  ["quiz-master", (p) => (p.completedQuizzes || []).length >= 5],
  ["problem-solver", (p) => (p.completedCodingProblems || []).length >= 1],
  ["code-warrior", (p) => (p.completedCodingProblems || []).length >= 3],
  ["boss-slayer", (p) => (p.completedBossBattles || []).length >= 1],
  ["xp-100", (p) => Number(p.xp || 0) >= 100],
  ["xp-500", (p) => Number(p.xp || 0) >= 500],
  ["streak-3", (p) => Number(p.bestStreak || p.streak || 0) >= 3],
  ["streak-7", (p) => Number(p.bestStreak || p.streak || 0) >= 7],
];

// Central function for awarding XP securely
const updateReward = async ({
  uid,
  completedField,
  activityId,
  earnedXP,
}) => {
  const userRef = db.collection("users").doc(uid);
  const leaderboardRef = db.collection("leaderboard").doc(uid);

  return db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(userRef);

    if (!snapshot.exists) {
      throw new Error(
        "User profile not found. Please contact support."
      );
    }

    const profile = snapshot.data();
    const completed = profile[completedField] || [];

    // Prevent duplicate XP rewards
    if (completed.includes(activityId)) {
      return {
        awarded: false,
        earnedXP: 0,
        totalXP: Number(profile.xp || 0),
        level: Number(profile.level || 1),
        newBadges: [],
      };
    }

    const xp = Number(profile.xp || 0) + earnedXP;

    const changes = {
      [completedField]: [...completed, activityId],
      xp,
      level: calculateLevel(xp),
      ...applyActivity(profile),
    };

    const nextProfile = {
      ...profile,
      ...changes,
    };

    const previousBadges = profile.unlockedBadges || [];

    const newBadges = achievementChecks
      .filter(
        ([id, check]) =>
          check(nextProfile) && !previousBadges.includes(id)
      )
      .map(([id]) => id);

    const unlockedBadges = [
      ...previousBadges,
      ...newBadges,
    ];

    transaction.update(userRef, {
      ...changes,
      unlockedBadges,
      updatedAt: FieldValue.serverTimestamp(),
    });

    transaction.set(leaderboardRef, {
      uid,
      username: profile.username || "Learner",
      xp,
      level: calculateLevel(xp),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return {
      awarded: true,
      earnedXP,
      totalXP: xp,
      level: calculateLevel(xp),
      newBadges,
    };
  });
};

// Backend health check
app.get("/", (req, res) => {
  res.json({
    message: "CodeQuest AI Mentor and Rewards Backend is running!",
  });
});

// Create a user profile
app.post(
  "/api/profile/create",
  requireAuth,
  rewardLimiter,
  async (req, res) => {
    try {
      const username =
        typeof req.body.username === "string"
          ? req.body.username.trim()
          : "";

      if (username.length < 2 || username.length > 24) {
        return res.status(400).json({
          error: "Username must contain 2 to 24 characters.",
        });
      }

      const uid = req.user.uid;

      const userRef = db.collection("users").doc(uid);
      const leaderboardRef = db.collection("leaderboard").doc(uid);

      await db.runTransaction(async (transaction) => {
        const existing = await transaction.get(userRef);

        if (!existing.exists) {
          const profile = {
            uid,
            username,
            email: req.user.email || "",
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
            createdAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
          };

          transaction.set(userRef, profile);

          transaction.set(leaderboardRef, {
            uid,
            username,
            xp: 0,
            level: 1,
            updatedAt: FieldValue.serverTimestamp(),
          });
        } else {
          // Keep the leaderboard entry available for existing profiles.
          const profile = existing.data();

          transaction.set(leaderboardRef, {
            uid,
            username: profile.username || username,
            xp: Number(profile.xp || 0),
            level: Number(profile.level || 1),
            updatedAt: FieldValue.serverTimestamp(),
          });
        }
      });

      return res.json({ success: true });
    } catch (error) {
      console.error("Profile creation failed:", error.message);

      return res.status(500).json({
        error: "Could not create your CodeQuest profile.",
      });
    }
  }
);

// Complete a lesson and award XP
app.post(
  "/api/rewards/lesson",
  requireAuth,
  rewardLimiter,
  async (req, res) => {
    try {
      const lessonId =
        typeof req.body.lessonId === "string"
          ? req.body.lessonId
          : "";

      // Accept both the display name and the lessonData key for C.
      const match = lessonId.match(
        /^(Python|Java|JavaScript|C Programming|C)-(Beginner|Intermediate|Advanced)-(.+)$/
      );

      if (!match) {
        return res.status(400).json({
          error: "This lesson is not recognized by CodeQuest.",
        });
      }

      // The lessonData object stores C lessons under "C".
      const languageKey =
        match[1] === "C Programming" ? "C" : match[1];

      const difficulty = match[2];
      const topic = match[3];

      if (!lessonData[languageKey]?.[topic]) {
        return res.status(400).json({
          error: "This lesson is not recognized by CodeQuest.",
        });
      }

      const result = await updateReward({
        uid: req.user.uid,
        completedField: "completedLessons",
        activityId: lessonId,
        earnedXP: 10,
      });

      return res.json(result);
    } catch (error) {
      console.error("Lesson reward failed:", error.message);

      return res.status(500).json({
        error: error.message || "Could not save lesson progress.",
      });
    }
  }
);

// Check a quiz answer
app.post(
  "/api/quizzes/check-answer",
  requireAuth,
  rewardLimiter,
  (req, res) => {
    const {
      language,
      difficulty,
      questionIndex,
      answer,
    } = req.body;

    const answers = quizAnswerKeys[language]?.[difficulty];
    const index = Number(questionIndex);

    if (
      !answers ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= answers.length ||
      typeof answer !== "string"
    ) {
      return res.status(400).json({
        error: "Invalid quiz answer request.",
      });
    }

    return res.json({
      correct: answer === answers[index],
    });
  }
);

// Submit quiz and award XP
app.post(
  "/api/rewards/quiz",
  requireAuth,
  rewardLimiter,
  async (req, res) => {
    try {
      const { language, difficulty, answers } = req.body;

      const answerKey =
        quizAnswerKeys[language]?.[difficulty];

      if (
        !answerKey ||
        !Array.isArray(answers) ||
        answers.length !== answerKey.length ||
        answers.some((answer) => typeof answer !== "string")
      ) {
        return res.status(400).json({
          error: "Invalid quiz submission.",
        });
      }

      const correctAnswers = answers.reduce(
        (count, answer, index) =>
          count + (answer === answerKey[index] ? 1 : 0),
        0
      );

      const quizId = `${language}-${difficulty}`;

      const result = await updateReward({
        uid: req.user.uid,
        completedField: "completedQuizzes",
        activityId: quizId,
        earnedXP: correctAnswers * 10 + 20,
      });

      return res.json({
        ...result,
        correctAnswers,
      });
    } catch (error) {
      console.error("Quiz reward failed:", error.message);

      return res.status(500).json({
        error: error.message || "Could not save quiz results.",
      });
    }
  }
);

// Check a Boss Battle answer
app.post(
  "/api/boss/check-answer",
  requireAuth,
  rewardLimiter,
  (req, res) => {
    const index = Number(req.body.questionIndex);
    const answer = req.body.answer;

    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= bossAnswerKeys.length ||
      typeof answer !== "string"
    ) {
      return res.status(400).json({
        error: "Invalid Boss Battle answer request.",
      });
    }

    return res.json({
      correct: answer === bossAnswerKeys[index],
    });
  }
);

// Submit Boss Battle and award XP
app.post(
  "/api/rewards/boss",
  requireAuth,
  rewardLimiter,
  async (req, res) => {
    try {
      const answers = req.body.answers;

      if (
        !Array.isArray(answers) ||
        answers.length !== bossAnswerKeys.length ||
        answers.some((answer) => typeof answer !== "string")
      ) {
        return res.status(400).json({
          error: "Invalid Boss Battle submission.",
        });
      }

      const correctAnswers = answers.reduce(
        (count, answer, index) =>
          count + (answer === bossAnswerKeys[index] ? 1 : 0),
        0
      );

      if (correctAnswers < 4) {
        return res.json({
          awarded: false,
          passed: false,
          correctAnswers,
          earnedXP: 0,
        });
      }

      const result = await updateReward({
        uid: req.user.uid,
        completedField: "completedBossBattles",
        activityId: "codequest-boss-1",
        earnedXP: 100,
      });

      return res.json({
        ...result,
        passed: true,
        correctAnswers,
      });
    } catch (error) {
      console.error("Boss reward failed:", error.message);

      return res.status(500).json({
        error:
          error.message || "Could not save Boss Battle result.",
      });
    }
  }
);

// AI Coding Mentor
app.post("/api/mentor", mentorLimiter, async (req, res) => {
  try {
    const { mode, message, code, language } = req.body;

    const allowedModes = [
      "chat",
      "debug",
      "hint",
      "explain",
      "improve",
    ];

    if (!allowedModes.includes(mode)) {
      return res.status(400).json({
        error: "Invalid mentor mode.",
      });
    }

    if (
      typeof message !== "string" ||
      message.trim().length === 0 ||
      message.length > 5000
    ) {
      return res.status(400).json({
        error: "Please enter a message (maximum 5000 characters).",
      });
    }

    if (code !== undefined && typeof code !== "string") {
      return res.status(400).json({
        error: "Code must be text.",
      });
    }

    if (typeof code === "string" && code.length > 12000) {
      return res.status(400).json({
        error: "Code is too long (maximum 12000 characters).",
      });
    }

    const selectedLanguage =
      typeof language === "string" &&
      ["Python", "JavaScript"].includes(language)
        ? language
        : "general programming";

    const prompts = {
      chat:
        "Answer the user's programming question clearly with beginner-friendly examples.",
      debug:
        "Act as a debugging assistant. Identify the likely error, explain why it happens, and provide a corrected version when possible.",
      hint:
        "Act as a programming tutor. Give one useful hint at a time. Do not reveal the complete solution unless the user explicitly asks.",
      explain:
        "Explain the submitted code step by step in simple language. Describe important variables, functions, and logic.",
      improve:
        "Review the submitted code. Suggest improvements for readability, efficiency, and good programming practices. Explain each suggestion.",
    };

    const prompt = `
You are CodeQuest AI Mentor, a friendly programming tutor for beginner students.
Selected language: ${selectedLanguage}
Task: ${prompts[mode]}
User's question: ${message.trim()}
Submitted code: ${code?.trim() || "No code provided"}

Important instructions:
- Use simple, beginner-friendly language.
- Format code using Markdown code blocks.
- Explain technical terms when necessary.
- Never claim that code was executed or tested.
- If the user provides insufficient information, ask for clarification.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        temperature: 0.4,
        maxOutputTokens: 1200,
      },
    });

    if (!response.text) {
      return res.status(502).json({
        error: "The AI did not return a response. Please try again.",
      });
    }

    return res.json({
      answer: response.text,
    });
  } catch (error) {
    console.error("Gemini API error:", error.message);

    return res.status(500).json({
      error:
        "Something went wrong while contacting the AI Mentor. Please try again.",
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `CodeQuest backend running at http://localhost:${PORT}`
  );
});