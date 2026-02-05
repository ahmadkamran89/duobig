import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">
            <img
              src="assets/images/rectangle_20.png"
              style={{ height: "60px", width: "auto" }}
              alt="Logo"
            />
          </Link>
        </div>

        <div className={`navbar-links ${isOpen ? "active" : ""}`}>
          <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
            Home
          </Link>
          <Link
            to="/about"
            className={`nav-link ${isActive("/about") ? "active" : ""}`}
          >
            About
          </Link>
          <Link
            to="/cave-story"
            className={`nav-link ${isActive("/cave-story") ? "active" : ""}`}
          >
            Cave Story
          </Link>
          <Link
            to="/campaign"
            className={`nav-link ${isActive("/campaign") ? "active" : ""}`}
          >
            Campaign
          </Link>
          <Link
            to="/project"
            className={`nav-link ${isActive("/project") ? "active" : ""}`}
          >
            Project
          </Link>
          <Link
            to="/team"
            className={`nav-link ${isActive("/team") ? "active" : ""}`}
          >
            Team
          </Link>
        </div>

        <div className="navbar-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
