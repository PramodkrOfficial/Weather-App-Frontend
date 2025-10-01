import React, {useState, useEffect} from "react";
import { authService } from "../services/authService";

// const Navigation = ({ user, onLogout }) => {
//   const handleLogout = () => {
//     authService.logout();
//     onLogout();
//   };

//   return (
//     <nav className="navigation">
//       <div className="nav-brand">
//         <h1>🌤️ Weather App</h1>
//         <span>Jamie's Outdoor Companion</span>
//       </div>
//       {user && (
//         <div className="nav-user">
//           <span>Welcome, {user}!</span>
//           <button onClick={handleLogout} className="logout-btn">
//             Logout
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// Animated Navigation Component
const Navigation = ({ user, onLogout }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleLogout = () => {
    authService.logout();
    onLogout();
  };

  return (
    <nav className={`navigation ${isVisible ? 'nav-enter' : ''}`}>
      <div className="nav-brand">
        <div className="brand-content">
          <h1 className="brand-title">🌤️ Weather App</h1>
          <span className="brand-subtitle">Jamie's Outdoor Companion</span>
        </div>
      </div>
      {user && (
        <div className="nav-user">
          <span className="welcome-text">Welcome, {user}!</span>
          <button onClick={handleLogout} className="logout-btn">
            <span>Logout</span>
            <div className="btn-ripple"></div>
          </button>
        </div>
      )}
    </nav>
  );
};




export default Navigation;



