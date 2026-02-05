import React from 'react';
import './AboutHero.css';

const AboutHero = () => {
  return (
    <section className="about-hero" style={{ backgroundImage: `url(assets/images/rectangle_38.png)` }}>
      <div className="about-hero-overlay"></div>
      <div className="about-hero-content">
        <div className="about-hero-badge">
          <img src="assets/images/rectangle_49.png" alt="Museum Badge" />
        </div>
        <div className="about-hero-text">
          <h1 className="about-hero-title">
            <span className="title-dark">THESIS PROJECT AT</span>
            <span className="title-light">SSAQ MUSEUM, PESHAWAR</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
