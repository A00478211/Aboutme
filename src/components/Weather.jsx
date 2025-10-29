// src/components/Weather.jsx (FINAL COMPLETE VERSION)
import React, { useState, useEffect } from 'react';

// Use the environment variable OR the hardcoded key if you implemented that fix.
// IMPORTANT: Ensure this line has your working key if you hardcoded it, or the
// import.meta.env line if your .env file is now working.
const API_KEY = import.meta.env.VITE_OPEN_WEATHER_API_KEY; 

function Weather({ townName }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // State for temperature toggle (1 point)
  const [isCelsius, setIsCelsius] = useState(true); 

  // Conversion function: F = C * 9/5 + 32
  const toFahrenheit = (celsius) => (celsius * 9) / 5 + 32;

  // Conditional Image Logic (2 points)
  const getWeatherImage = (temp) => {
    // Logic must check the Celsius temperature
    if (temp <= 10) { 
      return '/images/cold.png'; // 10 or less
    } else if (temp > 10 && temp <= 20) {
      return '/images/mild.png'; // Between 10 and 20
    } else {
      return '/images/sunny.png'; // More than 20
    }
  };

  // Data Fetching (2 points)
  useEffect(() => {
    const fetchWeather = async () => {
      // Simple check to ensure key is available before fetching
      if (!API_KEY) { 
        setLoading(false); 
        console.error("API Key not found or inactive.");
        return; 
      }
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${townName}&units=metric&appid=${API_KEY}`; 
      try {
        const response = await fetch(url);
        const data = await response.json();
        setWeatherData(data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [townName]); 

  // --- Rendering Status ---
  if (loading) return <div className="weather-component">Loading weather data...</div>;
  if (!weatherData || weatherData.cod !== 200) return <div className="weather-component">Could not find weather data for {townName}. Check city name or API key.</div>;

  // --- Calculations for Display ---
  const tempCelsius = weatherData.main.temp; 
  
  // Calculate the temperature to display based on the toggle state
  const displayTemp = isCelsius 
    ? tempCelsius 
    : toFahrenheit(tempCelsius);

  const unitLabel = isCelsius ? 'C' : 'F';
  const toggleUnitLabel = isCelsius ? 'Fahrenheit' : 'Celsius';

  return (
    <div className="weather-component">
      <h4>Local Weather</h4>
      
      {/* Conditional Rendering of Image (2 Points) */}
      <img 
        src={getWeatherImage(tempCelsius)} 
        alt="Weather condition icon" 
        className="weather-icon"
      />
      
      {/* Temperature Display */}
      <p className="temperature">
        {displayTemp.toFixed(1)}°{unitLabel}
      </p>

      {/* --- REPLACE THE OLD BUTTON WITH THIS NEW SWITCH TOGGLE --- */}
      <div className="toggle-switch-container">
        <label className="switch-label">°C</label>
        <label className="switch">
          {/* The input's checked state controls the unit */}
          <input 
            type="checkbox" 
            checked={!isCelsius} // If NOT Celsius, the box is checked (meaning Fahrenheit)
            onChange={() => setIsCelsius(!isCelsius)}
          />
          <span className="slider round"></span>
        </label>
        <label className="switch-label">°F</label>
      </div>

      <p>Condition: {weatherData.weather[0].description}</p>
    </div>
  );
}

export default Weather; 