import React, { useState, useEffect } from 'react';
import './DigSection.css';

const DigSection = () => {
  const images = [
    'assets/images/1.png',
    'assets/images/2.png',
    'assets/images/3.png',
    'assets/images/4.png',
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="dig-section">
      <div className="dig-container">
        <div className="dig-left">
          <h2 className="dig-title">THE DIG</h2>
          <div className="dig-text">
            <p>The Duo Dig project includes an educational campaign, a cave story, and a 3D diorama.</p>
            <p>The campaign uses visuals and simple storytelling to help students and museum visitors learn about archaeology and cultural heritage.</p>
            <p>The cave story explains the history of Sanghao Cave and Stone Age life in an easy and interesting way.</p>
            <p>The diorama is a 3D miniature model that shows how early humans lived inside the cave during the Stone Age.</p>
          </div>
          <button className="read-more-btn">
            Read More
            <span className="arrow">›</span>
          </button>
        </div>

        <div className="dig-right">
          <div className="dig-carousel">
            {images.map((img, index) => (
              <div 
                key={index} 
                className={`dig-slide ${index === activeIndex ? 'active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <img src={img} alt={`Dig ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigSection;
