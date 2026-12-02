
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/auth";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logoutUser();
      closeMenu();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        <span className="logo-icon">⌘</span>
        CodeQuest
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-menu ${menuOpen ? "active" : ""}`}>
        <div className="nav-links">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/learning" onClick={closeMenu}>Learning Paths</Link>
          <Link to="/challenges" onClick={closeMenu}>Challenges</Link>
          <Link to="/leaderboard" onClick={closeMenu}>Leaderboard</Link>
          <Link to="/analytics" onClick={closeMenu}>Analytics</Link>
          <Link to="/ai-mentor" onClick={closeMenu}>AI Mentor</Link>
        </div>

        <div className="nav-buttons">
          {user ? (
            <>
              <Link
                to="/profile"
                className="login-btn"
                onClick={closeMenu}
              >
                Profile
              </Link>

              <button
                className="signup-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="login-btn"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="signup-btn"
                onClick={closeMenu}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
