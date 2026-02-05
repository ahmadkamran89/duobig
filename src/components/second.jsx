import React from 'react';
import './second.css';

const Hero = () => {
  return (
    <section className="second-section" id="home">
      <div className="second-background"></div>
      
      <div className="second-content">
        <div className="second-description-box">
          <p className="second-description">
            Duo Dig is a friendly campaign 
            that brings the prehistoric life of Sanghao Cave, a Stone Age site
            in Mardan, to light. Through 3D miniature dioramas and graphic
            displays, we transform real archaeological findings into engaging
            and fun experiences, making history easier to explore and
            understand for museum visitors.
          </p>
        </div>
      </div>
      
      {/* Divider / Transition to next section if needed */}
      <div className="second-bottom-gradient"></div>
    </section>
  );
};

export default Hero;
