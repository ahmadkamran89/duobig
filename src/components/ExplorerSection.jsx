import React from 'react';
import './ExplorerSection.css';

const ExplorerSection = () => {
  const teamMembers = [
    {
      name: 'MARYAM HAYAT',
      role: 'Team Lead and the front Designer For the Project',
      image: 'assets/images/rectangle_1.png'
    },
    {
      name: 'SABA AMJAD',
      role: 'Team Lead',
      image: 'assets/images/rectangle_1_1.png'
    }
  ];

  return (
    <section className="explorer-section">
      <div className="explorer-overlay"></div>
      <div className="explorer-content">
        <h2 className="explorer-title">THE EXPLORER</h2>
        <div className="title-underline"></div>
        
        <p className="explorer-intro">
          Our team brings Duo Dig to life. We are the students and designers who researched, created, 
          and shared the story of Sanghao Cave through visuals, storytelling, and 3D models.
        </p>

        <div className="team-container">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="member-card-inner">
                {/* Front: Full Image */}
                <div className="member-front">
                  <img src={member.image} alt={member.name} />
                  <div className="member-info-overlay">
                    <span className="member-name">{member.name}</span>
                  </div>
                </div>
                
                {/* Back: Framed Profile (Hover State Style) */}
                <div className="member-back">
                  <div className="profile-frame">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="profile-info">
                    <h3 className="profile-name">{member.name}</h3>
                    <div className="profile-roles-container">
                      {member.role.split("•").map((r, i) => (
                         <p key={i} className="profile-role">
                            {r.trim()}
                         </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="read-more-btn">
          <span>Read More</span>
          <svg className="btn-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  );
};

export default ExplorerSection;
