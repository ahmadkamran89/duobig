import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Second from "../components/second";
import StorySection from "../components/StorySection";
import DigSection from "../components/DigSection";
import ExplorerSection from "../components/ExplorerSection";
import "./Home.css";
const Home = () => {
  return (
    <div className="home-page-wrapper">
      <Navbar />
      <Hero />
      <Second />
      
      <div className="home-container">
        <div className="clip-section">
          <img
            className="clip-bg-image"
            src="assets/images/clip_path_group.svg"
            alt="Clip Path Background"
          />
          <img
            className="floating-image"
            src="assets/images/asdasdasdd.png"
            alt="v" 
          />
        </div>
      </div>
      
      <StorySection />
      <DigSection />
      <ExplorerSection />
    </div>
  );
};
export default Home;
