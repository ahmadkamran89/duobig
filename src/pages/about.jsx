import React from "react";
import Navbar from "../components/Navbar";
import AboutHero from "../components/About/AboutHero";
import AboutInfo from "../components/About/AboutInfo";
import StoneAgePeriods from "../components/About/StoneAgePeriods";
import OurApproach from "../components/About/OurApproach";
import ExhibitionFeedback from "../components/About/ExhibitionFeedback";

const About = () => {
  return (
    <div className="about-page-container">
      <Navbar />
      <AboutHero />
      <AboutInfo />
      <StoneAgePeriods />
      <OurApproach />
      <ExhibitionFeedback />
    </div>
  );
};

export default About;
