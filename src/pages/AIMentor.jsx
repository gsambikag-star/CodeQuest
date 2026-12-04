
import { useState } from "react";
import "./AIMentor.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const MODES = [
  {
    value: "chat",
    label: "Ask a question",
    icon: "💬",
    description: "Ask anything about programming.",
  },
  {
    value: "explain",
    label: "Explain code",
    icon: "📖",
    description: "Understand code step by step.",
  },
  {
    value: "debug",
    label: "Debug my code",
    icon: "🐛",
    description: "Find errors and learn how to fix them.",
  },
  {
    value: "hint",
    label: "Give me a hint",
    icon: "💡",
    description: "Get a nudge without revealing the full answer.",
  },
  {
    value: "improve",
    label: "Improve my code",
    icon: "✨",
    description: "Get readability and efficiency suggestions.",
  },
];

function AIMentor() {
  const [mode, setMode] = useState("chat");
  const [language, setLanguage] = useState("Python");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedMode = MODES.find((item) => item.value === mode);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!message.trim()) {
      setError(
        "Please enter a question or describe what you need help with."
      );
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/mentor`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode,
          language,
          message: message.trim(),
          code: code.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "The AI Mentor could not process your request."
        );
      }

      setAnswer(
        data.answer || "The AI Mentor returned an empty response."
      );
    } catch (err) {
      setError(
        err.message?.includes("Failed to fetch")
          ? "Could not connect to the backend. Please check your internet connection or try again in a moment."
          : err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessage("");
    setCode("");
    setAnswer("");
    setError("");
  };

  return (
    <main className="ai-mentor-page">
      <section className="ai-mentor-hero">
        <div className="ai-mentor-pill">
          <span className="ai-pulse" />
          YOUR PERSONAL CODING COMPANION
        </div>

        <h1>
          Meet your <span>AI Coding Mentor</span>
        </h1>

        <p>
          Ask questions, understand code, debug errors, and grow
          your programming skills — one step at a time.
        </p>
      </section>

      <section className="mentor-layout">
        <aside className="mentor-sidebar">
          <h2>What do you need?</h2>

          <div className="mentor-mode-list">
            {MODES.map((item) => (
              <button
                type="button"
                key={item.value}
                className={`mentor-mode ${
                  mode === item.value ? "selected" : ""
                }`}
                onClick={() => setMode(item.value)}
              >
                <span className="mentor-mode-icon">
                  {item.icon}
                </span>

                <span className="mentor-mode-copy">
                  <strong>{item.label}</strong>
                  <small>{item.description}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="mentor-tip">
            <span>🌱</span>

            <div>
              <strong>Learning tip</strong>
              <p>
                Try to understand the explanation instead of
                just copying the code. That's how you improve!
              </p>
            </div>
          </div>
        </aside>

        <section className="mentor-workspace">
          <div className="mentor-workspace-heading">
            <div>
              <span className="mentor-eyebrow">
                AI MENTOR SESSION
              </span>

              <h2>
                {selectedMode?.icon} {selectedMode?.label}
              </h2>
            </div>

            <button
              type="button"
              className="mentor-clear-btn"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mentor-field-row">
              <label htmlFor="mentor-language">
                Programming language
              </label>

              <select
                id="mentor-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>Python</option>
                <option>JavaScript</option>
                <option>General programming</option>
              </select>
            </div>

            <label
              className="mentor-label"
              htmlFor="mentor-message"
            >
              Your question <span>*</span>
            </label>

            <textarea
              id="mentor-message"
              className="mentor-question"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                mode === "debug"
                  ? "Describe the error you're facing..."
                  : mode === "hint"
                  ? "Describe the problem you're trying to solve..."
                  : mode === "explain"
                  ? "What would you like to understand about this code?"
                  : mode === "improve"
                  ? "What would you like me to review?"
                  : "Hi! I want to understand how loops work..."
              }
              maxLength={5000}
              rows={4}
            />

            <label
              className="mentor-label"
              htmlFor="mentor-code"
            >
              Your code{" "}
              <span className="optional-label">(optional)</span>
            </label>

            <textarea
              id="mentor-code"
              className="mentor-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={"# Paste your code here\n"}
              maxLength={12000}
              spellCheck="false"
              rows={8}
            />

            <div className="mentor-form-footer">
              <span>
                {message.length}/5000 characters
              </span>

              <button
                type="submit"
                className="mentor-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="mentor-spinner" />
                    Thinking...
                  </>
                ) : (
                  <>
                    Ask CodeQuest AI <span>→</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="mentor-error" role="alert">
              ⚠️ {error}
            </div>
          )}

          {(loading || answer) && (
            <section
              className="mentor-answer"
              aria-live="polite"
            >
              <div className="mentor-answer-title">
                <span className="mentor-avatar">✦</span>

                <div>
                  <strong>CodeQuest AI</strong>
                  <small>
                    {loading
                      ? "Preparing your answer..."
                      : "Here's what I found"}
                  </small>
                </div>
              </div>

              {loading ? (
                <div className="mentor-loading">
                  <span />
                  <span />
                  <span />
                </div>
              ) : (
                <div className="mentor-answer-content">
                  {answer}
                </div>
              )}
            </section>
          )}

          <p className="mentor-disclaimer">
            AI can make mistakes. Review suggestions and run
            code yourself before relying on them.
          </p>
        </section>
      </section>
    </main>
  );
}

export default AIMentor;
