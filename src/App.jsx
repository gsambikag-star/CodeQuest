
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import Learning from "./pages/Learning";
import Challenges from "./pages/Challenges";
import QuizChallenges from "./pages/QuizChallenges";
import CodingProblems from "./pages/CodingProblems";
import BossBattles from "./pages/BossBattles";


// Temporary page component
function PlaceholderPage({ title, description }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "100px 20px",
        minHeight: "80vh"
      }}
    >
      <h1 style={{ color: "#a78bfa", fontSize: "36px" }}>
        {title}
      </h1>

      <p style={{ color: "#aaa8bc", marginTop: "20px" }}>
        {description}
      </p>

      <p style={{ color: "#8b5cf6", marginTop: "15px" }}>
        🚀 Coming Soon!
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected routes */}
        <Route
          path="/learning"
          element={
            <ProtectedRoute>
              <Learning />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
  path="/challenges"
  element={
    <ProtectedRoute>
      <Challenges />
    </ProtectedRoute>
  }
/>
<Route
  path="/challenges/quiz"
  element={
    <ProtectedRoute>
      <QuizChallenges />
    </ProtectedRoute>
  }
/>
<Route
  path="/challenges/coding"
  element={
    <ProtectedRoute>
      <CodingProblems />
    </ProtectedRoute>
  }
/>
        <Route
          path="/challenges/boss"
          element={
            <ProtectedRoute>
              <BossBattles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute>
              <PlaceholderPage
                title="Leaderboard"
                description="See how you rank against other learners."
              />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
