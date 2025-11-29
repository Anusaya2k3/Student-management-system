import React from "react";
import "../styles/MainContent.css";

function MainContent() {
  return (
    <main className="main" id="home">
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title">Welcome to the Student Management System</h1>
          <p className="hero-description">
            A simple interface to view and manage student information for your
            school or college. This demo focuses on layout and design using
            React and plain CSS.
          </p>
          <button className="hero-button">Get Started</button>
        </div>
      </section>
    </main>
  );
}

export default MainContent;
