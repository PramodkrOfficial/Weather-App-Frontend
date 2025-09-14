import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Weather from "./components/Weather";
import Navigation from "./components/Navigation";
import { isAuthenticated, getUserFromToken } from "./utils/auth";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login"); // 'login' or 'signup'
  const [showSignupSuccess, setShowSignupSuccess] = useState(false);

  useEffect(() => {
    // Check if user is already authenticated
    if (isAuthenticated()) {
      setUser(getUserFromToken());
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData.username);
  };

  const handleSignup = () => {
    setShowSignupSuccess(true);
    setTimeout(() => {
      setShowSignupSuccess(false);
      setAuthMode("login");
    }, 2000);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (user) {
    return (
      <div className="App">
        <Navigation user={user} onLogout={handleLogout} />
        <main>
          <Weather user={user} />
        </main>
      </div>
    );
  }

  return (
    <div className="App">
      {showSignupSuccess && (
        <div className="success-message">
          <p>Account created successfully! Please sign in.</p>
        </div>
      )}

      {authMode === "login" ? (
        <Login
          onLogin={handleLogin}
          onSwitchToSignup={() => setAuthMode("signup")}
        />
      ) : (
        <Signup
          onSignup={handleSignup}
          onSwitchToLogin={() => setAuthMode("login")}
        />
      )}
    </div>
  );
}

export default App;
