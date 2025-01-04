import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  
import './Affirmations.css';


const Affirmations = () => {
  const affirmations = [
    "I am strong and resilient.",
    "I am capable of achieving my goals.",
    "Today, I will focus on what I can control.",
    "I deserve happiness and success.",
    "Every day is a fresh start.",
    "I believe in myself and my abilities.",
    "My determination to succeed is unshakeable.",
    "Commitment to my health is a priority in my life.",
    "My journey towards fitness is a lifelong commitment.",
    "I am committed to being the best version of myself."
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate(); 

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % affirmations.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + affirmations.length) % affirmations.length);
  };

  return (
    <div className="affirmations-page">
      
      <h1>Daily Affirmations</h1>
      <div className="card">
        <p>{affirmations[currentIndex]}</p>
      </div>
      <div className="navigation-buttons">
        <button onClick={handlePrevious}>&#8592;</button>
        <button onClick={handleNext}>&#8594;</button>
      </div>

    
      <button 
        className="back-button" 
        onClick={() => navigate('/wellness')}  
      >
        Back to Wellness
      </button>
    </div>
  );
};

export default Affirmations;
