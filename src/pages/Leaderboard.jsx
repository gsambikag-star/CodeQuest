import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getLeaderboard,
  getUserProfile,
  syncLeaderboardEntry,
} from "../services/userService";
import "./Leaderboard.css";

function Leaderboard() {
  const { user } = useAuth();
  const [entries, setEntries] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");

  const loadLeaderboard = useCallback(async () => {
    if (!user?.uid) return;
    setLoading(true);
    setError("");
    try {
      const [rows, ownProfile] = await Promise.all([
        getLeaderboard(100),
        getUserProfile(user.uid),
      ]);
      setEntries(rows);
      setProfile(ownProfile);
    } catch (err) {
      console.error("Leaderboard loading failed:", err);
      setError("Could not load the leaderboard. Check your Firestore rules and try again.");
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  const ownEntry = useMemo(
    () => entries.find((entry) => entry.uid === user?.uid),
    [entries, user?.uid]
  );
  const ownRank = ownEntry ? entries.findIndex((entry) => entry.uid === user.uid) + 1 : null;

  const handleSync = async () => {
    setSyncing(true);
    setError("");
    try {
      await syncLeaderboardEntry(user.uid);
      await loadLeaderboard();
    } catch (err) {
      console.error("Leaderboard sync failed:", err);
      setError("Your score could not be synced. Please check the Firestore rules.");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <main className="leaderboard-page">
      <div className="leaderboard-shell">
        <header className="leaderboard-header">
          <p className="leaderboard-eyebrow">CODEQUEST ARENA</p>
          <h1>Global Leaderboard 🏆</h1>
          <p>See how learners across CodeQuest are progressing.</p>
        </header>

        <section className="leaderboard-you">
          <div>
            <span className="leaderboard-small-label">YOUR CURRENT POSITION</span>
            <strong>{ownRank ? `#${ownRank}` : "Not ranked yet"}</strong>
            <span>{profile?.username || "Your profile"} · {Number(profile?.xp || 0)} XP</span>
          </div>
          <button onClick={handleSync} disabled={syncing}>
            {syncing ? "Syncing..." : "Sync my score"}
          </button>
        </section>

        {error && <p className="leaderboard-error">{error}</p>}

        <section className="leaderboard-panel">
          <div className="leaderboard-panel-heading">
            <div>
              <h2>Top learners</h2>
              <p>Ranked by total experience points</p>
            </div>
            <button className="leaderboard-refresh" onClick={loadLeaderboard} disabled={loading}>
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="leaderboard-message">Loading leaderboard...</p>
          ) : entries.length === 0 ? (
            <div className="leaderboard-empty">
              <span>🌱</span>
              <h3>Your leaderboard starts here</h3>
              <p>Complete a lesson or challenge to publish your score.</p>
            </div>
          ) : (
            <div className="leaderboard-table-wrap">
              <table className="leaderboard-table">
                <thead>
                  <tr><th>Rank</th><th>Learner</th><th>Level</th><th>XP</th></tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => (
                    <tr key={entry.id} className={entry.uid === user.uid ? "current-user-row" : ""}>
                      <td><span className={`leaderboard-rank rank-${index + 1}`}>{index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}</span></td>
                      <td>
                        <div className="leaderboard-player">
                          <span className="leaderboard-avatar">{(entry.username || "L").charAt(0).toUpperCase()}</span>
                          <strong>{entry.username || "Learner"}{entry.uid === user.uid ? " (You)" : ""}</strong>
                        </div>
                      </td>
                      <td>Level {Number(entry.level || 1)}</td>
                      <td><strong>{Number(entry.xp || 0).toLocaleString()} XP</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!loading && entries.length > 0 && !ownEntry && (
            <p className="leaderboard-note">Your score is not in the current top 100 yet. Use “Sync my score” if this is an older account.</p>
          )}
        </section>
      </div>
    </main>
  );
}

export default Leaderboard;
