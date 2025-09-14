import React from "react";
import { authService } from "../services/authService";

const Navigation = ({ user, onLogout }) => {
  const handleLogout = () => {
    authService.logout();
    onLogout();
  };

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <h1>🌤️ Weather App</h1>
        <span>Jamie's Outdoor Companion</span>
      </div>
      {user && (
        <div className="nav-user">
          <span>Welcome, {user}!</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
