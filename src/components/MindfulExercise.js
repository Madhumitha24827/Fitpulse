import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  
import './MindfulExercise.css';


const MindfulExercise = () => {
  const navigate = useNavigate();  
  const exercises = [
    {
      title: "Guided Mindfulness Meditation",
      description: "A soothing guided meditation session to help you relax and focus.",
      videoFile: "/Guided_Mindfulness_Meditation.mp4",
    },
    {
      title: "Gentle Yoga Flow",
      description: "15 Min Gentle Yoga Flow Full Body Stretch to Release Tension and designed to stretch, calm the mind and body.",
      videoFile: "/Gentle_Yoga_Flow.mp4",
    },
    {
      title: "Body Scan Meditation",
      description: "A practice to bring awareness to different parts of the body for relaxation and mindfulness.",
      videoFile: "/Guided_Body_Scan_Meditation.mp4",
    },
    {
      title: "Mindful Walking Meditation (20 Minute Guided Practice)",
      description: "A mindful walking exercise that encourages awareness of your surroundings and breath.",
      videoFile: "/Mindful_Walking_Meditation.mp4",
    },
    {
      title: "Progressive Muscle Relaxation",
      description: "A technique that involves tensing and relaxing different muscle groups to relieve stress.",
      videoFile: "/Progressive_Muscle_Relaxation.mp4",
    },
  ];

  const [selectedExercise, setSelectedExercise] = useState(null);

  const handleExerciseSelect = (exercise) => {
    setSelectedExercise(exercise);
  };

  return (
    <div className="mindful-exercises">

      <h3 className="mindful-exercises-heading">Mindful Exercises</h3>
      {!selectedExercise ? (
        <div>
          {exercises.map((exercise, index) => (
            <div 
              key={index} 
              className="exercise-item" 
              onClick={() => handleExerciseSelect(exercise)}
              style={{ cursor: 'pointer', marginBottom: '10px', padding: '10px', border: '1px solid #2f855a', borderRadius: '5px' }}
            >
              <h4>{exercise.title}</h4>
              <p>{exercise.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <h4>{selectedExercise.title}</h4>
          <p>{selectedExercise.description}</p>
          <video 
            controls 
            width="100%" 
            src={selectedExercise.videoFile} 
            style={{ marginTop: '10px', borderRadius: '8px', boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)' }}
          >
            Your browser does not support the video tag.
          </video>
          <br />
          <button 
            onClick={() => setSelectedExercise(null)} 
            style={{ marginTop: '10px', padding: '5px 10px', border: 'none', backgroundColor: '#2f855a', color: '#fff', borderRadius: '5px', cursor: 'pointer' }}
          >
            Back to Exercises
          </button>
        </div>
      )}

     
      <button 
        className="back-button" 
        onClick={() => navigate('/wellness')} 
      >
        Back to Wellness
      </button>
    </div>
  );
};

export default MindfulExercise;
