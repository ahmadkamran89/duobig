import React from 'react';
import './WelcomeSection.css';

const WelcomeSection = () => {
  return (
    <section className="welcome-section">
      <div className="welcome-container">
        {/* Left Character */}
        <div className="character-box left">
          <img src="assets/images/c1.png" alt="Character Left" className="character-img" />
        </div>

        {/* Wooden Sign */}
        <div className="welcome-sign-container">
          <div className="wooden-sign">
            <h2 className="welcome-text">We Welcome <br /> You Here!</h2>
          </div>
        </div>

        {/* Right Character */}
        <div className="character-box right">
          <img src="assets/images/c2.png" alt="Character Right" className="character-img" />
        </div>
      </div>
      
      {/* Background decoration matching cave theme */}
      <div className="welcome-bg-overlay"></div>
    </section>
  );
};

export default WelcomeSection;
