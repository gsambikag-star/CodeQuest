
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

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
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn" onClick={closeMenu}>
            Login
          </Link>

          <Link to="/register" className="signup-btn" onClick={closeMenu}>
            Sign Up
          </Link>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;
