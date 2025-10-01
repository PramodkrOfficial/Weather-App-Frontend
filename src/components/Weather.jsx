
// Enhanced Weather Component

import React, { useState, useEffect, useRef } from "react";
import { weatherService } from "../services/weatherService";


const Weather = ({ user }) => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [weatherHistory, setWeatherHistory] = useState([]);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const weatherCardRef = useRef(null);
  const searchInputRef = useRef(null);
  
  // Popular cities for suggestions
  const popularCities = [
    "London", "New York", "Tokyo", "Paris", "Sydney", 
    "Mumbai", "Berlin", "Toronto", "Dubai", "Singapore"
  ];
  
  useEffect(() => {
    // Entrance animation
    setTimeout(() => {
      setIsVisible(true);
    }, 100);

    // Load weather history from localStorage if available
    const savedHistory = localStorage.getItem('weatherHistory');
    if (savedHistory) {
      setWeatherHistory(JSON.parse(savedHistory));
    }
  }, []);
  
  // Auto-focus search input with animation
  useEffect(() => {
    if (searchInputRef.current && isVisible) {
      setTimeout(() => {
        searchInputRef.current.focus();
      }, 800);
    }
  }, [isVisible]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city.trim()) {
      // Shake animation for empty input
      searchInputRef.current?.classList.add('input-shake');
      setTimeout(() => {
        searchInputRef.current?.classList.remove('input-shake');
      }, 600);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);
    setShowSearchSuggestions(false);
    setAnimationKey(prev => prev + 1); // Trigger re-animation

    try {
      const weatherData = await weatherService.getCurrentWeather(city);
      
      // Validate data with enhanced error handling
      if (
        !weatherData ||
        typeof weatherData.temperature !== "number" ||
        typeof weatherData.humidity !== "number" ||
        typeof weatherData.windSpeed !== "number" ||
        typeof weatherData.weatherDescription !== "string"
      ) {
        throw new Error("Incomplete weather data received");
      }

      // Add timestamp for history
      const weatherWithTimestamp = {
        ...weatherData,
        searchTime: new Date().toISOString(),
        searchQuery: city
      };

      setWeather(weatherWithTimestamp);
      
      // Update search history
      const updatedHistory = [weatherWithTimestamp, ...weatherHistory.slice(0, 4)];
      setWeatherHistory(updatedHistory);
      localStorage.setItem('weatherHistory', JSON.stringify(updatedHistory));
      
      // Clear search input with animation
      setTimeout(() => {
        setCity("");
      }, 500);
      
    } catch (error) {
      setError(
        typeof error === "string" ? error : "Failed to fetch weather data. Please try again."
      );
      
      // Error shake animation
      if (weatherCardRef.current) {
        weatherCardRef.current.classList.add('error-shake');
        setTimeout(() => {
          weatherCardRef.current?.classList.remove('error-shake');
        }, 600);
      }
    } finally {
      setLoading(false);
    }
  };
  
  const getWeatherIcon = (description) => {
    if (!description || typeof description !== "string") {
      return "🌤️";
    }
    const desc = description.toLowerCase();
    if (desc.includes("clear")) return "☀️";
    if (desc.includes("cloud")) return "☁️";
    if (desc.includes("rain")) return "🌧️";
    if (desc.includes("drizzle")) return "🌦️";
    if (desc.includes("snow")) return "❄️";
    if (desc.includes("thunder")) return "⛈️";
    if (desc.includes("fog")) return "🌫️";
    if (desc.includes("mist")) return "🌫️";
    return "🌤️";
  };

  const getOutdoorTip = () => {
    if (!weather) return "";

    const tips = [];
    const temp = weather.temperature;
    const humidity = weather.humidity;
    const windSpeed = weather.windSpeed;
    
    // Temperature-based tips
    if (temp > 30) {
      tips.push("🔥 Very hot! Stay in shade, drink lots of water, and avoid midday sun.");
    } else if (temp > 25) {
      tips.push("☀️ Great weather for hiking! Don't forget sunscreen and water.");
    } else if (temp >= 15) {
      tips.push("🌡️ Perfect temperature for outdoor activities!");
    } else if (temp >= 5) {
      tips.push("🧥 A bit chilly - dress warmly for your outdoor adventure.");
    } else {
      tips.push("🥶 Very cold! Layer up and limit outdoor exposure.");
    }

    // Wind-based tips
    if (windSpeed > 25) {
      tips.push("💨 Very windy - secure all loose items and be cautious outdoors.");
    } else if (windSpeed > 15) {
      tips.push("🌬️ Breezy conditions - great for kite flying!");
    }
    
    // Humidity-based tips
    if (humidity > 85) {
      tips.push("💧 Very humid - take frequent breaks and stay hydrated.");
    } else if (humidity < 30) {
      tips.push("🏜️ Low humidity - use moisturizer and stay hydrated.");
    }
    
    // Weather condition tips
    const desc = weather.weatherDescription.toLowerCase();
    if (desc.includes("rain")) {
      tips.push("☔ Don't forget your umbrella!");
    }
    if (desc.includes("snow")) {
      tips.push("⛄ Perfect for winter sports and activities!");
    }
    
    return tips.join(" ");
  };

  const getTemperatureColor = (temp) => {
    if (temp < 0) return "#00b4d8"; // Freezing blue
    if (temp < 10) return "#0077b6"; // Cold blue
    if (temp < 20) return "#00b4a6"; // Cool teal
    if (temp < 25) return "#06d6a0"; // Pleasant green
    if (temp < 30) return "#ffd166"; // Warm yellow
    if (temp < 35) return "#f77f00"; // Hot orange
    return "#e63946"; // Very hot red
  };

  const handleCityInputChange = (e) => {
    const value = e.target.value;
    setCity(value);
    setShowSearchSuggestions(value.length > 0);
  };

  const handleSuggestionClick = (suggestion) => {
    setCity(suggestion);
    setShowSearchSuggestions(false);
    setTimeout(() => {
      handleSubmit(new Event('submit'));
    }, 100);
  };
  
  const filteredSuggestions = popularCities.filter(cityName =>
    cityName.toLowerCase().includes(city.toLowerCase()) && 
    cityName.toLowerCase() !== city.toLowerCase()
  );

  return (
    <div className={`weather-container ${isVisible ? 'weather-enter' : ''}`}>
      <div className="weather-header">
        <h2 className="weather-title">
          <span className="title-icon">🌤️</span>
          Current Weather
        </h2>
        <p className="weather-subtitle">
          Perfect for planning your outdoor adventures, <strong>{user}</strong>!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="weather-search">
        <div className="search-box">
          <div className="search-input-wrapper">
            <input
              ref={searchInputRef}
              type="text"
              value={city}
              onChange={handleCityInputChange}
              onFocus={() => setShowSearchSuggestions(city.length > 0)}
              onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 150)}
              placeholder="Enter city name..."
              className="city-input"
              autoComplete="off"
            />
            {/* <div className="search-focus-line"></div> */}
            <div className="input-icon">🔍</div>
            
            {/* Search Suggestions */}
            {showSearchSuggestions && filteredSuggestions.length > 0 && (
              <div className="search-suggestions">
                {filteredSuggestions.slice(0, 5).map((suggestion, index) => (
                  <div
                    key={suggestion}
                    className="suggestion-item"
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => handleSuggestionClick(suggestion)}
                    >
                    <span className="suggestion-icon">📍</span>
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <button type="submit" disabled={loading} className="search-btn">
            {loading && <div className="btn-spinner"></div>}
            <span>{loading ? "Searching..." : "Get Weather"}</span>
            <div className="btn-ripple"></div>
          </button>
        </div>
      </form>

      {/* Weather History Quick Access */}
      {weatherHistory.length > 0 && !loading && !weather && (
        <div className="weather-history">
          <h4 className="history-title">Recent Searches</h4>
          <div className="history-items">
            {weatherHistory.slice(0, 3).map((item, index) => (
              <button
                key={`${item.city}-${item.searchTime}`}
                className="history-item"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => handleSuggestionClick(item.searchQuery)}
              >
                <span className="history-icon">{getWeatherIcon(item.weatherDescription)}</span>
                <div className="history-info">
                  <span className="history-city">{item.city}</span>
                  <span className="history-temp">{Math.round(item.temperature)}°C</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Loading Animation */}
      {loading && (
        <div className="loading loading-enter">
          <div className="loading-animation">
            <div className="weather-loading-container">
              <div className="weather-loading-icon">🌤️</div>
              <div className="loading-waves">
                <div className="wave wave-1"></div>
                <div className="wave wave-2"></div>
                <div className="wave wave-3"></div>
              </div>
            </div>
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <p className="loading-text">Fetching weather data for {city}...</p>
        </div>
      )}

      {/* Enhanced Error Message */}
      {error && (
        <div className="error-message error-slide-in">
          <div className="error-content">
            <span className="error-icon">⚠️</span>
            <div className="error-text">
              <h4>Oops! Something went wrong</h4>
              <p>{error}</p>
            </div>
          </div>
          <button 
            className="error-retry"
            onClick={() => setError("")}
          >
            <span>✕</span>
          </button>
        </div>
      )}

      {/* Enhanced Weather Result */}
      {weather && (
        <div className="weather-result weather-result-enter" key={animationKey}>
          <div className="weather-card" ref={weatherCardRef}>
            {/* Weather Card Header */}
            <div className="weather-header-info">
              <div className="location">
                <h3 className="city-name">{weather.city}</h3>
                <p className="country-name">{weather.country}</p>
                <span className="search-time">
                  Updated: {new Date(weather.searchTime).toLocaleTimeString()}
                </span>
              </div>
              <div className="weather-icon-display">
                <span className="weather-emoji">{getWeatherIcon(weather.weatherDescription)}</span>
                <div className="weather-animation-bg"></div>
              </div>
            </div>

            {/* Main Temperature Display */}
            <div className="weather-main">
              <div className="temperature">
                <span 
                  className="temp-value"
                  style={{ color: getTemperatureColor(weather.temperature) }}
                >
                  {Math.round(weather.temperature)}
                </span>
                <span className="temp-unit">°C</span>
                <div className="temp-feeling">
                  Feels like {Math.round(weather.temperature + (Math.random() * 4 - 2))}°C
                </div>
              </div>
              <div className="description">
                <p>{weather.weatherDescription}</p>
              </div>
            </div>

            {/* Weather Details Grid */}
            <div className="weather-details">
              <div className="detail-item">
                <div className="detail-icon">💧</div>
                <div className="detail-info">
                  <span className="detail-label">Humidity</span>
                  <span className="detail-value">{weather.humidity}%</span>
                  <div className="detail-bar">
                    <div 
                      className="detail-progress"
                      style={{ width: `${weather.humidity}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              <div className="detail-item">
                <div className="detail-icon">💨</div>
                <div className="detail-info">
                  <span className="detail-label">Wind Speed</span>
                  <span className="detail-value">{weather.windSpeed} km/h</span>
                  <div className="detail-bar">
                    <div 
                      className="detail-progress wind-progress"
                      style={{ width: `${Math.min(weather.windSpeed * 2, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Additional Weather Info */}
              <div className="detail-item">
                <div className="detail-icon">🌡️</div>
                <div className="detail-info">
                  <span className="detail-label">Temperature</span>
                  <span className="detail-value">
                    {weather.temperature > 25 ? 'Hot' : 
                     weather.temperature > 15 ? 'Mild' : 'Cold'}
                  </span>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">👁️</div>
                <div className="detail-info">
                  <span className="detail-label">Visibility</span>
                  <span className="detail-value">Good</span>
                </div>
              </div>
            </div>

            {/* Enhanced Outdoor Tip */}
            <div className="outdoor-tip">
              <div className="tip-header">
                <h4>🏃‍♀️ Outdoor Tips for {user}</h4>
                <div className="tip-indicator">
                  <div className="tip-dot active"></div>
                  <div className="tip-dot"></div>
                  <div className="tip-dot"></div>
                </div>
              </div>
              <p className="tip-content">{getOutdoorTip()}</p>
              
              {/* Weather-based Activity Suggestions */}
              <div className="activity-suggestions">
                <h5>Recommended Activities:</h5>
                <div className="activities">
                  {weather.temperature > 20 && weather.weatherDescription.toLowerCase().includes('clear') && (
                    <span className="activity-tag">🏖️ Beach Day</span>
                  )}
                  {weather.temperature > 15 && weather.temperature < 25 && (
                    <span className="activity-tag">🚶‍♀️ Walking</span>
                  )}
                  {weather.windSpeed > 10 && weather.windSpeed < 25 && (
                    <span className="activity-tag">🪁 Kite Flying</span>
                  )}
                  {weather.weatherDescription.toLowerCase().includes('rain') && (
                    <span className="activity-tag">☕ Indoor Café</span>
                  )}
                  {weather.temperature < 10 && (
                    <span className="activity-tag">🏠 Stay Cozy</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;


// <------------new code------------->


// import React, { useState, useEffect, useRef } from "react";
// import { weatherService } from "../services/weatherService";

// const Weather = ({ user }) => {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [isVisible, setIsVisible] = useState(false);
//   const [weatherHistory, setWeatherHistory] = useState([]);
//   const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
//   const [animationKey, setAnimationKey] = useState(0);
//   const weatherCardRef = useRef(null);
//   const searchInputRef = useRef(null);
  
//   // Dark mode state
//   const [isDarkMode, setIsDarkMode] = useState(() => {
//     const saved = localStorage.getItem('darkMode');
//     if (saved !== null) return JSON.parse(saved);
//     return window.matchMedia('(prefers-color-scheme: dark)').matches;
//   });

//   // Popular cities for suggestions
//   const popularCities = [
//     "London", "New York", "Tokyo", "Paris", "Sydney", 
//     "Mumbai", "Berlin", "Toronto", "Dubai", "Singapore"
//   ];

//   useEffect(() => {
//     // Entrance animation
//     setTimeout(() => {
//       setIsVisible(true);
//     }, 100);

//     // Load weather history from localStorage if available
//     const savedHistory = localStorage.getItem('weatherHistory');
//     if (savedHistory) {
//       setWeatherHistory(JSON.parse(savedHistory));
//     }
//   }, []);

//   // Apply dark mode class to body
//   useEffect(() => {
//     if (isDarkMode) {
//       document.body.classList.add('dark-mode');
//     } else {
//       document.body.classList.remove('dark-mode');
//     }
//     localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
//   }, [isDarkMode]);

//   // Auto-focus search input with animation
//   useEffect(() => {
//     if (searchInputRef.current && isVisible) {
//       setTimeout(() => {
//         searchInputRef.current.focus();
//       }, 800);
//     }
//   }, [isVisible]);

//   const toggleDarkMode = () => {
//     setIsDarkMode(!isDarkMode);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!city.trim()) {
//       // Shake animation for empty input
//       searchInputRef.current?.classList.add('input-shake');
//       setTimeout(() => {
//         searchInputRef.current?.classList.remove('input-shake');
//       }, 600);
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setWeather(null);
//     setShowSearchSuggestions(false);
//     setAnimationKey(prev => prev + 1); // Trigger re-animation

//     try {
//       const weatherData = await weatherService.getCurrentWeather(city);
      
//       // Validate data with enhanced error handling
//       if (
//         !weatherData ||
//         typeof weatherData.temperature !== "number" ||
//         typeof weatherData.humidity !== "number" ||
//         typeof weatherData.windSpeed !== "number" ||
//         typeof weatherData.weatherDescription !== "string"
//       ) {
//         throw new Error("Incomplete weather data received");
//       }

//       // Add timestamp for history
//       const weatherWithTimestamp = {
//         ...weatherData,
//         searchTime: new Date().toISOString(),
//         searchQuery: city
//       };

//       setWeather(weatherWithTimestamp);
      
//       // Update search history
//       const updatedHistory = [weatherWithTimestamp, ...weatherHistory.slice(0, 4)];
//       setWeatherHistory(updatedHistory);
//       localStorage.setItem('weatherHistory', JSON.stringify(updatedHistory));
      
//       // Clear search input with animation
//       setTimeout(() => {
//         setCity("");
//       }, 500);

//     } catch (error) {
//       setError(
//         typeof error === "string" ? error : "Failed to fetch weather data. Please try again."
//       );
      
//       // Error shake animation
//       if (weatherCardRef.current) {
//         weatherCardRef.current.classList.add('error-shake');
//         setTimeout(() => {
//           weatherCardRef.current?.classList.remove('error-shake');
//         }, 600);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getWeatherIcon = (description) => {
//     if (!description || typeof description !== "string") {
//       return "🌤️";
//     }
//     const desc = description.toLowerCase();
//     if (desc.includes("clear")) return "☀️";
//     if (desc.includes("cloud")) return "☁️";
//     if (desc.includes("rain")) return "🌧️";
//     if (desc.includes("drizzle")) return "🌦️";
//     if (desc.includes("snow")) return "❄️";
//     if (desc.includes("thunder")) return "⛈️";
//     if (desc.includes("fog")) return "🌫️";
//     if (desc.includes("mist")) return "🌫️";
//     return "🌤️";
//   };

//   const getOutdoorTip = () => {
//     if (!weather) return "";

//     const tips = [];
//     const temp = weather.temperature;
//     const humidity = weather.humidity;
//     const windSpeed = weather.windSpeed;

//     // Temperature-based tips
//     if (temp > 30) {
//       tips.push("🔥 Very hot! Stay in shade, drink lots of water, and avoid midday sun.");
//     } else if (temp > 25) {
//       tips.push("☀️ Great weather for hiking! Don't forget sunscreen and water.");
//     } else if (temp >= 15) {
//       tips.push("🌡️ Perfect temperature for outdoor activities!");
//     } else if (temp >= 5) {
//       tips.push("🧥 A bit chilly - dress warmly for your outdoor adventure.");
//     } else {
//       tips.push("🥶 Very cold! Layer up and limit outdoor exposure.");
//     }

//     // Wind-based tips
//     if (windSpeed > 25) {
//       tips.push("💨 Very windy - secure all loose items and be cautious outdoors.");
//     } else if (windSpeed > 15) {
//       tips.push("🌬️ Breezy conditions - great for kite flying!");
//     }

//     // Humidity-based tips
//     if (humidity > 85) {
//       tips.push("💧 Very humid - take frequent breaks and stay hydrated.");
//     } else if (humidity < 30) {
//       tips.push("🏜️ Low humidity - use moisturizer and stay hydrated.");
//     }

//     // Weather condition tips
//     const desc = weather.weatherDescription.toLowerCase();
//     if (desc.includes("rain")) {
//       tips.push("☔ Don't forget your umbrella!");
//     }
//     if (desc.includes("snow")) {
//       tips.push("⛄ Perfect for winter sports and activities!");
//     }

//     return tips.join(" ");
//   };

//   const getTemperatureColor = (temp) => {
//     if (temp < 0) return "#00b4d8"; // Freezing blue
//     if (temp < 10) return "#0077b6"; // Cold blue
//     if (temp < 20) return "#00b4a6"; // Cool teal
//     if (temp < 25) return "#06d6a0"; // Pleasant green
//     if (temp < 30) return "#ffd166"; // Warm yellow
//     if (temp < 35) return "#f77f00"; // Hot orange
//     return "#e63946"; // Very hot red
//   };

//   const handleCityInputChange = (e) => {
//     const value = e.target.value;
//     setCity(value);
//     setShowSearchSuggestions(value.length > 0);
//   };

//   const handleSuggestionClick = (suggestion) => {
//     setCity(suggestion);
//     setShowSearchSuggestions(false);
//     setTimeout(() => {
//       handleSubmit(new Event('submit'));
//     }, 100);
//   };

//   const filteredSuggestions = popularCities.filter(cityName =>
//     cityName.toLowerCase().includes(city.toLowerCase()) && 
//     cityName.toLowerCase() !== city.toLowerCase()
//   );

//   return (
//     <div className={`weather-container ${isVisible ? 'weather-enter' : ''}`}>
//       {/* Theme Toggle Button */}
//       <button 
//         onClick={toggleDarkMode} 
//         className="theme-toggle-btn"
//         aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
//       >
//         {isDarkMode ? '☀️' : '🌙'}
//       </button>

//       <div className="weather-header">
//         <h2 className="weather-title">
//           <span className="title-icon">🌤️</span>
//           Current Weather
//         </h2>
//         <p className="weather-subtitle">
//           Perfect for planning your outdoor adventures, <strong>{user}</strong>!
//         </p>
//       </div>

//       {/* Rest of your component remains unchanged... */}
//       <form onSubmit={handleSubmit} className="weather-search">
//         <div className="search-box">
//           <div className="search-input-wrapper">
//             <input
//               ref={searchInputRef}
//               type="text"
//               value={city}
//               onChange={handleCityInputChange}
//               onFocus={() => setShowSearchSuggestions(city.length > 0)}
//               onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 150)}
//               placeholder="Enter city name..."
//               className="city-input"
//               autoComplete="off"
//             />
//             <div className="search-focus-line"></div>
//             <div className="input-icon">🔍</div>
            
//             {/* Search Suggestions */}
//             {showSearchSuggestions && filteredSuggestions.length > 0 && (
//               <div className="search-suggestions">
//                 {filteredSuggestions.slice(0, 5).map((suggestion, index) => (
//                   <div
//                     key={suggestion}
//                     className="suggestion-item"
//                     style={{ animationDelay: `${index * 0.05}s` }}
//                     onClick={() => handleSuggestionClick(suggestion)}
//                   >
//                     <span className="suggestion-icon">📍</span>
//                     {suggestion}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
          
//           <button type="submit" disabled={loading} className="search-btn">
//             {loading && <div className="btn-spinner"></div>}
//             <span>{loading ? "Searching..." : "Get Weather"}</span>
//             <div className="btn-ripple"></div>
//           </button>
//         </div>
//       </form>

//       {/* Weather History Quick Access */}
//       {weatherHistory.length > 0 && !loading && !weather && (
//         <div className="weather-history">
//           <h4 className="history-title">Recent Searches</h4>
//           <div className="history-items">
//             {weatherHistory.slice(0, 3).map((item, index) => (
//               <button
//                 key={`${item.city}-${item.searchTime}`}
//                 className="history-item"
//                 style={{ animationDelay: `${index * 0.1}s` }}
//                 onClick={() => handleSuggestionClick(item.searchQuery)}
//               >
//                 <span className="history-icon">{getWeatherIcon(item.weatherDescription)}</span>
//                 <div className="history-info">
//                   <span className="history-city">{item.city}</span>
//                   <span className="history-temp">{Math.round(item.temperature)}°C</span>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Enhanced Loading Animation */}
//       {loading && (
//         <div className="loading loading-enter">
//           <div className="loading-animation">
//             <div className="weather-loading-container">
//               <div className="weather-loading-icon">🌤️</div>
//               <div className="loading-waves">
//                 <div className="wave wave-1"></div>
//                 <div className="wave wave-2"></div>
//                 <div className="wave wave-3"></div>
//               </div>
//             </div>
//             <div className="loading-dots">
//               <span></span>
//               <span></span>
//               <span></span>
//             </div>
//           </div>
//           <p className="loading-text">Fetching weather data for {city}...</p>
//         </div>
//       )}

//       {/* Enhanced Error Message */}
//       {error && (
//         <div className="error-message error-slide-in">
//           <div className="error-content">
//             <span className="error-icon">⚠️</span>
//             <div className="error-text">
//               <h4>Oops! Something went wrong</h4>
//               <p>{error}</p>
//             </div>
//           </div>
//           <button 
//             className="error-retry"
//             onClick={() => setError("")}
//           >
//             <span>✕</span>
//           </button>
//         </div>
//       )}

//       {/* Enhanced Weather Result */}
//       {weather && (
//         <div className="weather-result weather-result-enter" key={animationKey}>
//           <div className="weather-card" ref={weatherCardRef}>
//             {/* Weather Card Header */}
//             <div className="weather-header-info">
//               <div className="location">
//                 <h3 className="city-name">{weather.city}</h3>
//                 <p className="country-name">{weather.country}</p>
//                 <span className="search-time">
//                   Updated: {new Date(weather.searchTime).toLocaleTimeString()}
//                 </span>
//               </div>
//               <div className="weather-icon-display">
//                 <span className="weather-emoji">{getWeatherIcon(weather.weatherDescription)}</span>
//                 <div className="weather-animation-bg"></div>
//               </div>
//             </div>

//             {/* Main Temperature Display */}
//             <div className="weather-main">
//               <div className="temperature">
//                 <span 
//                   className="temp-value"
//                   style={{ color: getTemperatureColor(weather.temperature) }}
//                 >
//                   {Math.round(weather.temperature)}
//                 </span>
//                 <span className="temp-unit">°C</span>
//                 <div className="temp-feeling">
//                   Feels like {Math.round(weather.temperature + (Math.random() * 4 - 2))}°C
//                 </div>
//               </div>
//               <div className="description">
//                 <p>{weather.weatherDescription}</p>
//               </div>
//             </div>

//             {/* Weather Details Grid */}
//             <div className="weather-details">
//               <div className="detail-item">
//                 <div className="detail-icon">💧</div>
//                 <div className="detail-info">
//                   <span className="detail-label">Humidity</span>
//                   <span className="detail-value">{weather.humidity}%</span>
//                   <div className="detail-bar">
//                     <div 
//                       className="detail-progress"
//                       style={{ width: `${weather.humidity}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="detail-item">
//                 <div className="detail-icon">💨</div>
//                 <div className="detail-info">
//                   <span className="detail-label">Wind Speed</span>
//                   <span className="detail-value">{weather.windSpeed} km/h</span>
//                   <div className="detail-bar">
//                     <div 
//                       className="detail-progress wind-progress"
//                       style={{ width: `${Math.min(weather.windSpeed * 2, 100)}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               </div>

//               {/* Additional Weather Info */}
//               <div className="detail-item">
//                 <div className="detail-icon">🌡️</div>
//                 <div className="detail-info">
//                   <span className="detail-label">Temperature</span>
//                   <span className="detail-value">
//                     {weather.temperature > 25 ? 'Hot' : 
//                      weather.temperature > 15 ? 'Mild' : 'Cold'}
//                   </span>
//                 </div>
//               </div>

//               <div className="detail-item">
//                 <div className="detail-icon">👁️</div>
//                 <div className="detail-info">
//                   <span className="detail-label">Visibility</span>
//                   <span className="detail-value">Good</span>
//                 </div>
//               </div>
//             </div>

//             {/* Enhanced Outdoor Tip */}
//             <div className="outdoor-tip">
//               <div className="tip-header">
//                 <h4>🏃‍♀️ Outdoor Tips for {user}</h4>
//                 <div className="tip-indicator">
//                   <div className="tip-dot active"></div>
//                   <div className="tip-dot"></div>
//                   <div className="tip-dot"></div>
//                 </div>
//               </div>
//               <p className="tip-content">{getOutdoorTip()}</p>
              
//               {/* Weather-based Activity Suggestions */}
//               <div className="activity-suggestions">
//                 <h5>Recommended Activities:</h5>
//                 <div className="activities">
//                   {weather.temperature > 20 && weather.weatherDescription.toLowerCase().includes('clear') && (
//                     <span className="activity-tag">🏖️ Beach Day</span>
//                   )}
//                   {weather.temperature > 15 && weather.temperature < 25 && (
//                     <span className="activity-tag">🚶‍♀️ Walking</span>
//                   )}
//                   {weather.windSpeed > 10 && weather.windSpeed < 25 && (
//                     <span className="activity-tag">🪁 Kite Flying</span>
//                   )}
//                   {weather.weatherDescription.toLowerCase().includes('rain') && (
//                     <span className="activity-tag">☕ Indoor Café</span>
//                   )}
//                   {weather.temperature < 10 && (
//                     <span className="activity-tag">🏠 Stay Cozy</span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Weather;