
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";

// Temporary page component
function PlaceholderPage({ title, description }) {
  return (
    <div style={{
      textAlign: "center",
      padding: "100px 20px",
      minHeight: "80vh"
    }}>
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

        <Route path="/" element={<Home />} />

        <Route
          path="/register"
          element={
            <PlaceholderPage
              title="Join CodeQuest"
              description="Create your account and begin your coding adventure."
            />
          }
        />

        <Route
          path="/login"
          element={
            <PlaceholderPage
              title="Welcome Back!"
              description="Login to continue your coding journey."
            />
          }
        />

        <Route
          path="/learning"
          element={
            <PlaceholderPage
              title="Learning Paths"
              description="Explore Python, Java, C and JavaScript."
            />
          }
        />

        <Route
          path="/challenges"
          element={
            <PlaceholderPage
              title="Coding Challenges"
              description="Test your programming skills."
            />
          }
        />

        <Route
          path="/leaderboard"
          element={
            <PlaceholderPage
              title="Leaderboard"
              description="See how you rank against other learners."
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
