import React, { useState, useEffect ,useRef } from "react";
import { authService } from "../services/authService";

// const Login = ({ onLogin, onSwitchToSignup }) => {
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await authService.login(
//         formData.username,
//         formData.password
//       );
//       onLogin(response);
//     } catch (error) {
//       setError(
//         typeof error === "string" ? error : "Login failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <h2>Login to Weather App</h2>
//         <p>Sign in to check weather conditions for your outdoor adventures!</p>

//         {error && <div className="error-message">{error}</div>}

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="username">Username:</label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               required
//               placeholder="Enter your username"
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="password">Password:</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               placeholder="Enter your password"
//             />
//           </div>

//           <button type="submit" disabled={loading} className="submit-btn">
//             {loading ? "Signing in..." : "Sign In"}
//           </button>
//         </form>

//         <div className="auth-switch">
//           <p>Don't have an account?</p>
//           <button onClick={onSwitchToSignup} className="switch-btn">
//             Create Account
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// Animated Login Component
const Login = ({ onLogin, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authService.login(formData.username, formData.password);
      onLogin(response);
    } catch (error) {
      setError(typeof error === "string" ? error : "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className={`auth-card ${isVisible ? 'card-enter' : ''}`}>
        <div className="auth-header">
          <h2 className="auth-title">Login to Weather App</h2>
          <p className="auth-subtitle">Sign in to check weather conditions for your outdoor adventures!</p>
        </div>

        {error && (
          <div className="error-message error-slide-in">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">Username:</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Enter your username"
                className="form-input"
              />
              <div className="input-focus-line"></div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password:</label>
            <div className="input-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                className="form-input"
              />
              <div className="input-focus-line"></div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading && <div className="btn-spinner"></div>}
            <span>{loading ? "Signing in..." : "Sign In"}</span>
            <div className="btn-ripple"></div>
          </button>
        </form>

        <div className="auth-switch">
          <p>Don't have an account?</p>
          <button onClick={onSwitchToSignup} className="switch-btn">
            Create Account
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};



export default Login;


