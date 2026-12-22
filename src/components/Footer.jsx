import React from "react";
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>
        Copyright &copy; {new Date().getFullYear()} <span className="gold-text">Nanded Book Binding Works</span>. All rights reserved!
      </p>
    </footer>
  );
};

export default Footer;

