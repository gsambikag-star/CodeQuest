import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { awardBossBattleXP, checkBossAnswer } from "../services/userService";
import "./BossBattles.css";

const bossQuestions = [
  {
    question: "What is the time complexity of binary search on a sorted array?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    explanation: "Binary search halves the remaining search space each step.",
  },
  {
    question: "Which JavaScript method creates a new array by transforming each item?",
    options: ["filter()", "map()", "push()", "pop()"],
    explanation: "map() applies a callback to each item and returns a new array.",
  },
  {
    question: "Which Python structure stores key-value pairs?",
    options: ["List", "Tuple", "Dictionary", "Set"],
    explanation: "A dictionary stores values using unique keys.",
  },
  {
    question: "What does a function return when no return statement is provided in JavaScript?",
    options: ["null", "0", "undefined", "false"],
    explanation: "A JavaScript function returns undefined by default.",
  },
  {
    question: "Which data structure follows Last In, First Out (LIFO)?",
    options: ["Queue", "Stack", "Tree", "Graph"],
    explanation: "A stack removes the most recently added item first.",
  },
];

function BossBattles() {
  const { user } = useAuth();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [answerCorrect, setAnswerCorrect] = useState(false);
  const [answerChecking, setAnswerChecking] = useState(false);
  const [answerError, setAnswerError] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [finished, setFinished] = useState(false);
  const [rewardMessage, setRewardMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const currentQuestion = bossQuestions[questionIndex];

  const chooseAnswer = async (option) => {
    if (showFeedback || answerChecking) return;

    setAnswerChecking(true);
    setAnswerError("");
    try {
      const result = await checkBossAnswer(questionIndex, option);
      setSelectedAnswer(option);
      setAnswerCorrect(result.correct);
      setAnswers((previous) => [
        ...previous.slice(0, questionIndex),
        option,
      ]);
      setShowFeedback(true);
      if (result.correct) setScore((previous) => previous + 1);
    } catch (error) {
      console.error("Boss answer check failed:", error);
      setAnswerError(error.message || "Could not check your answer. Please try again.");
    } finally {
      setAnswerChecking(false);
    }
  };

  const nextQuestion = async () => {
    if (questionIndex < bossQuestions.length - 1) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer("");
      setAnswerCorrect(false);
      setShowFeedback(false);
      return;
    }

    setFinished(true);
    if (!user?.uid) return;

    setSaving(true);
    try {
      const result = await awardBossBattleXP(
        user.uid,
        "codequest-boss-1",
        answers
      );
      setScore(result.correctAnswers ?? 0);

      if (!result.passed) {
        setRewardMessage("Not quite! You need at least 4 correct answers out of 5 to defeat the boss. Try again!");
      } else if (result.awarded) {
        setRewardMessage(
          `🐉 Boss defeated! You earned ${result.earnedXP} XP. Total XP: ${result.totalXP}.`
        );
      } else {
        setRewardMessage("You have already claimed the reward for this boss battle.");
      }
    } catch (error) {
      console.error("Boss battle reward failed:", error);
      setRewardMessage(error.message || "Your result could not be saved. Please try again later.");
    } finally {
      setSaving(false);
    }
  };

  const restartBattle = () => {
    setQuestionIndex(0);
    setSelectedAnswer("");
    setScore(0);
    setAnswers([]);
    setAnswerCorrect(false);
    setAnswerError("");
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
                if (showFeedback && option === selectedAnswer) {
                  className += answerCorrect ? " correct" : " incorrect";
                }
                return (
                  <button
                    key={option}
                    className={className}
                    onClick={() => chooseAnswer(option)}
                    disabled={showFeedback || answerChecking}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {answerChecking && <p>Checking your answer...</p>}
            {answerError && <p className="boss-feedback">{answerError}</p>}
            {showFeedback && (
              <div className="boss-feedback">
                <strong>{answerCorrect ? "Correct!" : "Not quite!"}</strong>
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
