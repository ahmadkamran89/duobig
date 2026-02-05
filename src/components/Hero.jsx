import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-background"></div>
      
      <div className="hero-content">
        <div className="hero-title-container">
          <h1 className="hero-title">
            visual reconstruction of<br /> sanghao cave (Mardan)
            {/* <img src="assets/images/heading2.png" style={{height: "150px", width: "auto"}} alt="heading" /> */}
          </h1>
        </div>

        <div className="hero-bottom-content">
          <h2 className="hero-subtitle">
            <span className="brown-text">BRINGING</span> <br /> 
            <span className="white-text">THE PAST TO LIFE!</span>
          </h2>
          <div className="hero-separator"></div>
        </div>
      </div>
      
      {/* Divider / Transition to next section if needed */}
      <div className="hero-bottom-gradient"></div>
    </section>
  );
};

export default Hero;
