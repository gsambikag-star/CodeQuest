import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/auth";
import {
  ACHIEVEMENTS,
  getUserProfile,
} from "../services/userService";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Profile.css";

function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      if (!user?.uid) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getUserProfile(user.uid);
        if (active) setProfile(data);
      } catch (err) {
        console.error("Profile loading failed:", err);
        if (active) setError("Unable to load profile information.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProfile();
    return () => {
      active = false;
    };
  }, [user?.uid]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      setError("Unable to logout. Please try again.");
    }
  };

  if (loading) {
    return <p className="profile-loading">Loading your CodeQuest profile...</p>;
  }

  const xp = profile?.xp || 0;
  const level = profile?.level || Math.floor(xp / 100) + 1;
  const xpProgress = xp % 100;
  const unlocked = profile?.unlockedBadges || [];
  const completedLessons = profile?.completedLessons || [];
  const completedQuizzes = profile?.completedQuizzes || [];
  const completedCodingProblems = profile?.completedCodingProblems || [];
  const completedBossBattles = profile?.completedBossBattles || [];
  const streak = profile?.streak || 0;
  const bestStreak = profile?.bestStreak || 0;
  const streakFreezes = profile?.streakFreezes ?? 1;

  const createdDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString()
    : "Not available";

  return (
    <div className="profile-page">
      <div className="profile-dashboard">
        <section className="profile-hero">
          <div className="profile-avatar">
            {(profile?.username || user?.email || "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="profile-eyebrow">CODEQUEST PLAYER PROFILE</p>
            <h1>{profile?.username || "CodeQuest Player"}</h1>
            <p className="profile-subtitle">{user?.email}</p>
            <span className="profile-level">🏆 Level {level}</span>
          </div>
        </section>

        <section className="profile-xp">
          <div className="profile-section-heading">
            <div>
              <h2>Experience Points</h2>
              <p>Keep learning to reach your next level.</p>
            </div>
            <strong>{xp} XP</strong>
          </div>
          <div className="profile-xp-bar">
            <div className="profile-xp-fill" style={{ width: `${xpProgress}%` }} />
          </div>
          <div className="profile-xp-foot">
            <span>Level {level}</span>
            <span>{xpProgress}/100 XP to next level</span>
          </div>
        </section>

        <section className="profile-stats-grid">
          <div className="profile-stat-card">
            <span className="profile-stat-icon">🔥</span>
            <strong>{streak} days</strong>
            <span>Current streak</span>
          </div>
          <div className="profile-stat-card">
            <span className="profile-stat-icon">🏆</span>
            <strong>{bestStreak} days</strong>
            <span>Best streak</span>
          </div>
          <div className="profile-stat-card">
            <span className="profile-stat-icon">❄️</span>
            <strong>{streakFreezes}</strong>
            <span>Streak freezes</span>
          </div>
          <div className="profile-stat-card">
            <span className="profile-stat-icon">🎖️</span>
            <strong>{unlocked.length}/{ACHIEVEMENTS.length}</strong>
            <span>Badges unlocked</span>
          </div>
        </section>

        <section className="profile-freeze-note">
          <strong>❄️ How Streak Freeze works</strong>
          <p>
            You start with one freeze. If you miss exactly one day, CodeQuest
            automatically uses it to protect your current streak. Your streak
            updates when you complete another activity.
          </p>
        </section>

        <section className="profile-achievements">
          <div className="profile-section-heading">
            <div>
              <h2>Achievement Badges</h2>
              <p>Unlock badges by reaching learning milestones.</p>
            </div>
          </div>
          <div className="achievement-grid">
            {ACHIEVEMENTS.map((badge) => {
              const isUnlocked = unlocked.includes(badge.id);
              return (
                <div
                  className={`achievement-card ${isUnlocked ? "unlocked" : "locked"}`}
                  key={badge.id}
                >
                  <span className="achievement-icon">{isUnlocked ? badge.icon : "🔒"}</span>
                  <strong>{badge.name}</strong>
                  <p>{badge.description}</p>
                  <span className="achievement-status">
                    {isUnlocked ? "Unlocked" : "Locked"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="profile-details-grid">
          <div className="profile-detail"><span>Username</span><strong>{profile?.username || "Not available"}</strong></div>
          <div className="profile-detail"><span>Email address</span><strong>{user?.email || "Not available"}</strong></div>
          <div className="profile-detail"><span>Lessons completed</span><strong>{completedLessons.length}</strong></div>
          <div className="profile-detail"><span>Quizzes completed</span><strong>{completedQuizzes.length}</strong></div>
          <div className="profile-detail"><span>Coding problems solved</span><strong>{completedCodingProblems.length}</strong></div>
          <div className="profile-detail"><span>Boss battles won</span><strong>{completedBossBattles.length}</strong></div>
          <div className="profile-detail"><span>Account created</span><strong>{createdDate}</strong></div>
        </section>

        {error && <p className="profile-error">{error}</p>}
        <button className="profile-logout" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Profile;
