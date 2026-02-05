import React from 'react';
import './StoneAgePeriods.css';

const StoneAgePeriods = () => {
  const periods = [
    {
      id: 1,
      title: "PERIOD I",
      subtitle: "Middle Stone Age",
      year: "(40,000 YBP)",
      image: "assets/images/57.png",
      miniImage: "assets/images/57.png",
      description: "Early humans began developing more sophisticated tools and social structures during this era.",
    },
    {
      id: 2,
      title: "PERIOD II",
      subtitle: "Upper Paleolithic",
      year: "(21,000 YBP)",
      image: "assets/images/rectangle_60.png",
      miniImage: "assets/images/rectangle_60.png",
      description: "This period marked a significant advancement in artistic expression and complex tool-making techniques.",
    },
    {
      id: 3,
      title: "PERIOD III",
      subtitle: "THIS IS MORE THAN SURVIVAL",
      year: "",
      image: "assets/images/rectangle_59.png",
      miniImage: "assets/images/rectangle_59.png",
      description: "Communities built shelters and formed family groups.\n\nLife moved beyond survival toward a sense of home.",
    }
  ];

  return (
    <section className="stone-age-periods">
      <div className="section-header">
        <div className="header-icon"></div>
        <h2 className="section-title">STONE AGE PERIODS</h2>
        <p className="section-description">
          This project focuses on Three major Stone Age periods, highlighting<br />
          how human life evolved over time.
        </p>
      </div>

      <div className="periods-grid">
        {periods.map((period) => (
          <div key={period.id} className="period-card">
            {/* Default State */}
            <div className="card-face default-face" style={{ backgroundImage: `url(${period.image} ) `  }}>
              <div className="face-overlay"></div>
              <div className="face-content">
                <h3 className="period-id">{period.title}</h3>
                <p className="period-name">{period.subtitle}</p>
                {period.year && <p className="period-year">{period.year}</p>}
              </div>
            </div>

            {/* Hover State - Exactly as per user requested screenshot */}
            <div className="card-face hover-face">
              <div className="hover-content">
                <div className="mini-image-container">
                  <img src={period.miniImage} alt="Period Icon" className="mini-image" />
                </div>
                <h3 className="hover-period-id">{period.title}</h3>
                <p className="hover-subtitle">{period.subtitle}</p>
                <p className="period-year">{period.year}</p>
                <div className="hover-description">
                  {period.description.split('\n\n').map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StoneAgePeriods;
