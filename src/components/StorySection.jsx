import React, { useState, useEffect } from 'react';
import './StorySection.css';

const StorySection = () => {
  const images = [
    'assets/images/1.png',
    'assets/images/2.png',
    'assets/images/3.png',
    'assets/images/4.png',
    'assets/images/7.png',
    'assets/images/8.png',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Swipe every 3 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  // Calculate indices for the 3 visible slides
  const prevIndex = (currentIndex - 1 + images.length) % images.length;
  const nextIndex = (currentIndex + 1) % images.length;

  return (
    <section className="story-section">
      <div className="story-content">
        <h2 className="story-title">OUR STORY</h2>
        <div className="story-description">
          <p>Duo Dig is an educational design project created for the SSAQ Museum, Peshawar.</p>
          <p>The project focuses on Sanghao Cave, one of the most important archaeological sites of KPK, Pakistan.</p>
          <p>Through storytelling, characters, and a 3D diorama, the project helps visitors understand Stone Age life in a simple and engaging way.</p>
        </div>

        <div className="story-carousel-container">
          <div className="story-carousel">
            <div className="carousel-slide prev">
              <img src={images[prevIndex]} alt="Story prev" />
            </div>
            <div className="carousel-slide active">
              <img src={images[currentIndex]} alt="Story current" />
            </div>
            <div className="carousel-slide next">
              <img src={images[nextIndex]} alt="Story next" />
            </div>
          </div>
        </div>

        <button className="read-more-btn">
          Read More 
          <span className="arrow">›</span>
        </button>
      </div>
    </section>
  );
};

export default StorySection;
