
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/auth";
import { getUserProfile } from "../services/userService";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Profile.css";

function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch profile information from Firestore
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.uid) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const data = await getUserProfile(user.uid);

        setProfile(data);
      } catch (err) {
        console.error("Profile loading failed:", err);
        setError("Unable to load profile information.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.uid]);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      setError("Unable to logout. Please try again.");
    }
  };

  // Account creation date
  const createdDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString()
    : "Not available";

  // Calculate XP progress within the current 100 XP interval
  const xp = profile?.xp ?? 0;
  const xpProgress = Math.min(xp % 100, 100);

  if (loading) {
    return (
      <p style={{ textAlign: "center", padding: "50px", color: "white" }}>
        Loading profile...
      </p>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-card">

        {/* Profile Avatar */}
        <div className="profile-avatar">
          {(profile?.username || user?.email || "U")
            .charAt(0)
            .toUpperCase()}
        </div>

        {/* Profile Heading */}
        <h1>{profile?.username || "CodeQuest Player"}</h1>

        <p className="profile-subtitle">
          Your CodeQuest player profile
        </p>

        {/* Level Badge */}
        <div className="profile-level">
          🏆 Level {profile?.level ?? 1}
        </div>

        {/* XP Progress Section */}
        <div className="profile-xp">

          <div className="profile-xp-header">
            <span>Experience Points</span>
            <span>{xp} XP</span>
          </div>

          <div className="profile-xp-bar">
            <div
              className="profile-xp-fill"
              style={{
                width: `${xpProgress}%`
              }}
            />
          </div>

          <p style={{
            color: "#aaa8bc",
            fontSize: "12px",
            marginTop: "10px"
          }}>
            {xpProgress} / 100 XP progress
          </p>

        </div>

        {/* Profile Details */}
        <div className="profile-details">

          <div className="profile-item">
            <span>Username</span>
            <p>{profile?.username || "Not available"}</p>
          </div>

          <div className="profile-item">
            <span>Email Address</span>
            <p>{user?.email || "Not available"}</p>
          </div>

          <div className="profile-item">
            <span>Experience Points</span>
            <p>{xp} XP</p>
          </div>

          <div className="profile-item">
            <span>Current Level</span>
            <p>Level {profile?.level ?? 1}</p>
          </div>

          <div className="profile-item">
            <span>Account Created</span>
            <p>{createdDate}</p>
          </div>

          <div className="profile-item">
            <span>User ID</span>
            <p>{user?.uid || "Not available"}</p>
          </div>

        </div>

        {/* Error Message */}
        {error && (
          <p style={{ color: "#f87171", marginTop: "15px" }}>
            {error}
          </p>
        )}

        {/* Logout Button */}
        <button onClick={handleLogout}>
          Logout
        </button>

      </div>
    </div>
  );
}

export default Profile;