import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/about.jsx";
import CaveStory from "./pages/cavestory.jsx";
import Campaign from "./pages/campaign.jsx";
import Project from "./pages/project.jsx";
import Team from "./pages/team.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cave-story" element={<CaveStory />} />
        <Route path="/campaign" element={<Campaign />} />
        <Route path="/project" element={<Project />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </Router>
  );
};

export default App;
