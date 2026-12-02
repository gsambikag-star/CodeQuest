
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { GoogleGenAI } from "@google/genai";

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

app.use(helmet());
app.use(express.json({ limit: "30kb" }));

const allowedOrigins = (
  process.env.CLIENT_ORIGIN || "http://localhost:5173"
).split(",").map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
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

app.get("/", (req, res) => {
  res.json({ message: "CodeQuest AI Mentor Backend is running!" });
});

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
      chat: "Answer the user's programming question clearly with beginner-friendly examples.",

      debug: "Act as a debugging assistant. Identify the likely error, explain why it happens, and provide a corrected version when possible.",

      hint: "Act as a programming tutor. Give one useful hint at a time. Do not reveal the complete solution unless the user explicitly asks.",

      explain: "Explain the submitted code step by step in simple language. Describe important variables, functions, and logic.",

      improve: "Review the submitted code. Suggest improvements for readability, efficiency, and good programming practices. Explain each suggestion.",
    };

    const prompt = `
You are CodeQuest AI Mentor, a friendly programming tutor
for beginner students.

Selected language: ${selectedLanguage}

Task:
${prompts[mode]}

User's question:
${message.trim()}

Submitted code:
${code?.trim() || "No code provided"}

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

    const answer = response.text;

    if (!answer) {
      return res.status(502).json({
        error: "The AI did not return a response. Please try again.",
      });
    }

    return res.json({ answer });
  } catch (error) {
    console.error("Gemini API error:", error.message);

    return res.status(500).json({
      error: "Something went wrong while contacting the AI Mentor. Please try again.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`CodeQuest backend running at http://localhost:${PORT}`);
});
