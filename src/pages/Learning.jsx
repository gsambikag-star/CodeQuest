
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  completeLesson,
  getCompletedLessons,
} from "../services/userService";
import lessonData from "../data/lessonData";
import "./Learning.css";

function Learning() {
  const { user } = useAuth();

  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("Beginner");
  const [selectedTopic, setSelectedTopic] = useState("");

  const [completedLessons, setCompletedLessons] = useState([]);
  const [progressLoading, setProgressLoading] = useState(true);
  const [savingLesson, setSavingLesson] = useState(false);
  const [lessonRewardMessage, setLessonRewardMessage] = useState("");

  const languages = [
    {
      name: "Python",
      dataKey: "Python",
      icon: "🐍",
      description: "Learn Python from basics to advanced concepts.",
      level: "Beginner Friendly",
    },
    {
      name: "Java",
      dataKey: "Java",
      icon: "☕",
      description: "Master object-oriented programming with Java.",
      level: "Beginner Friendly",
    },
    {
      name: "C Programming",
      dataKey: "C",
      icon: "💻",
      description: "Understand programming fundamentals using C.",
      level: "Beginner Friendly",
    },
    {
      name: "JavaScript",
      dataKey: "JavaScript",
      icon: "🌐",
      description: "Build interactive websites and web applications.",
      level: "Beginner Friendly",
    },
  ];

  const topics = {
    Python: {
      Beginner: [
        "Introduction to Python",
        "Variables and Data Types",
        "Operators",
        "Conditional Statements",
        "Loops",
      ],
      Intermediate: [
        "Functions",
        "Lists and Tuples",
        "Dictionaries and Sets",
        "File Handling",
        "Exception Handling",
      ],
      Advanced: [
        "Object-Oriented Programming",
        "Decorators",
        "Generators",
        "Multithreading",
        "Advanced Python Modules",
      ],
    },

    Java: {
      Beginner: [
        "Introduction to Java",
        "Variables and Data Types",
        "Operators",
        "Conditional Statements",
        "Loops",
      ],
      Intermediate: [
        "Arrays and Strings",
        "Methods",
        "Inheritance",
        "Polymorphism",
        "Exception Handling",
      ],
      Advanced: [
        "Collections Framework",
        "Multithreading",
        "Generics",
        "Lambda Expressions",
        "Stream API",
      ],
    },

    "C Programming": {
      Beginner: [
        "Introduction to C",
        "Variables and Data Types",
        "Operators",
        "Conditional Statements",
        "Loops",
      ],
      Intermediate: [
        "Arrays and Strings",
        "Functions",
        "Pointers",
        "Structures and Unions",
        "File Handling",
      ],
      Advanced: [
        "Dynamic Memory Allocation",
        "Recursion",
        "Preprocessor Directives",
        "Data Structures in C",
        "Advanced C Concepts",
      ],
    },

    JavaScript: {
      Beginner: [
        "Introduction to JavaScript",
        "Variables and Data Types",
        "Operators",
        "Conditional Statements",
        "Loops",
      ],
      Intermediate: [
        "Functions",
        "Arrays and Objects",
        "DOM Manipulation",
        "Events",
        "Array Methods",
      ],
      Advanced: [
        "Closures",
        "Promises",
        "Async and Await",
        "Advanced DOM",
        "ES6 Modules",
      ],
    },
  };

  // Convert the display name into the matching lessonData key.
  const selectedLanguageDataKey =
    languages.find((language) => language.name === selectedLanguage)?.dataKey;

  useEffect(() => {
    const loadProgress = async () => {
      if (!user?.uid) {
        setProgressLoading(false);
        return;
      }

      try {
        const lessons = await getCompletedLessons(user.uid);
        setCompletedLessons(lessons);
      } catch (error) {
        console.error("Unable to load progress:", error);
      } finally {
        setProgressLoading(false);
      }
    };

    loadProgress();
  }, [user?.uid]);

  const selectedTopics =
    selectedLanguage && topics[selectedLanguage]
      ? topics[selectedLanguage][selectedLevel] || []
      : [];

  // Use the data key (C, not C Programming) to retrieve lesson content.
  const currentLesson =
    selectedLanguageDataKey && selectedTopic
      ? lessonData[selectedLanguageDataKey]?.[selectedTopic]
      : null;

  // Keep the existing display-name format in lesson IDs.
  const lessonId =
    selectedLanguage && selectedLevel && selectedTopic
      ? `${selectedLanguage}-${selectedLevel}-${selectedTopic}`
      : "";

  const isCompleted = completedLessons.includes(lessonId);

  const completedCount = selectedTopics.filter((topic) => {
    const id = `${selectedLanguage}-${selectedLevel}-${topic}`;
    return completedLessons.includes(id);
  }).length;

  const progressPercentage = selectedTopics.length
    ? Math.round((completedCount / selectedTopics.length) * 100)
    : 0;

  const handleCompleteLesson = async () => {
    if (!user?.uid || !lessonId || !currentLesson || isCompleted) return;

    try {
      setSavingLesson(true);
      setLessonRewardMessage("");

      const result = await completeLesson(user.uid, lessonId);

      setCompletedLessons((previous) =>
        previous.includes(lessonId) ? previous : [...previous, lessonId]
      );

      setLessonRewardMessage(
        result.awarded
          ? `🎉 Lesson completed! You earned ${result.earnedXP} XP. Total XP: ${result.totalXP}.`
          : "You have already completed this lesson."
      );
    } catch (error) {
      console.error("Unable to complete lesson:", error);
      alert(error.message || "Unable to save your progress. Please try again.");
    } finally {
      setSavingLesson(false);
    }
  };

  return (
    <div className="learning-page">
      <h1>Choose Your Learning Path 🚀</h1>

      <p>Pick a programming language and start your coding journey!</p>

      <div className="level-selector">
        <h3>Choose Your Difficulty</h3>

        {["Beginner", "Intermediate", "Advanced"].map((level) => (
          <button
            key={level}
            className={selectedLevel === level ? "active-level" : ""}
            onClick={() => {
              setSelectedLevel(level);
              setSelectedTopic("");
              setLessonRewardMessage("");
            }}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="language-grid">
        {languages.map((language) => (
          <div
            className={`language-card ${
              selectedLanguage === language.name ? "selected" : ""
            }`}
            key={language.name}
          >
            <div className="language-icon">{language.icon}</div>
            <h2>{language.name}</h2>
            <p>{language.description}</p>
            <span>{language.level}</span>

            <button
              onClick={() => {
                setSelectedLanguage(language.name);
                setSelectedTopic("");
                setLessonRewardMessage("");
              }}
            >
              Select Path
            </button>
          </div>
        ))}
      </div>

      {selectedLanguage && (
        <div className="topics-section">
          <div className="learning-progress">
            <div className="progress-heading">
              <span>Learning Progress</span>
              <strong>{progressPercentage}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <p>
              {completedCount} of {selectedTopics.length} lessons completed
            </p>
          </div>

          <h2>{selectedLanguage} Learning Path 📚</h2>

          <p>
            {selectedLevel} Level - Choose a topic and start learning.
          </p>

          <div className="topics-grid">
            {selectedTopics.map((topic, index) => {
              const id = `${selectedLanguage}-${selectedLevel}-${topic}`;
              const completed = completedLessons.includes(id);

              return (
                <div className="topic-card" key={topic}>
                  <span>Lesson {index + 1}</span>
                  <h3>{topic}</h3>

                  {completed && (
                    <p className="completed-label">✓ Completed</p>
                  )}

                  <button
                    onClick={() => {
                      setSelectedTopic(topic);
                      setLessonRewardMessage("");
                    }}
                  >
                    {completed ? "Review Lesson" : "Explore Lesson"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {selectedTopic && (
        <div className="lesson-section">
          {currentLesson ? (
            <>
              <h2>📖 {selectedTopic}</h2>

              <h3>Introduction</h3>
              <p>{currentLesson.description}</p>

              <h3>What you will learn</h3>
              <ul>
                {currentLesson.concepts.map((concept, index) => (
                  <li key={index}>{concept}</li>
                ))}
              </ul>

              <h3>Code Example</h3>
              <pre className="lesson-code">
                <code>{currentLesson.example}</code>
              </pre>

              <h3>Expected Output</h3>
              <pre className="lesson-output">{currentLesson.output}</pre>
            </>
          ) : (
            <>
              <h2>📚 {selectedTopic}</h2>
              <p>
                This lesson is coming soon! We are preparing its explanation
                and examples.
              </p>
            </>
          )}

          {progressLoading ? (
            <p>Loading your learning progress...</p>
          ) : (
            <>
              <p>
                {isCompleted
                  ? "✓ You have completed this lesson!"
                  : "This lesson is not completed yet."}
              </p>

              {!isCompleted && currentLesson && (
                <button
                  onClick={handleCompleteLesson}
                  disabled={savingLesson}
                >
                  {savingLesson ? "Saving..." : "Mark as Completed ✓"}
                </button>
              )}
            </>
          )}

          {lessonRewardMessage && (
            <p
              style={{
                color: "#c4b5fd",
                marginTop: "15px",
                fontWeight: 600,
              }}
            >
              {lessonRewardMessage}
            </p>
          )}

          <button onClick={() => setSelectedTopic("")}>
            Back to Topics
          </button>
        </div>
      )}
    </div>
  );
}

export default Learning;
