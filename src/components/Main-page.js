import React from 'react';
import './Main.css';
import { Link } from 'react-router-dom';

const Main = () => {
    return (
      <div className="main">
        <header className="head">
          <div className="logo">FitPulse</div>
          <nav>
            <a href="#about" className="nav-link">About</a>
            <Link to="/login" className="nav-link">Log in</Link>
          </nav>
        </header>
  
        <section className="image">
          <img src="./open.avif" className="imagepic" alt="Fitness journey" />
          <div className="maintext">
            <h1>Unlock Your Full Potential</h1>
            <p>Whether it's your first step or your biggest challenge yet, we're here to fuel your journey!</p>
            <div className="signup">
              <button className="signbtn"><Link to="/signup">Sign up</Link></button>
            </div>
          </div>
        </section>
  

      <section id="about" className="about">
        <div className="abouttext">
          <h2>About Us</h2>
          <p>We believe in empowering your fitness journey with the right tools and support.
                       From tracking your workouts to personalized nutrition and wellness tips,
                       our platform is designed to help you achieve your health goals.
                       Whether you’re a beginner or a fitness enthusiast, we’re here to guide you with insights,
                       progress tracking, and a vibrant community to keep you motivated every step of the way.
               
                       Let's build a healthier, stronger you—together!</p>
        </div>
        <div className="aboutimg">
          <img src="./aboutus.jpg" alt="About Us" />
        </div>
      </section>
    </div>
  );
};

export default Main;
