import React from "react";
import Navbar from "../components/Navbar.jsx";
import "./Project.css";

const Project = () => {
  return (
    <div className="project-page">
      <Navbar />
      <section className="project-hero">
        <h1 className="project-title">PROJECT</h1>
        <div className="project-description-box">
          <p className="project-description">
            This page presents our full project work.
            <br /> It shows the diorama, graphic design campaign, and our final
            thesis display.
          </p>
        </div>
      </section>

      <section className="project-content">
        <div className="project-grid">
          {/* Top Row */}
          <div className="project-item">
            <img src="assets/images/rectangle_185.png" alt="Setup" />
          </div>
          <div className="project-item">
            <img src="assets/images/rectangle_189.png" alt="Exhibition View" />
          </div>
          {/* <div className="project-item">
            <img src="assets/images/rectangle_1.png" alt="Team Work" />
          </div> */}
          <div className="project-item">
            <img src="assets/images/rectangle_187.png" alt="Final Display" />
          </div>

          {/* Focal Section: One Big Center Image and side tall ones */}
          <div className="project-item tall">
            <img src="assets/images/rectangle_186.png" alt="Interaction" />
          </div>
          <div className="project-item featured">
            <img src="assets/images/rectangle_190.png" alt="Diorama Details" />
          </div>
          <div className="project-item tall">
            <img src="assets/images/rectangle_191.png" alt="Presentation" />
          </div>

          {/* Other surroundings */}
          <div className="project-item">
            <img src="assets/images/rectangle_193.png" alt="Close up" />
          </div>
          <div className="project-item">
            <img src="assets/images/rectangle_192.png" alt="Overview" />
          </div>
          <div className="project-item wide">
            <img src="assets/images/rectangle_194.png" alt="Group Discussion" />
          </div>
          <div className="project-item">
            <img src="assets/images/rectangle_195.png" alt="Feedback" />
          </div>
          <div className="project-item">
            <img src="assets/images/rectangle_198.png" alt="Visitors" />
          </div>
          <div className="project-item wide">
            <img src="assets/images/rectangle_196.png" alt="Showcase" />
          </div>
          <div className="project-item tall">
            <img src="assets/images/rectangle_197.png" alt="Details" />
          </div>
          <div className="project-item">
            <img src="assets/images/rectangle_199.png" alt="Gallery" />
          </div>
          <div className="project-item">
            <img src="assets/images/rectangle_202.png" alt="Archive" />
          </div>
          <div className="project-item">
            <img src="assets/images/rectangle_201.png" alt="Documentation" />
          </div>
          <div className="project-item wide">
            <img src="assets/images/rectangle_200.png" alt="Layout" />
          </div>
          <div className="project-item wide">
            <img src="assets/images/rectangle_203.png" alt="Main Attraction" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Project;
