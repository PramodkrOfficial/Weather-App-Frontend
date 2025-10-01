import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Weather from "./components/Weather";
import Navigation from "./components/Navigation";
import { isAuthenticated, getUserFromToken } from "./utils/auth";
import "./App.css";
import "./Weather.css";



function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login"); // 'login' or 'signup'
  const [showSignupSuccess, setShowSignupSuccess] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [appInitialized, setAppInitialized] = useState(false);

  // 🔆 Dark mode state (global for the whole app)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Apply theme to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    const initializeApp = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (isAuthenticated()) {
        setUser(getUserFromToken());
      }

      setIsLoading(false);
      setTimeout(() => setAppInitialized(true), 100);
    };

    initializeApp();
  }, []);

  const handleLogin = (userData) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setUser(userData.username);
      setIsTransitioning(false);
    }, 600);
  };

  const handleSignup = () => {
    setShowSignupSuccess(true);
    setTimeout(() => {
      setShowSignupSuccess(false);
      setIsTransitioning(true);
      setTimeout(() => {
        setAuthMode("login");
        setIsTransitioning(false);
      }, 300);
    }, 2500);
  };

  const handleLogout = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setUser(null);
      setAuthMode("login");
      setIsTransitioning(false);
    }, 400);
  };

  const switchAuthMode = (mode) => {
    if (authMode === mode) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setAuthMode(mode);
      setIsTransitioning(false);
    }, 300);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Initial loading screen
  if (isLoading) {
    return (
      <div className="app-loading">
        <div className="loading-container">
          <div className="app-logo">
            <span className="logo-icon">🌤️</span>
            <span className="logo-text">Weather App</span>
          </div>
          <div className="loading-animation">
            <div className="loading-bar">
              <div className="loading-progress"></div>
            </div>
            <p className="loading-text">
              Initializing your weather companion...
            </p>
          </div>
        </div>

        <style>{`
          .app-loading {
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 10000;
            animation: loadingFadeIn 0.5s ease-out;
          }

          .loading-container {
            text-align: center;
            color: white;
          }

          .app-logo {
            margin-bottom: 3rem;
            animation: logoEntrance 1s ease-out;
          }

          .logo-icon {
            font-size: 4rem;
            display: block;
            margin-bottom: 1rem;
            animation: iconSpin 2s ease-in-out infinite;
          }

          .logo-text {
            font-size: 2rem;
            font-weight: 700;
            letter-spacing: 2px;
            text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
          }

          .loading-animation {
            max-width: 300px;
          }

          .loading-bar {
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 2px;
            overflow: hidden;
            margin-bottom: 1rem;
          }

          .loading-progress {
            height: 100%;
            background: linear-gradient(90deg, #fff, rgba(255, 255, 255, 0.8));
            border-radius: 2px;
            animation: progressLoad 2s ease-out;
          }

          .loading-text {
            font-size: 1rem;
            opacity: 0.9;
            animation: textPulse 2s ease-in-out infinite;
          }

          @keyframes loadingFadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes logoEntrance {
            from {
              opacity: 0;
              transform: translateY(-30px) scale(0.8);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes iconSpin {
            0%,
            100% {
              transform: rotate(-5deg) scale(1);
            }
            50% {
              transform: rotate(5deg) scale(1.1);
            }
          }

          @keyframes progressLoad {
            from {
              width: 0%;
            }
            to {
              width: 100%;
            }
          }

          @keyframes textPulse {
            0%,
            100% {
              opacity: 0.7;
            }
            50% {
              opacity: 1;
            }
          }
        `}</style>
      </div>
    );
  }

  // Authenticated user view
   if (user) {
     return (
       <div
         className={`App app-authenticated ${
           appInitialized ? "app-enter" : ""
         }`}
       >
         <Navigation user={user} onLogout={handleLogout} />

         {/* Theme toggle button */}
         <button
           onClick={toggleDarkMode}
           className="theme-toggle-btn"
           aria-label={
             isDarkMode ? "Switch to light mode" : "Switch to dark mode"
           }
         >
           {isDarkMode ? "☀️" : "🌙"}
         </button>

         <main className="main-content">
           <Weather user={user} />
         </main>

         {isTransitioning && (
           <div className="page-transition-overlay">
             <div className="transition-content">
               <div className="transition-icon">🌤️</div>
               <div className="transition-text">Signing out...</div>
             </div>
           </div>
         )}

         <style>{`
          /* ... your existing authenticated styles ... */

          /* Theme toggle button */
          .theme-toggle-btn {
            position: fixed;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            z-index: 1000;
            width: 44px;
            height: 44px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            backdrop-filter: blur(10px);
            background: rgba(255,255,255,0.1);
            transition: all 0.2s ease;
          }
          .theme-toggle-btn:hover {
            background: rgba(255,255,255,0.2);
            transform: scale(1.1);
          }
          body.dark-mode .theme-toggle-btn {
            background: rgba(0,0,0,0.2);
            color: #ffe066;
          }
          body.dark-mode .theme-toggle-btn:hover {
            background: rgba(0,0,0,0.3);
          }

          /* Example: global dark mode styles (add these to your CSS) */
          body.dark-mode {
            background: #232536 !important;
            color: #ededed !important;
          }
          body.dark-mode .app-authenticated,
          body.dark-mode .app-auth {
            background: linear-gradient(135deg, #232536 0%, #181825 100%) !important;
            color: #ededed !important;
          }
          body.dark-mode .main-content {
            background: none !important;
            color: inherit !important;
          }
        `}</style>
       </div>
     );
   }

  // Authentication view
  return (
    <div className={`App app-auth ${appInitialized ? "app-enter" : ""}`}>
      {/* Success Message */}
      {showSignupSuccess && (
        <div className="success-message-overlay">
          <div className="success-message">
            <div className="success-icon">✨</div>
            <div className="success-content">
              <h3>Welcome aboard!</h3>
              <p>Account created successfully! Please sign in to continue.</p>
            </div>
            <div className="success-animation">
              <div className="success-particles">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className={`particle particle-${i + 1}`}>
                    ⭐
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Auth Form Container */}
      <div
        className={`auth-container ${isTransitioning ? "transitioning" : ""}`}
      >
        {authMode === "login" ? (
          <Login
            onLogin={handleLogin}
            onSwitchToSignup={() => switchAuthMode("signup")}
          />
        ) : (
          <Signup
            onSignup={handleSignup}
            onSwitchToLogin={() => switchAuthMode("login")}
          />
        )}
      </div>

      {/* Page transition overlay for auth mode switching */}
      {isTransitioning && !showSignupSuccess && (
        <div className="auth-transition-overlay">
          <div className="auth-transition-content">
            <div className="auth-transition-spinner"></div>
            <div className="auth-transition-text">
              {authMode === "login"
                ? "Switching to sign up..."
                : "Switching to sign in..."}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .app-auth {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
          opacity: 0;
          transform: scale(0.95);
          transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .app-auth.app-enter {
          opacity: 1;
          transform: scale(1);
        }

        /* Success Message Styles */
        .success-message-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          animation: successOverlayEnter 0.4s ease-out;
        }

        .success-message {
          background: linear-gradient(135deg, #00b894, #00cec9);
          color: white;
          padding: 3rem 2rem;
          border-radius: 20px;
          text-align: center;
          position: relative;
          box-shadow: 0 25px 60px rgba(0, 184, 148, 0.4);
          max-width: 400px;
          width: 90%;
          animation: successMessageEnter 0.6s cubic-bezier(0.23, 1, 0.32, 1);
          overflow: hidden;
        }

        .success-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          animation: successIconSpin 0.8s ease-out;
        }

        .success-content h3 {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          animation: slideInFromTop 0.6s ease-out 0.2s both;
        }

        .success-content p {
          font-size: 1rem;
          opacity: 0.95;
          line-height: 1.6;
          animation: slideInFromTop 0.6s ease-out 0.4s both;
        }

        .success-animation {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .success-particles {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .particle {
          position: absolute;
          font-size: 1rem;
          animation: particleFloat 3s ease-out infinite;
        }

        .particle-1 {
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }
        .particle-2 {
          top: 30%;
          right: 15%;
          animation-delay: 0.2s;
        }
        .particle-3 {
          top: 60%;
          left: 20%;
          animation-delay: 0.4s;
        }
        .particle-4 {
          top: 70%;
          right: 10%;
          animation-delay: 0.6s;
        }
        .particle-5 {
          top: 40%;
          left: 5%;
          animation-delay: 0.8s;
        }
        .particle-6 {
          top: 50%;
          right: 5%;
          animation-delay: 1s;
        }

        /* Auth Container Styles */
        .auth-container {
          transition: all 0.4s ease;
          opacity: 1;
        }

        .auth-container.transitioning {
          opacity: 0;
          transform: scale(0.95);
          filter: blur(2px);
        }

        .auth-transition-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(102, 126, 234, 0.9);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: authOverlayEnter 0.3s ease-out;
        }

        .auth-transition-content {
          text-align: center;
          color: white;
        }

        .auth-transition-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top: 3px solid white;
          border-radius: 50%;
          margin: 0 auto 1rem;
          animation: spin 1s linear infinite;
        }

        .auth-transition-text {
          font-size: 1rem;
          font-weight: 500;
          opacity: 0.9;
        }

        /* Keyframe Animations */
        @keyframes successOverlayEnter {
          from {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          to {
            opacity: 1;
            backdrop-filter: blur(5px);
          }
        }

        @keyframes successMessageEnter {
          from {
            opacity: 0;
            transform: scale(0.7) translateY(30px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes successIconSpin {
          from {
            opacity: 0;
            transform: rotate(-180deg) scale(0.5);
          }
          to {
            opacity: 1;
            transform: rotate(0deg) scale(1);
          }
        }

        @keyframes slideInFromTop {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes particleFloat {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.5);
          }
          20% {
            opacity: 1;
            transform: translateY(-5px) scale(1);
          }
          80% {
            opacity: 1;
            transform: translateY(-15px) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-25px) scale(0.5);
          }
        }

        @keyframes authOverlayEnter {
          from {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          to {
            opacity: 1;
            backdrop-filter: blur(5px);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .success-message {
            padding: 2rem 1.5rem;
            margin: 1rem;
          }

          .success-content h3 {
            font-size: 1.5rem;
          }

          .success-icon {
            font-size: 2.5rem;
          }
        }

        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          .app-auth,
          .app-authenticated,
          .auth-container,
          .success-message,
          .main-content {
            animation: none !important;
            transition-duration: 0.1s !important;
          }

          .particle,
          .success-icon,
          .transition-icon {
            animation: none !important;
          }
        }

        /* High contrast mode support */
        @media (prefers-contrast: high) {
          .success-message {
            border: 2px solid white;
          }

          .page-transition-overlay,
          .auth-transition-overlay {
            border: 2px solid white;
          }
        }
      `}</style>
    </div>
  );
}


// function App() {
//   const [user, setUser] = useState(null);
//   const [authMode, setAuthMode] = useState("login"); // 'login' or 'signup'
//   const [showSignupSuccess, setShowSignupSuccess] = useState(false);
//   const [isTransitioning, setIsTransitioning] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);
//   const [appInitialized, setAppInitialized] = useState(false);

//   useEffect(() => {
//     // Simulate initial app loading with animation
//     const initializeApp = async () => {
//       setIsLoading(true);

//       // Check if user is already authenticated
//       await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate loading time

//       if (isAuthenticated()) {
//         setUser(getUserFromToken());
//       }

//       setIsLoading(false);

//       // Trigger app entrance animation
//       setTimeout(() => {
//         setAppInitialized(true);
//       }, 100);
//     };

//     initializeApp();
//   }, []);

//   const handleLogin = (userData) => {
//     setIsTransitioning(true);

//     // Smooth transition to authenticated state
//     setTimeout(() => {
//       setUser(userData.username);
//       setIsTransitioning(false);
//     }, 600);
//   };

//   const handleSignup = () => {
//     setShowSignupSuccess(true);

//     // Auto-hide success message and switch to login
//     setTimeout(() => {
//       setShowSignupSuccess(false);
//       setIsTransitioning(true);

//       setTimeout(() => {
//         setAuthMode("login");
//         setIsTransitioning(false);
//       }, 300);
//     }, 2500);
//   };

//   const handleLogout = () => {
//     setIsTransitioning(true);

//     // Smooth transition to unauthenticated state
//     setTimeout(() => {
//       setUser(null);
//       setAuthMode("login");
//       setIsTransitioning(false);
//     }, 400);
//   };

//   const switchAuthMode = (mode) => {
//     if (authMode === mode) return;

//     setIsTransitioning(true);

//     setTimeout(() => {
//       setAuthMode(mode);
//       setIsTransitioning(false);
//     }, 300);
//   };

//   // Initial loading screen
//   if (isLoading) {
//     return (
//       <div className="app-loading">
//         <div className="loading-container">
//           <div className="app-logo">
//             <span className="logo-icon">🌤️</span>
//             <span className="logo-text">Weather App</span>
//           </div>
//           <div className="loading-animation">
//             <div className="loading-bar">
//               <div className="loading-progress"></div>
//             </div>
//             <p className="loading-text">
//               Initializing your weather companion...
//             </p>
//           </div>
//         </div>

//         <style>{`
//           .app-loading {
//             min-height: 100vh;
//             background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             position: fixed;
//             top: 0;
//             left: 0;
//             width: 100%;
//             z-index: 10000;
//             animation: loadingFadeIn 0.5s ease-out;
//           }

//           .loading-container {
//             text-align: center;
//             color: white;
//           }

//           .app-logo {
//             margin-bottom: 3rem;
//             animation: logoEntrance 1s ease-out;
//           }

//           .logo-icon {
//             font-size: 4rem;
//             display: block;
//             margin-bottom: 1rem;
//             animation: iconSpin 2s ease-in-out infinite;
//           }

//           .logo-text {
//             font-size: 2rem;
//             font-weight: 700;
//             letter-spacing: 2px;
//             text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
//           }

//           .loading-animation {
//             max-width: 300px;
//           }

//           .loading-bar {
//             width: 100%;
//             height: 4px;
//             background: rgba(255, 255, 255, 0.3);
//             border-radius: 2px;
//             overflow: hidden;
//             margin-bottom: 1rem;
//           }

//           .loading-progress {
//             height: 100%;
//             background: linear-gradient(90deg, #fff, rgba(255, 255, 255, 0.8));
//             border-radius: 2px;
//             animation: progressLoad 2s ease-out;
//           }

//           .loading-text {
//             font-size: 1rem;
//             opacity: 0.9;
//             animation: textPulse 2s ease-in-out infinite;
//           }

//           @keyframes loadingFadeIn {
//             from {
//               opacity: 0;
//             }
//             to {
//               opacity: 1;
//             }
//           }

//           @keyframes logoEntrance {
//             from {
//               opacity: 0;
//               transform: translateY(-30px) scale(0.8);
//             }
//             to {
//               opacity: 1;
//               transform: translateY(0) scale(1);
//             }
//           }

//           @keyframes iconSpin {
//             0%,
//             100% {
//               transform: rotate(-5deg) scale(1);
//             }
//             50% {
//               transform: rotate(5deg) scale(1.1);
//             }
//           }

//           @keyframes progressLoad {
//             from {
//               width: 0%;
//             }
//             to {
//               width: 100%;
//             }
//           }

//           @keyframes textPulse {
//             0%,
//             100% {
//               opacity: 0.7;
//             }
//             50% {
//               opacity: 1;
//             }
//           }
//         `}</style>
//       </div>
//     );
//   }

//   // Authenticated user view
//   if (user) {
//     return (
//       <div
//         className={`App app-authenticated ${appInitialized ? "app-enter" : ""}`}
//       >
//         <Navigation user={user} onLogout={handleLogout} />
//         <main className="main-content">
//           <Weather user={user} />
//         </main>

//         {/* Page transition overlay */}
//         {isTransitioning && (
//           <div className="page-transition-overlay">
//             <div className="transition-content">
//               <div className="transition-icon">🌤️</div>
//               <div className="transition-text">Signing out...</div>
//             </div>
//           </div>
//         )}

//         <style>{`
//           .app-authenticated {
//             min-height: 100vh;
//             background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//             opacity: 0;
//             transform: scale(0.95);
//             transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
//           }

//           .app-authenticated.app-enter {
//             opacity: 1;
//             transform: scale(1);
//           }

//           .main-content {
//             opacity: 0;
//             transform: translateY(20px);
//             animation: mainContentEnter 0.8s ease-out 0.3s forwards;
//           }

//           @keyframes mainContentEnter {
//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }

//           .page-transition-overlay {
//             position: fixed;
//             top: 0;
//             left: 0;
//             width: 100%;
//             height: 100%;
//             background: linear-gradient(
//               135deg,
//               rgba(102, 126, 234, 0.95) 0%,
//               rgba(118, 75, 162, 0.95) 100%
//             );
//             backdrop-filter: blur(10px);
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             z-index: 9999;
//             animation: overlayEnter 0.4s ease-out;
//           }

//           .transition-content {
//             text-align: center;
//             color: white;
//           }

//           .transition-icon {
//             font-size: 3rem;
//             margin-bottom: 1rem;
//             animation: iconFloat 1s ease-in-out infinite;
//           }

//           .transition-text {
//             font-size: 1.2rem;
//             font-weight: 600;
//             opacity: 0.9;
//           }

//           @keyframes overlayEnter {
//             from {
//               opacity: 0;
//               backdrop-filter: blur(0px);
//             }
//             to {
//               opacity: 1;
//               backdrop-filter: blur(10px);
//             }
//           }

//           @keyframes iconFloat {
//             0%,
//             100% {
//               transform: translateY(0px);
//             }
//             50% {
//               transform: translateY(-10px);
//             }
//           }
//         `}</style>
//       </div>
//     );
//   }

//   // Authentication view
//   return (
//     <div className={`App app-auth ${appInitialized ? "app-enter" : ""}`}>
//       {/* Success Message */}
//       {showSignupSuccess && (
//         <div className="success-message-overlay">
//           <div className="success-message">
//             <div className="success-icon">✨</div>
//             <div className="success-content">
//               <h3>Welcome aboard!</h3>
//               <p>Account created successfully! Please sign in to continue.</p>
//             </div>
//             <div className="success-animation">
//               <div className="success-particles">
//                 {[...Array(6)].map((_, i) => (
//                   <div key={i} className={`particle particle-${i + 1}`}>
//                     ⭐
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Auth Form Container */}
//       <div
//         className={`auth-container ${isTransitioning ? "transitioning" : ""}`}
//       >
//         {authMode === "login" ? (
//           <Login
//             onLogin={handleLogin}
//             onSwitchToSignup={() => switchAuthMode("signup")}
//           />
//         ) : (
//           <Signup
//             onSignup={handleSignup}
//             onSwitchToLogin={() => switchAuthMode("login")}
//           />
//         )}
//       </div>

//       {/* Page transition overlay for auth mode switching */}
//       {isTransitioning && !showSignupSuccess && (
//         <div className="auth-transition-overlay">
//           <div className="auth-transition-content">
//             <div className="auth-transition-spinner"></div>
//             <div className="auth-transition-text">
//               {authMode === "login"
//                 ? "Switching to sign up..."
//                 : "Switching to sign in..."}
//             </div>
//           </div>
//         </div>
//       )}

//       <style>{`
//         .app-auth {
//           min-height: 100vh;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           position: relative;
//           opacity: 0;
//           transform: scale(0.95);
//           transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
//         }

//         .app-auth.app-enter {
//           opacity: 1;
//           transform: scale(1);
//         }

//         /* Success Message Styles */
//         .success-message-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.7);
//           backdrop-filter: blur(5px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 10000;
//           animation: successOverlayEnter 0.4s ease-out;
//         }

//         .success-message {
//           background: linear-gradient(135deg, #00b894, #00cec9);
//           color: white;
//           padding: 3rem 2rem;
//           border-radius: 20px;
//           text-align: center;
//           position: relative;
//           box-shadow: 0 25px 60px rgba(0, 184, 148, 0.4);
//           max-width: 400px;
//           width: 90%;
//           animation: successMessageEnter 0.6s cubic-bezier(0.23, 1, 0.32, 1);
//           overflow: hidden;
//         }

//         .success-icon {
//           font-size: 3rem;
//           margin-bottom: 1rem;
//           animation: successIconSpin 0.8s ease-out;
//         }

//         .success-content h3 {
//           font-size: 1.8rem;
//           font-weight: 700;
//           margin-bottom: 0.5rem;
//           animation: slideInFromTop 0.6s ease-out 0.2s both;
//         }

//         .success-content p {
//           font-size: 1rem;
//           opacity: 0.95;
//           line-height: 1.6;
//           animation: slideInFromTop 0.6s ease-out 0.4s both;
//         }

//         .success-animation {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           pointer-events: none;
//         }

//         .success-particles {
//           position: absolute;
//           width: 100%;
//           height: 100%;
//         }

//         .particle {
//           position: absolute;
//           font-size: 1rem;
//           animation: particleFloat 3s ease-out infinite;
//         }

//         .particle-1 {
//           top: 20%;
//           left: 10%;
//           animation-delay: 0s;
//         }
//         .particle-2 {
//           top: 30%;
//           right: 15%;
//           animation-delay: 0.2s;
//         }
//         .particle-3 {
//           top: 60%;
//           left: 20%;
//           animation-delay: 0.4s;
//         }
//         .particle-4 {
//           top: 70%;
//           right: 10%;
//           animation-delay: 0.6s;
//         }
//         .particle-5 {
//           top: 40%;
//           left: 5%;
//           animation-delay: 0.8s;
//         }
//         .particle-6 {
//           top: 50%;
//           right: 5%;
//           animation-delay: 1s;
//         }

//         /* Auth Container Styles */
//         .auth-container {
//           transition: all 0.4s ease;
//           opacity: 1;
//         }

//         .auth-container.transitioning {
//           opacity: 0;
//           transform: scale(0.95);
//           filter: blur(2px);
//         }

//         .auth-transition-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(102, 126, 234, 0.9);
//           backdrop-filter: blur(5px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 9999;
//           animation: authOverlayEnter 0.3s ease-out;
//         }

//         .auth-transition-content {
//           text-align: center;
//           color: white;
//         }

//         .auth-transition-spinner {
//           width: 40px;
//           height: 40px;
//           border: 3px solid rgba(255, 255, 255, 0.3);
//           border-top: 3px solid white;
//           border-radius: 50%;
//           margin: 0 auto 1rem;
//           animation: spin 1s linear infinite;
//         }

//         .auth-transition-text {
//           font-size: 1rem;
//           font-weight: 500;
//           opacity: 0.9;
//         }

//         /* Keyframe Animations */
//         @keyframes successOverlayEnter {
//           from {
//             opacity: 0;
//             backdrop-filter: blur(0px);
//           }
//           to {
//             opacity: 1;
//             backdrop-filter: blur(5px);
//           }
//         }

//         @keyframes successMessageEnter {
//           from {
//             opacity: 0;
//             transform: scale(0.7) translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1) translateY(0);
//           }
//         }

//         @keyframes successIconSpin {
//           from {
//             opacity: 0;
//             transform: rotate(-180deg) scale(0.5);
//           }
//           to {
//             opacity: 1;
//             transform: rotate(0deg) scale(1);
//           }
//         }

//         @keyframes slideInFromTop {
//           from {
//             opacity: 0;
//             transform: translateY(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes particleFloat {
//           0% {
//             opacity: 0;
//             transform: translateY(10px) scale(0.5);
//           }
//           20% {
//             opacity: 1;
//             transform: translateY(-5px) scale(1);
//           }
//           80% {
//             opacity: 1;
//             transform: translateY(-15px) scale(1);
//           }
//           100% {
//             opacity: 0;
//             transform: translateY(-25px) scale(0.5);
//           }
//         }

//         @keyframes authOverlayEnter {
//           from {
//             opacity: 0;
//             backdrop-filter: blur(0px);
//           }
//           to {
//             opacity: 1;
//             backdrop-filter: blur(5px);
//           }
//         }

//         @keyframes spin {
//           from {
//             transform: rotate(0deg);
//           }
//           to {
//             transform: rotate(360deg);
//           }
//         }

//         /* Responsive Design */
//         @media (max-width: 768px) {
//           .success-message {
//             padding: 2rem 1.5rem;
//             margin: 1rem;
//           }

//           .success-content h3 {
//             font-size: 1.5rem;
//           }

//           .success-icon {
//             font-size: 2.5rem;
//           }
//         }

//         /* Accessibility */
//         @media (prefers-reduced-motion: reduce) {
//           .app-auth,
//           .app-authenticated,
//           .auth-container,
//           .success-message,
//           .main-content {
//             animation: none !important;
//             transition-duration: 0.1s !important;
//           }

//           .particle,
//           .success-icon,
//           .transition-icon {
//             animation: none !important;
//           }
//         }

//         /* High contrast mode support */
//         @media (prefers-contrast: high) {
//           .success-message {
//             border: 2px solid white;
//           }

//           .page-transition-overlay,
//           .auth-transition-overlay {
//             border: 2px solid white;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }



// <------------------New Code----------------->



export default App;


