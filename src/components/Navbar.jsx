import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo1 from "../img/Logo_img/logo1.png";
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <header className="main-header">
      {/* Backdrop overlay for mobile drawer */}
      {isOpen && <div className="nav-backdrop" onClick={closeMenu}></div>}

      {/* Top Bar with Contacts */}
      <div className="navbar-top-bar">
        <div className="top-bar-content">
          <div className="top-bar-left">
            <span className="top-bar-item">
              <span className="icon">📞</span>
              <a href="tel:+919657454495">+91 96574 54495</a>
            </span>
            <span className="top-bar-item">
              <span className="icon">✉️</span>
              <a href="mailto:info@nandedbookbinding.com">info@nandedbookbinding.com</a>
            </span>
          </div>
          <div className="top-bar-right">
            <span className="top-bar-item">
              <span className="icon">📍</span>
              Ganesh Nagar Y Point, Nanded
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav id="navbar" className={isOpen ? "menu-open" : ""}>
        <div id="logo">
          <Link to="/" onClick={closeMenu} className="logo-link">
            <img src={logo1} alt="Nanded Book Binding Works" />
            <span className="shop-name serif-font">Nanded Book Binding Works</span>
          </Link>
        </div>

        <button className="menu-btn" onClick={toggleMenu} aria-label="Toggle Navigation">
          <span className={`hamburger ${isOpen ? "open" : ""}`}></span>
        </button>

        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li className={`item ${isActive("/")}`}>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>
          <li className={`item ${isActive("/about")}`}>
            <Link to="/about" onClick={closeMenu}>About Us</Link>
          </li>
          <li className={`item ${isActive("/samples")}`}>
            <Link to="/samples" onClick={closeMenu}>Samples</Link>
            <div className="sub-menu1">
              <ul>
                <li className="sub-menu-items">
                  <Link to="/samples" state={{ category: "phd" }} onClick={closeMenu}>Phd Thesis</Link>
                </li>
                <li className="sub-menu-items">
                  <Link to="/samples" state={{ category: "project" }} onClick={closeMenu}>Project Report</Link>
                </li>
                <li className="sub-menu-items">
                  <Link to="/samples" state={{ category: "law" }} onClick={closeMenu}>Law Books</Link>
                </li>
                <li className="sub-menu-items">
                  <Link to="/samples" state={{ category: "spiral" }} onClick={closeMenu}>Spiral Books</Link>
                </li>
                <li className="sub-menu-items">
                  <Link to="/samples" state={{ category: "notebook" }} onClick={closeMenu}>Notebooks</Link>
                </li>
              </ul>
            </div>
          </li>
          <li className={`item ${isActive("/inquiry")}`}>
            <Link to="/inquiry" onClick={closeMenu}>Inquiry</Link>
          </li>
          <li className={`item ${isActive("/contact")}`}>
            <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;

