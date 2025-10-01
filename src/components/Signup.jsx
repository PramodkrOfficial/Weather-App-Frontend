import React, { useState, useEffect } from "react";
import { authService } from "../services/authService";

// const Signup = ({ onSignup, onSwitchToLogin }) => {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const validateForm = () => {
//     if (formData.password !== formData.confirmPassword) {
//       setError("Passwords do not match");
//       return false;
//     }
//     if (formData.password.length < 6) {
//       setError("Password must be at least 6 characters long");
//       return false;
//     }
//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!validateForm()) return;

//     setLoading(true);

//     try {
//       await authService.register(
//         formData.username,
//         formData.email,
//         formData.password
//       );
//       onSignup();
//     } catch (error) {
//       setError(
//         typeof error === "string"
//           ? error
//           : "Registration failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <h2>Join Weather App</h2>
//         <p>
//           Create your account to start tracking weather for outdoor activities!
//         </p>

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
//               minLength="3"
//               maxLength="20"
//               placeholder="Choose a username (3-20 characters)"
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="email">Email:</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               placeholder="Enter your email"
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
//               minLength="6"
//               placeholder="Choose a password (min 6 characters)"
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="confirmPassword">Confirm Password:</label>
//             <input
//               type="password"
//               id="confirmPassword"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               required
//               placeholder="Confirm your password"
//             />
//           </div>

//           <button type="submit" disabled={loading} className="submit-btn">
//             {loading ? "Creating Account..." : "Create Account"}
//           </button>
//         </form>

//         <div className="auth-switch">
//           <p>Already have an account?</p>
//           <button onClick={onSwitchToLogin} className="switch-btn">
//             Sign In
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };







// <------------------new code--------------->
// Animated Signup Component
const Signup = ({ onSignup, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    username: "", email: "", password: "", confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;
    setLoading(true);

    try {
      await authService.register(formData.username, formData.email, formData.password);
      onSignup();
    } catch (error) {
      setError(typeof error === "string" ? error : "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className={`auth-card ${isVisible ? 'card-enter' : ''}`}>
        <div className="auth-header">
          <h2 className="auth-title">Join Weather App</h2>
          <p className="auth-subtitle">Create your account to start tracking weather for outdoor activities!</p>
        </div>

        {error && (
          <div className="error-message error-slide-in">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {[
            { name: 'username', type: 'text', label: 'Username:', placeholder: 'Choose a username (3-20 characters)' },
            { name: 'email', type: 'email', label: 'Email:', placeholder: 'Enter your email' },
            { name: 'password', type: 'password', label: 'Password:', placeholder: 'Choose a password (min 6 characters)' },
            { name: 'confirmPassword', type: 'password', label: 'Confirm Password:', placeholder: 'Confirm your password' }
          ].map((field, index) => (
            <div key={field.name} className="form-group" style={{ animationDelay: `${index * 0.1}s` }}>
              <label htmlFor={field.name} className="form-label">{field.label}</label>
              <div className="input-wrapper">
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  placeholder={field.placeholder}
                  className="form-input"
                />
                <div className="input-focus-line"></div>
              </div>
            </div>
          ))}

          <button type="submit" disabled={loading} className="submit-btn">
            {loading && <div className="btn-spinner"></div>}
            <span>{loading ? "Creating Account..." : "Create Account"}</span>
            <div className="btn-ripple"></div>
          </button>
        </form>

        <div className="auth-switch">
          <p>Already have an account?</p>
          <button onClick={onSwitchToLogin} className="switch-btn">
            Sign In
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};





export default Signup;


