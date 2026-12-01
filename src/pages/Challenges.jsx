
import "./Challenges.css";
import { Link } from "react-router-dom";

function Challenges() {
  const challengeCategories = [
    {
      icon: "🧠",
      title: "Quiz Challenges",
      description:
        "Test your programming knowledge with interactive quizzes.",
      level: "Beginner to Advanced",
      status: "Start Quiz",
      path: "/challenges/quiz"
    },
    {
      icon: "💻",
      title: "Coding Problems",
      description:
        "Solve programming problems and improve your problem-solving skills.",
      level: "Beginner to Advanced",
      status: "Start Coding",
      path: "/challenges/coding"
    },
    {
      icon: "🐉",
      title: "Boss Battle Arena",
      description:
        "Take on a special challenge, prove your programming knowledge and earn bonus XP.",
      level: "Special Challenge",
      status: "Fight the Boss",
      path: "/challenges/boss"
    },
    {
      icon: "🐞",
      title: "Debugging Arena",
      description:
        "Find errors in code and fix them to complete each challenge.",
      level: "Intermediate",
      status: "Coming Soon",
      path: null
    }
  ];

  return (
    <div className="challenges-page">
      <section className="challenges-hero">
        <span className="challenges-tag">⚡ CODEQUEST ARENA</span>

        <h1>
          Ready to Take on a <span>Challenge?</span>
        </h1>

        <p>
          Put your programming knowledge to the test.
          Solve problems, fix bugs and level up your skills!
        </p>
      </section>

      <section className="challenge-categories">
        <h2>Choose Your Challenge</h2>

        <div className="challenge-grid">
          {challengeCategories.map((challenge) => (
            <div className="challenge-card" key={challenge.title}>
              <div className="challenge-icon">
                {challenge.icon}
              </div>

              <h3>{challenge.title}</h3>

              <p>{challenge.description}</p>

              <span className="challenge-level">
                {challenge.level}
              </span>

              {challenge.path ? (
                <Link
                  to={challenge.path}
                  className="challenge-button"
                >
                  {challenge.status} →
                </Link>
              ) : (
                <button className="challenge-button" disabled>
                  {challenge.status}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Challenges;
