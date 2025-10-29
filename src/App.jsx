import React, { useState } from 'react'; // Import useState for navigation
import AboutMe from './components/AboutMe';
import MyTown from './components/MyTown';
import './App.css'; 

function App() {
  // The 'currentView' variable holds the active view. 'setCurrentView' is the function to change it.
  const [currentView, setCurrentView] = useState('about'); 

  return (
    <div className="app-container">
      {/* Navigation Buttons */}
      <nav className="navbar">
        <button 
          onClick={() => setCurrentView('about')} // Change the view state to 'about'
          className={currentView === 'about' ? 'active' : ''}
        >
          About Me
        </button>
        <button 
          onClick={() => setCurrentView('town')} // Change the view state to 'town'
          className={currentView === 'town' ? 'active' : ''}
        >
          My Town
        </button>
      </nav>

      <main className="content">
        {/* Conditional Rendering of Views */}
        {currentView === 'about' && <AboutMe />}
        {currentView === 'town' && <MyTown />}
      </main>
    </div>
  );
}

export default App;