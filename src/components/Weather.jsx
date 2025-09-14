import React, { useState } from "react";
import { weatherService } from "../services/weatherService";

const Weather = ({ user }) => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const weatherData = await weatherService.getCurrentWeather(city);

      // Validate data
      if (
        !weatherData ||
        typeof weatherData.temperature !== "number" ||
        typeof weatherData.humidity !== "number" ||
        typeof weatherData.windSpeed !== "number" ||
        typeof weatherData.weatherDescription !== "string"
      ) {
        throw new Error("Incomplete weather data");
      }

      setWeather(weatherData);
    } catch (error) {
      setError(
        typeof error === "string" ? error : "Failed to fetch weather data"
      );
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
    return "🌤️";
  };

  const getOutdoorTip = () => {
    if (!weather) return "";

    const tips = [];

    if (typeof weather.temperature !== "number") {
      return "Weather data incomplete. Try another city.";
    }

    if (weather.temperature > 25) {
      tips.push("Great weather for hiking! Don't forget sunscreen and water.");
    } else if (weather.temperature >= 15) {
      tips.push("Perfect temperature for outdoor activities!");
    } else {
      tips.push("A bit chilly - dress warmly for your outdoor adventure.");
    }

    if (typeof weather.windSpeed === "number" && weather.windSpeed > 20) {
      tips.push("Windy conditions - secure loose items.");
    }

    if (typeof weather.humidity === "number" && weather.humidity > 80) {
      tips.push("High humidity - take breaks and stay hydrated.");
    }

    return tips.join(" ");
  };

  return (
    <div className="weather-container">
      <div className="weather-header">
        <h2>Current Weather</h2>
        <p>Perfect for planning your outdoor adventures, {user}!</p>
      </div>

      <form onSubmit={handleSubmit} className="weather-search">
        <div className="search-box">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="city-input"
          />
          <button type="submit" disabled={loading} className="search-btn">
            {loading ? "Searching..." : "Get Weather"}
          </button>
        </div>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Fetching weather data...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {weather && (
        <div className="weather-result">
          <div className="weather-card">
            <div className="weather-header-info">
              <div className="location">
                <h3>{weather.city}</h3>
                <p>{weather.country}</p>
              </div>
              <div className="weather-icon">
                {getWeatherIcon(weather.weatherDescription)}
              </div>
            </div>

            <div className="weather-main">
              <div className="temperature">
                <span className="temp-value">
                  {typeof weather.temperature === "number"
                    ? Math.round(weather.temperature)
                    : "--"}
                </span>
                <span className="temp-unit">°C</span>
              </div>
              <div className="description">
                <p>{weather.weatherDescription}</p>
              </div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <div className="detail-icon">💧</div>
                <div className="detail-info">
                  <span className="detail-label">Humidity</span>
                  <span className="detail-value">
                    {typeof weather.humidity === "number"
                      ? `${weather.humidity}%`
                      : "--%"}
                  </span>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-icon">💨</div>
                <div className="detail-info">
                  <span className="detail-label">Wind Speed</span>
                  <span className="detail-value">
                    {typeof weather.windSpeed === "number"
                      ? `${weather.windSpeed} km/h`
                      : "-- km/h"}
                  </span>
                </div>
              </div>
            </div>

            <div className="outdoor-tip">
              <h4>🏃‍♀️ Outdoor Tip for Jamie:</h4>
              <p>{getOutdoorTip()}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;


