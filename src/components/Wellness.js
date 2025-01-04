import React, { useState } from 'react'; 
import { useNavigate } from 'react-router-dom'; 
import './Wellness.css';


const Wellness = () => {
  const navigate = useNavigate(); 
  const [selectedMood, setSelectedMood] = useState(null); 

  const moods = [
    { icon: "😊", label: "Happy" },
    { icon: "😐", label: "Neutral" },
    { icon: "😞", label: "Sad" },
  ];

  const handleMoodSelect = (label) => {
    setSelectedMood(label);
  };

  return (
    <div className="Wellness">

      <div className="wellness-container">
        <h2>Welcome to Your Wellness Space</h2>

        <div className="mood-section">
          <h3>How's your mood today?</h3>
          <div className="mood-options">
            {moods.map((mood) => (
              <span
                key={mood.label}
                className={selectedMood === mood.label ? "selected" : ""}
                onClick={() => handleMoodSelect(mood.label)}
              >
                {mood.icon}
              </span>
            ))}
          </div>
        </div>

        <div className="wellness-actions">
          <button
            className="wellness-button"
            onClick={() => navigate('/affirmations')}
          >
            Daily Affirmations
          </button>

          <button
            className="wellness-button"
            onClick={() => navigate('/mindful-exercise')}
          >
            Mindful Exercises
          </button>
        </div>
      </div>
    </div>
  );
};

export default Wellness;
