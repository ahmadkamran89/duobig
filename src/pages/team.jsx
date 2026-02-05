import React from "react";
import Navbar from "../components/Navbar.jsx";
import "./team.css";

const Team = () => {
  return (
    <div className="team-page">
      <Navbar />
      
      <header className="team-hero">
        <h1 className="team-title">MEET OUR TEAM</h1>
        <p className="team-subtitle">
          We are the team behind Duo Dig. Through research, visuals, and 3D models,
          we bring the story of Sanghao Cave to life.
        </p>
      </header>

      <main className="team-content">
        <section className="team-grid">
           <TeamMember name="Maryam hayat" role="Team Leader • Project Manager • Front Designer" img="assets/images/rectangle_1_2.png" />
           <TeamMember name="Saba Amjad" role="Team Lead • Co-Designer " img="assets/images/rectangle_1_3.png" />
        </section>

        <section className="university-info">
          <p className="university-text">
            Students of Shaheed Benazir Bhutto Women University, Peshawar
            <br />
            2021–2025 batch
            <br />
            BS (Hons) Art & Design
            <br />
            Communication Design
          </p>
          <div className="dot-separator">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </section>

        <section className="team-grid">
           <TeamMember name="Sania Siraj" role="Supervisor  • Guided the Research And Theasis " img="assets/images/rectangle copy.png" />
           <TeamMember name="Zakir Ali" role="Co-Supervisor • Helped With 3D Diorama Design" img="assets/images/rectangle_1_5.png" />
           <TeamMember name="Muhammad Waqar" role="Measume Guide • Provided Archaeological Info And Reference" img="assets/images/123123123.png" />
        </section>

        <p className="faculty-text">
          Faculty and professional mentors who guided and supported this project.
        </p>
      </main>
    </div>
  );
};

const TeamMember = ({ name, role, img }) => (
  <div className="team-member">
    <div className="member-card-inner">
      {/* Front: Full Image */}
      <div className="member-front">
        <img src={img} alt={name} />
        <div className="member-info-overlay">
          <span className="member-name">{name}</span>
        </div>
      </div>
      
      {/* Back: Framed Profile (Hover State Style) */}
      <div className="member-back">
        <div className="profile-frame">
          <img src={img} alt={name} />
        </div>
        <div className="profile-info">
          <h3 className="profile-name">{name}</h3>
          <div className="profile-roles-container">
            {role.split("•").map((r, index) => (
              <p key={index} className="profile-role">
                {r.trim()}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Team;
