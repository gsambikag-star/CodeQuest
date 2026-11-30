
import { Link } from "react-router-dom";
import "./Home.css";
import Button from "../components/Button";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <span className="hero-tag">
            🚀 YOUR CODING JOURNEY STARTS HERE
          </span>

          <h1>
            Level Up Your
            <span> Coding Skills.</span>
            <br />
            One Quest at a Time.
          </h1>

          <p>
            Learn programming, solve challenges, earn rewards,
            and become a better developer with CodeQuest.
          </p>

          <div className="hero-buttons">

            <Button to="/register" variant="primary">
                Start Your Quest →
            </Button>

            <Button to="/learning" variant="secondary">
                Explore Learning Paths
            </Button>

            </div>

          <div className="hero-note">
            ✨ Learn. Practice. Compete. Repeat.
          </div>
        </div>

        <div className="hero-visual">
          <div className="quest-card">
            <div className="quest-icon">⚡</div>

            <span className="quest-label">
              YOUR NEXT QUEST
            </span>

            <h2>JavaScript Master</h2>

            <p>Complete coding challenges to earn XP.</p>

            <div className="quest-progress">
              <div className="progress-info">
                <span>Quest Progress</span>
                <span>75%</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

            <div className="quest-reward">
              🏆 Reward: +100 XP
            </div>
          </div>
        </div>

      </section>

      {/* Stats Section */}
      <section className="stats">

        <div className="stat-card">
          <h2>100+</h2>
          <p>Coding Challenges</p>
        </div>

        <div className="stat-card">
          <h2>4</h2>
          <p>Programming Languages</p>
        </div>

        <div className="stat-card">
          <h2>20+</h2>
          <p>Learning Topics</p>
        </div>

        <div className="stat-card">
          <h2>∞</h2>
          <p>Learning Possibilities</p>
        </div>

      </section>

      {/* Features Section */}
      <section className="features">

        <div className="section-heading">
          <span>WHY CODEQUEST?</span>
          <h2>Learning Made More Exciting</h2>
          <p>
            Turn your programming journey into an exciting adventure.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Daily Coding Quests</h3>
            <p>
              Solve daily programming challenges and
              build consistent coding habits.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚔️</div>
            <h3>Boss Battles</h3>
            <p>
              Test your knowledge with difficult
              programming challenges.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Earn Rewards</h3>
            <p>
              Collect XP, unlock achievements and
              level up as you learn.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🐞</div>
            <h3>Debugging Arena</h3>
            <p>
              Find bugs, fix errors and improve
              your problem-solving skills.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Track Progress</h3>
            <p>
              Monitor your learning journey and
              discover how much you've improved.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Coding Mentor</h3>
            <p>
              Get coding hints, explanations and
              personalized learning guidance.
            </p>
          </div>

        </div>

      </section>

      {/* Call To Action */}
      <section className="cta">

        <h2>Ready to Begin Your Coding Adventure?</h2>

        <p>
          Every expert was once a beginner.
          Your next level starts today.
        </p>

        <Link to="/register" variant="primary">
          Start Your Quest →
        </Link>

      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>⌘ CodeQuest</h3>
        <p>Learn. Practice. Level Up.</p>
        <span>© 2026 CodeQuest. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default Home;
