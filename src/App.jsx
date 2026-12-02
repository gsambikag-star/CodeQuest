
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
import Leaderboard from "./pages/Leaderboard";
import Analytics from "./pages/Analytics";
import AIMentor from "./pages/AIMentor";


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
              <Leaderboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ai-mentor"
          element={
            <ProtectedRoute>
              <AIMentor />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
