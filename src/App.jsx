// src/App.jsx (MODIFIED TO DISPLAY WEATHER IN HEADER)
import React, { useState } from 'react';
import AboutMe from './components/AboutMe';
import MyTown from './components/MyTown';
import './App.css'; 

function App() {
  const [currentView, setCurrentView] = useState('about');
  
  let currentMainContent = null;
  let currentHeaderWeather = null;

  if (currentView === 'about') {
    currentMainContent = <AboutMe />;
  } else if (currentView === 'town') {
    // When MyTown is selected, call the component (which returns an object)
    const townData = MyTown();
    currentMainContent = townData.mainContent; // The image and description
    currentHeaderWeather = townData.weatherComponent; // The Weather component 
  }

  return (
    <div className="app-container">
      {/* 1. Navigation */}
      <nav className="navbar">
        <button 
          onClick={() => setCurrentView('about')}
          className={currentView === 'about' ? 'active' : ''}
        >
          About Me
        </button>
        <button 
          onClick={() => setCurrentView('town')}
          className={currentView === 'town' ? 'active' : ''}
        >
          My Town
        </button>
      </nav>

      {/* 2. Weather Component in the Header (Conditionally rendered) */}
      <div className="header-weather-wrapper">
        {currentHeaderWeather}
      </div>

      {/* 3. Main Content (The large card) */}
      <main className="content-wrapper">
        {currentMainContent}
      </main>
    </div>
  );
}

export default App;