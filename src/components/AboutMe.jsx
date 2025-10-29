// src/components/AboutMe.jsx (FINAL BOLDED VERSION)
import React from 'react';

function AboutMe() {
  return (
    <div className="view-container about-me-view">
      
      {/* Header Image */}
      <img 
        src="/assets/header.jpeg" 
        alt="Professional Header Background" 
        className="header-image"
      />
      
      <div className="profile-content">
        {/* Profile Picture */}
        <img 
          src="/assets/profile.jpg" 
          alt="Mohammad Pakdoust Profile" 
          className="profile-picture"
        />

        <h2>Mohammad Pakdoust | Quality Assurance Engineer</h2>
        
        <p className="summary-section">
          I am a <strong>Quality Assurance Engineer</strong> with over 4 years of experience in manual and automated testing 
          (Selenium, Cypress, Postman). I specialize in Agile workflows and improving UX through 
          systematic testing and CI/CD integration. I am currently pursuing a 16-month 
          <strong>Master's in Computing and Data Analytics</strong> at Saint Mary's University, Halifax.
        </p>

        <div className="experience-section">
          <h3>Professional Highlights</h3>
          <ul>
            <li><strong>QA Engineer (July 2022 - June 2025):</strong> Executed QA testing on Windows, web, and mobile platforms. Developed automation scripts using <strong>Selenium</strong>, <strong>Cypress</strong>, and <strong>Postman</strong>.</li>
            <li><strong>DevOps/Agile:</strong> Tested APIs, implemented <strong>CI/CD pipelines using Azure DevOps</strong>, and collaborated in Agile/Scrum environments (Azure Boards, Jira, GitHub).</li>
            <li><strong>Technical Skills:</strong> Proficient in <strong>Python</strong>, <strong>C++</strong>, <strong>JavaScript</strong>, and databases like <strong>MySQL</strong> and <strong>SQL Server</strong>.</li>
            <li><strong>Education:</strong> Master of Computing and Data Analytics at <strong>Saint Mary's University, Halifax</strong> (Sep 2025 - Dec 2026).</li>
          </ul>
        </div>

        <p className="contact-info">
          <strong>Contact:</strong> mohpakdoust@gmail.com | +1(782)321-3445
        </p>
      </div>
    </div>
  );
}

export default AboutMe;