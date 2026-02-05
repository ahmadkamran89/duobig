import React from 'react';
import './ExhibitionFeedback.css';
import { Star } from 'lucide-react';

const ExhibitionFeedback = () => {
  const feedbackData = [
    {
      id: 1,
      name: "Rahimeen Syeed",
      text: "Your success is Your teachers success and you made me successful! Weldon My Girls. So proud of You Lost with words...",
      rating: 5,
      tilt: "none"
    },
    {
      id: 2,
      name: "Zain Aman",
      text: "“The color harmony and texture beautifully capture, Emotion of depth, Truly inspiring work” Best of Luck!",
      rating: 0,
      tilt: "right-small"
    },
    {
      id: 3,
      name: "Dr. Sania Siraj",
      text: "You Committed And You Delivered I am Proud of You!",
      rating: 0,
      tilt: "right-medium"
    },
    {
      id: 4,
      name: "Anonymous",
      text: "The Art work is truly appreciable, Both Maryam and Saba did a superb work. Weldon!",
      rating: 0,
      tilt: "left-medium"
    },
    {
      id: 5,
      name: "Dr. Asfandyar",
      text: "I’m impressed with your work. keep it up!",
      rating: 3,
      tilt: "none"
    },
    {
      id: 6,
      name: "Anonymous",
      text: "Amazing and Impressive. You did what no one could do in past many years",
      rating: 0,
      tilt: "right-medium"
    },
    {
      id: 7,
      name: "Afsheen",
      text: "Dear Maryam Hayat & Saba Amjad Excellent, Innovative work Weldone Good Luck",
      rating: 0,
      tilt: "left-small"
    },
    {
      id: 8,
      name: "Qandeel Haram",
      text: "Your work speaks volumes about your talent and dedication, I’m in awe of your skills.",
      rating: 0,
      tilt: "left-medium"
    },
    {
      id: 9,
      name: "Engineer Shehzad",
      text: "دبر ښکلی کار دی... زما سترګې په لیدو خوشحالی شوې...\n\nVery nice work... My eyes became happy seeing it...",
      rating: 3,
      tilt: "none"
    }
  ];

  const renderStars = (rating) => {
    if (rating === 0) return null;
    return (
      <div className="stars-container">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`star-icon ${i < rating ? 'filled' : 'outline'}`} 
            size={24} 
            fill={i < rating ? "#00c3a5" : "none"} 
            stroke="#00c3a5"
          />
        ))}
      </div>
    );
  };

  return (
    <section className="exhibition-feedback">
      <div className="feedback-header">
        <h2 className="feedback-title">VOICES FROM THE EXHIBITION</h2>
        <div className="title-underline"></div>
        <p className="feedback-subtitle">
          <span className="highlight-feedback">Feedback</span> shared by visitors and friends during the <span className="highlight-thesis">thesis display</span> at <span className="highlight-museum">SSAQ Museum.</span>
        </p>
      </div>

      <div className="feedback-grid">
        {feedbackData.map((item) => (
          <div key={item.id} className={`feedback-card-wrapper ${item.tilt}`}>
            {item.rating > 0 && renderStars(item.rating)}
            <div className="feedback-card">
              <div className="card-inner">
                <p className="feedback-text">{item.text}</p>
                <h4 className="feedback-author">{item.name}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="feedback-footer-dots">
        {[...Array(7)].map((_, i) => (
          <div key={i} className={`footer-dot ${i === 6 ? 'active' : ''}`}></div>
        ))}
      </div>
    </section>
  );
};

export default ExhibitionFeedback;
