
import { useState } from "react";
import "./QuizChallenges.css";
import { useAuth } from "../context/AuthContext";
import { awardQuizXP } from "../services/userService";

const quizQuestions = {
  Python: {
    Beginner: [
      {
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "fun", "define"],
        answer: "def",
        explanation: "The def keyword is used to define functions in Python.",
      },
      {
        question: "Which data type stores True or False?",
        options: ["int", "str", "bool", "float"],
        answer: "bool",
        explanation: "The bool data type stores Boolean values: True and False.",
      },
      {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/*", "--"],
        answer: "#",
        explanation: "Python uses the # symbol for single-line comments.",
      },
    ],
    Intermediate: [
      {
        question: "What does len() return?",
        options: [
          "Memory size",
          "Number of elements",
          "Data type",
          "Index of an element",
        ],
        answer: "Number of elements",
        explanation: "len() returns the number of items in an object.",
      },
      {
        question: "Which keyword is used to handle exceptions?",
        options: ["catch", "error", "try", "check"],
        answer: "try",
        explanation: "The try block is used with except to handle exceptions.",
      },
      {
        question: "What is the output of [1, 2, 3][1]?",
        options: ["1", "2", "3", "Error"],
        answer: "2",
        explanation: "Python lists use zero-based indexing, so index 1 refers to 2.",
      },
    ],
    Advanced: [
      {
        question: "Which feature allows a function to remember its enclosing scope?",
        options: ["Inheritance", "Closure", "Overloading", "Iteration"],
        answer: "Closure",
        explanation: "A closure remembers variables from its enclosing scope.",
      },
      {
        question: "What does a Python decorator do?",
        options: [
          "Deletes a function",
          "Modifies or extends function behavior",
          "Creates a class",
          "Stops execution",
        ],
        answer: "Modifies or extends function behavior",
        explanation: "Decorators wrap functions to extend or modify their behavior.",
      },
      {
        question: "Which collection is immutable?",
        options: ["List", "Dictionary", "Set", "Tuple"],
        answer: "Tuple",
        explanation: "A tuple cannot be modified after it is created.",
      },
    ],
  },

  Java: {
    Beginner: [
      {
        question: "Which keyword is used to create a class in Java?",
        options: ["define", "class", "struct", "object"],
        answer: "class",
        explanation: "The class keyword is used to declare a class in Java.",
      },
      {
        question: "Which method is the entry point of a Java program?",
        options: ["start()", "run()", "main()", "execute()"],
        answer: "main()",
        explanation: "The main() method is the standard entry point of a Java application.",
      },
      {
        question: "Which data type stores whole numbers?",
        options: ["String", "boolean", "int", "char"],
        answer: "int",
        explanation: "The int data type stores integer values.",
      },
    ],
    Intermediate: [
      {
        question: "Which concept allows a class to inherit another class?",
        options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"],
        answer: "Inheritance",
        explanation: "Inheritance allows a class to acquire properties and methods of another class.",
      },
      {
        question: "Which keyword prevents a variable from being reassigned?",
        options: ["static", "final", "private", "void"],
        answer: "final",
        explanation: "A final variable can be assigned only once.",
      },
      {
        question: "Which collection does not allow duplicate elements?",
        options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
        answer: "HashSet",
        explanation: "HashSet stores unique elements and does not allow duplicates.",
      },
    ],
    Advanced: [
      {
        question: "Which interface is commonly used to define a task for a thread?",
        options: ["Serializable", "Runnable", "Comparable", "Cloneable"],
        answer: "Runnable",
        explanation: "Runnable defines a task that can be executed by a thread.",
      },
      {
        question: "What is method overloading?",
        options: [
          "Same method name with different parameters",
          "Changing a class name",
          "Hiding a method",
          "Deleting a method",
        ],
        answer: "Same method name with different parameters",
        explanation: "Method overloading uses the same method name with different parameter lists.",
      },
      {
        question: "Which keyword is used to explicitly invoke a superclass constructor?",
        options: ["this", "parent", "super", "base"],
        answer: "super",
        explanation: "The super keyword can invoke the superclass constructor.",
      },
    ],
  },

  JavaScript: {
    Beginner: [
      {
        question: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "define", "dim"],
        answer: "let",
        explanation: "let declares a block-scoped variable in JavaScript.",
      },
      {
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: "===",
        explanation: "=== compares both value and type without type conversion.",
      },
      {
        question: "Which method displays a message in the browser console?",
        options: ["print()", "console.log()", "display()", "show()"],
        answer: "console.log()",
        explanation: "console.log() prints information to the browser console.",
      },
    ],
    Intermediate: [
      {
        question: "Which array method creates a new array by transforming elements?",
        options: ["forEach()", "map()", "push()", "pop()"],
        answer: "map()",
        explanation: "map() returns a new array containing transformed elements.",
      },
      {
        question: "What does JSON.parse() do?",
        options: [
          "Converts an object to JSON text",
          "Converts JSON text into a JavaScript value",
          "Deletes JSON data",
          "Creates an array",
        ],
        answer: "Converts JSON text into a JavaScript value",
        explanation: "JSON.parse() parses JSON text into a JavaScript value.",
      },
      {
        question: "Which keyword is used to handle asynchronous operations?",
        options: ["async", "static", "private", "class"],
        answer: "async",
        explanation: "async declares an asynchronous function, commonly used with await.",
      },
    ],
    Advanced: [
      {
        question: "What is a closure in JavaScript?",
        options: [
          "A loop",
          "A function with access to its outer scope",
          "A conditional statement",
          "An object constructor",
        ],
        answer: "A function with access to its outer scope",
        explanation: "A closure retains access to variables from its lexical outer scope.",
      },
      {
        question: "What does Promise.all() do?",
        options: [
          "Runs promises sequentially",
          "Waits for all promises to fulfill or one to reject",
          "Cancels all promises",
          "Creates a single promise from a string",
        ],
        answer: "Waits for all promises to fulfill or one to reject",
        explanation: "Promise.all() fulfills when all input promises fulfill and rejects if one rejects.",
      },
      {
        question: "Which operator safely accesses a nested property?",
        options: ["??", "?.", "&&=", "==="],
        answer: "?.",
        explanation: "The optional chaining operator ?. safely accesses nested properties.",
      },
    ],
  },

  C: {
    Beginner: [
      {
        question: "Which function is the entry point of a C program?",
        options: ["start()", "main()", "begin()", "run()"],
        answer: "main()",
        explanation: "Execution of a standard C program begins in main().",
      },
      {
        question: "Which header file is needed for printf()?",
        options: ["stdlib.h", "string.h", "stdio.h", "math.h"],
        answer: "stdio.h",
        explanation: "stdio.h declares standard input/output functions such as printf().",
      },
      {
        question: "Which symbol ends a statement in C?",
        options: [".", ":", ";", ","],
        answer: ";",
        explanation: "A semicolon marks the end of most C statements.",
      },
    ],
    Intermediate: [
      {
        question: "Which operator is used to access the value at a pointer?",
        options: ["&", "*", "%", "#"],
        answer: "*",
        explanation: "The * operator dereferences a pointer to access the value it points to.",
      },
      {
        question: "Which loop executes at least once?",
        options: ["for", "while", "do-while", "nested for"],
        answer: "do-while",
        explanation: "A do-while loop checks its condition after executing the loop body.",
      },
      {
        question: "Which function dynamically allocates memory?",
        options: ["printf()", "malloc()", "scanf()", "strlen()"],
        answer: "malloc()",
        explanation: "malloc() allocates a block of memory dynamically.",
      },
    ],
    Advanced: [
      {
        question: "What does a dangling pointer refer to?",
        options: [
          "A pointer to a valid variable",
          "A pointer to freed or invalid memory",
          "A null pointer",
          "A pointer to a function",
        ],
        answer: "A pointer to freed or invalid memory",
        explanation: "A dangling pointer refers to memory that is no longer valid.",
      },
      {
        question: "Which storage class preserves a local variable's value between function calls?",
        options: ["auto", "register", "static", "extern"],
        answer: "static",
        explanation: "A static local variable retains its value between function calls.",
      },
      {
        question: "What is a function pointer?",
        options: [
          "A pointer storing a function's address",
          "A pointer storing an integer",
          "A function returning a pointer only",
          "A pointer to an array",
        ],
        answer: "A pointer storing a function's address",
        explanation: "A function pointer stores the address of a function and can be used to call it.",
      },
    ],
  },
};

function QuizChallenges() {
    const { user } = useAuth();
const [rewardMessage, setRewardMessage] = useState("");
const [rewardLoading, setRewardLoading] = useState(false);
  const [language, setLanguage] = useState("Python");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions = quizQuestions[language][difficulty];
  const currentQuestion = questions[questionIndex];

  const handleAnswer = (option) => {
    if (showFeedback) return;

    setSelectedAnswer(option);
    setShowFeedback(true);

    if (option === currentQuestion.answer) {
      setScore((previousScore) => previousScore + 1);
    }
  };

const nextQuestion = () => {
  if (questionIndex < questions.length - 1) {
    setQuestionIndex((previousIndex) => previousIndex + 1);
    setSelectedAnswer("");
    setShowFeedback(false);
  } else {
    setQuizFinished(true);
    handleQuizCompletion();
  }
};
  const handleQuizCompletion = async () => {
  if (!user) return;

  setRewardLoading(true);
  setRewardMessage("");

  try {
    const quizId = `${language}-${difficulty}`;

    const result = await awardQuizXP(
  user.uid,
  quizId,
  score
);

    if (result.awarded) {
      const badgeText = result.newBadges?.length
        ? ` New badge unlocked: ${result.newBadges.join(", ")}!`
        : "";
      setRewardMessage(
        `🎉 You earned ${result.earnedXP} XP! Total XP: ${result.totalXP}.${badgeText}`
      );
    } else {
      setRewardMessage("You have already received XP for this quiz.");
    }
  } catch (error) {
    console.error("XP reward error:", error);
    setRewardMessage("Could not save your XP. Please try again later.");
  } finally {
    setRewardLoading(false);
  }
};

  const resetQuiz = () => {
    setQuestionIndex(0);
    setSelectedAnswer("");
    setScore(0);
    setShowFeedback(false);
    setQuizFinished(false);
  };

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    resetQuiz();
  };

  const changeDifficulty = (newDifficulty) => {
    setDifficulty(newDifficulty);
    resetQuiz();
  };

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <h1>Quiz Challenges</h1>
        

        <label>Select Programming Language</label>

        <div className="language-options">
          {Object.keys(quizQuestions).map((item) => (
            <button
              key={item}
              className={language === item ? "active-language" : ""}
              onClick={() => changeLanguage(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <label>Select Difficulty Level</label>

        <div className="difficulty-options">
          {["Beginner", "Intermediate", "Advanced"].map((level) => (
            <button
              key={level}
              className={difficulty === level ? "active-difficulty" : ""}
              onClick={() => changeDifficulty(level)}
            >
              {level}
            </button>
          ))}
        </div>

        {!quizFinished ? (
          <>
            <div className="quiz-progress">
              <span>
                Question {questionIndex + 1} of {questions.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="quiz-progress-bar">
              <div
                style={{
                  width: `${((questionIndex + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <div className="question-card">
              <h2>{currentQuestion.question}</h2>

              <div className="answer-options">
                {currentQuestion.options.map((option) => {
                  let optionClass = "";

                  if (
                    showFeedback &&
                    option === currentQuestion.answer
                  ) {
                    optionClass = "correct-answer";
                  } else if (
                    showFeedback &&
                    option === selectedAnswer
                  ) {
                    optionClass = "wrong-answer";
                  }

                  return (
                    <button
                      key={option}
                      className={`answer-option ${optionClass}`}
                      onClick={() => handleAnswer(option)}
                      disabled={showFeedback}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {showFeedback && (
                <div className="quiz-feedback">
                  <h3>
                    {selectedAnswer === currentQuestion.answer
                      ? "🎉 Correct Answer!"
                      : "❌ Incorrect Answer"}
                  </h3>

                  <p>{currentQuestion.explanation}</p>

                  <button onClick={nextQuestion}>
                    {questionIndex === questions.length - 1
                      ? "View Results"
                      : "Next Question →"}
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="quiz-result">
            <div className="result-icon">🏆</div>

            <h2>Quiz Completed!</h2>

            <p>
              You completed the {language} {difficulty} quiz.
            </p>

            <div className="result-score">
              {score} / {questions.length}
            </div>

            {rewardLoading && <p>Calculating your XP reward...</p>}

{rewardMessage && (
  <p className="xp-reward-message">{rewardMessage}</p>
)}

            <p>
              {score === questions.length
                ? "Excellent! Perfect score!"
                : score >= 2
                ? "Great work! Keep learning!"
                : "Keep practicing. You can do better!"}
            </p>

            <button onClick={resetQuiz}>Try Again</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizChallenges;
