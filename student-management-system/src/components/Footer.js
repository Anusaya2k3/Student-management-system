import React from "react";
import "../styles/Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <p className="footer-text">
          © {year} Student Management System. All rights reserved.
        </p>
        <p className="footer-text">
          Built as a simple React + CSS practice project.{" "}
          <a href="#home" className="footer-link">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
