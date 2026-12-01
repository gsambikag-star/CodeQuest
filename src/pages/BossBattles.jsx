import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { awardBossBattleXP } from "../services/userService";
import "./BossBattles.css";

const bossQuestions = [
  {
    question: "What is the time complexity of binary search on a sorted array?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(log n)",
    explanation: "Binary search halves the remaining search space each step.",
  },
  {
    question: "Which JavaScript method creates a new array by transforming each item?",
    options: ["filter()", "map()", "push()", "pop()"],
    answer: "map()",
    explanation: "map() applies a callback to each item and returns a new array.",
  },
  {
    question: "Which Python structure stores key-value pairs?",
    options: ["List", "Tuple", "Dictionary", "Set"],
    answer: "Dictionary",
    explanation: "A dictionary stores values using unique keys.",
  },
  {
    question: "What does a function return when no return statement is provided in JavaScript?",
    options: ["null", "0", "undefined", "false"],
    answer: "undefined",
    explanation: "A JavaScript function returns undefined by default.",
  },
  {
    question: "Which data structure follows Last In, First Out (LIFO)?",
    options: ["Queue", "Stack", "Tree", "Graph"],
    answer: "Stack",
    explanation: "A stack removes the most recently added item first.",
  },
];

function BossBattles() {
  const { user } = useAuth();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [finished, setFinished] = useState(false);
  const [rewardMessage, setRewardMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const currentQuestion = bossQuestions[questionIndex];
  const passed = score >= 4;

  const chooseAnswer = (option) => {
    if (showFeedback) return;
    setSelectedAnswer(option);
    setShowFeedback(true);
    if (option === currentQuestion.answer) {
      setScore((previous) => previous + 1);
    }
  };

  const nextQuestion = async () => {
    if (questionIndex < bossQuestions.length - 1) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
      return;
    }

    setFinished(true);
    if (score >= 4 && user?.uid) {
      setSaving(true);
      try {
        const result = await awardBossBattleXP(user.uid, "codequest-boss-1");
        setRewardMessage(
          result.awarded
            ? `🐉 Boss defeated! You earned ${result.earnedXP} XP. Total XP: ${result.totalXP}.`
            : "You have already claimed the reward for this boss battle."
        );
      } catch (error) {
        console.error("Boss battle reward failed:", error);
        setRewardMessage("Your result was saved on screen, but the XP reward could not be saved. Please try again later.");
      } finally {
        setSaving(false);
      }
    } else {
      setRewardMessage("Not quite! You need at least 4 correct answers out of 5 to defeat the boss. Try again!");
    }
  };

  const restartBattle = () => {
    setQuestionIndex(0);
    setSelectedAnswer("");
    setScore(0);
    setShowFeedback(false);
    setFinished(false);
    setRewardMessage("");
  };

  return (
    <main className="boss-page">
      <section className="boss-shell">
        <div className="boss-heading">
          <span className="boss-kicker">⚔️ CODEQUEST SPECIAL EVENT</span>
          <h1>Boss Battle Arena</h1>
          <p>Answer at least 4 out of 5 questions to defeat the Code Dragon and earn 100 XP.</p>
        </div>

        {!finished ? (
          <div className="boss-card">
            <div className="boss-progress-row">
              <span>Question {questionIndex + 1} of {bossQuestions.length}</span>
              <span>Score: {score}</span>
            </div>
            <div className="boss-progress-track">
              <div style={{ width: `${((questionIndex + 1) / bossQuestions.length) * 100}%` }} />
            </div>
            <div className="boss-monster">🐉</div>
            <h2>{currentQuestion.question}</h2>
            <div className="boss-options">
              {currentQuestion.options.map((option) => {
                let className = "boss-option";
                if (showFeedback && option === currentQuestion.answer) className += " correct";
                else if (showFeedback && option === selectedAnswer) className += " incorrect";
                return (
                  <button
                    key={option}
                    className={className}
                    onClick={() => chooseAnswer(option)}
                    disabled={showFeedback}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {showFeedback && (
              <div className="boss-feedback">
                <strong>{selectedAnswer === currentQuestion.answer ? "Correct!" : "Not quite!"}</strong>
                <p>{currentQuestion.explanation}</p>
                <button className="boss-primary-btn" onClick={nextQuestion}>
                  {questionIndex === bossQuestions.length - 1 ? "Finish Battle" : "Next Question →"}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="boss-result">
            <div className="boss-monster">{score >= 4 ? "🏆" : "🐉"}</div>
            <h2>{score >= 4 ? "Boss Defeated!" : "The Boss Won This Round"}</h2>
            <p>You answered {score} out of {bossQuestions.length} questions correctly.</p>
            {saving && <p>Saving your reward...</p>}
            {rewardMessage && <p className="boss-reward">{rewardMessage}</p>}
            <button className="boss-primary-btn" onClick={restartBattle}>
              Try Again
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default BossBattles;
