import React from 'react';
import './OurApproach.css';
import { Search, Eye, Box, Landmark } from 'lucide-react';

const OurApproach = () => {
  const steps = [
    {
      id: 1,
      title: "Research Based",
      icon: <Search className="approach-icon-svg" />,
    },
    {
      id: 2,
      title: "Visual Storytelling",
      icon: <Eye className="approach-icon-svg" />,
    },
    {
      id: 3,
      title: "3D Diorama",
      icon: <Box className="approach-icon-svg" />,
    },
    {
      id: 4,
      title: "Museum Learning",
      icon: <Landmark className="approach-icon-svg" />,
    }
  ];

  return (
    <section className="our-approach">
      <div className="approach-header">
        <h2 className="approach-title">OUR APPROACH</h2>
        <div className="title-underline"></div>
      </div>

      <div className="approach-steps">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="step-item">
              <div className="icon-wrapper">
                {step.icon}
              </div>
              <div className="step-box">
                <span className="step-text">{step.title}</span>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="connector">
                <span className="connector-arrow">»</span>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="scroll-indicator">
        <div className="dot active"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    </section>
  );
};

export default OurApproach;
