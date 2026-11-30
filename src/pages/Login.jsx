
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, resetPassword } from "../services/auth";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await loginUser(email, password);

      navigate("/");
    } catch (err) {
      if (err.code === "auth/invalid-credential") {
        setError("Incorrect email or password.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle Forgot Password
  const handleForgotPassword = async () => {
    const resetEmail = prompt("Enter your registered email address:");

    if (!resetEmail) return;

    try {
      await resetPassword(resetEmail.trim());

      alert("Password reset email sent! Please check your inbox.");
    } catch (error) {
      console.error(error);
      alert("Unable to send reset email: " + error.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome Back! 👋</h1>
        <p>Continue your coding journey with CodeQuest.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Logging In..." : "Login"}
          </button>

          <p
            onClick={handleForgotPassword}
            style={{
              color: "#a78bfa",
              cursor: "pointer",
              textAlign: "right",
              marginTop: "12px"
            }}
          >
            Forgot Password?
          </p>
        </form>

        <p className="login-register">
          Don't have an account?{" "}
          <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
