import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserProfile } from "../services/userService";
import "./Analytics.css";

function Analytics() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const data = await getUserProfile(user.uid);
        if (active) setProfile(data);
      } catch (err) {
        console.error("Analytics loading failed:", err);
        if (active) setError("Unable to load your learning analytics.");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [user.uid]);

  if (loading) return <p className="analytics-loading">Loading your analytics...</p>;
  if (error) return <p className="analytics-error">{error}</p>;

  const lessons = profile?.completedLessons?.length || 0;
  const quizzes = profile?.completedQuizzes?.length || 0;
  const coding = profile?.completedCodingProblems?.length || 0;
  const bosses = profile?.completedBossBattles?.length || 0;
  const totalActivities = lessons + quizzes + coding + bosses;
  const categories = [
    { label: "Lessons completed", value: lessons, icon: "📘" },
    { label: "Quizzes completed", value: quizzes, icon: "🧠" },
    { label: "Coding problems solved", value: coding, icon: "💻" },
    { label: "Boss battles won", value: bosses, icon: "🐉" },
  ];
  const maxValue = Math.max(1, ...categories.map((item) => item.value));
  const xp = Number(profile?.xp || 0);
  const level = Number(profile?.level || 1);

  return (
    <main className="analytics-page">
      <div className="analytics-shell">
        <header className="analytics-header">
          <p className="analytics-eyebrow">YOUR LEARNING JOURNEY</p>
          <h1>Learning Analytics 📊</h1>
          <p>A snapshot of the progress you've made on CodeQuest.</p>
        </header>

        <section className="analytics-summary">
          <article><span>Total XP</span><strong>{xp.toLocaleString()}</strong><small>Experience points earned</small></article>
          <article><span>Current level</span><strong>{level}</strong><small>Keep earning XP to level up</small></article>
          <article><span>Total activities</span><strong>{totalActivities}</strong><small>Completed learning activities</small></article>
          <article><span>Best streak</span><strong>{profile?.bestStreak || 0} days</strong><small>Personal consistency record</small></article>
        </section>

        <section className="analytics-panel">
          <div className="analytics-panel-title">
            <div><h2>Activity breakdown</h2><p>Your completed activities by category</p></div>
            <span className="analytics-total">{totalActivities} total</span>
          </div>
          {categories.map((item) => (
            <div className="analytics-bar-row" key={item.label}>
              <div className="analytics-bar-label"><span>{item.icon} {item.label}</span><strong>{item.value}</strong></div>
              <div className="analytics-track"><div className="analytics-fill" style={{ width: `${(item.value / maxValue) * 100}%` }} /></div>
            </div>
          ))}
          {totalActivities === 0 && <p className="analytics-empty">Complete a lesson or challenge to see your activity breakdown.</p>}
        </section>

        <section className="analytics-panel analytics-insight">
          <h2>Progress insights</h2>
          <div className="analytics-insight-grid">
            <div><span>🎖️</span><strong>{profile?.unlockedBadges?.length || 0}</strong><p>Badges unlocked</p></div>
            <div><span>🔥</span><strong>{profile?.streak || 0} days</strong><p>Current learning streak</p></div>
            <div><span>❄️</span><strong>{profile?.streakFreezes ?? 0}</strong><p>Streak freezes available</p></div>
          </div>
        </section>

        <p className="analytics-footnote">These charts summarize the totals currently saved in your profile. CodeQuest does not yet store a daily activity history, so this page does not display a fabricated time-based trend.</p>
      </div>
    </main>
  );
}

export default Analytics;
