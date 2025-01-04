import React, { useState, useEffect } from 'react';
import './Workouts.css';


function Workouts() {
  const [dashboardData, setDashboardData] = useState({
    caloriesGoal: 0,
    caloriesBurned: 0,
    foodCalories: 0,
    exerciseMinutes: 0,
  });
  const [todayExercises, setTodayExercises] = useState([]);
  const [newExercise, setNewExercise] = useState({
    name: '',
    minutes: '',
    caloriesBurned: '',
  });

  const updateDashboard = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error("No token found. Please log in.");
      return;
    }

    try {
      const response = await fetch('http://localhost:5001/api/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      } else {
        console.error("Failed to fetch dashboard data:", response.status);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const fetchTodayExercises = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5001/api/workouts/today', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTodayExercises(data.exercises || []);
      } else {
        console.error("Failed to fetch today's exercises");
      }
    } catch (error) {
      console.error('Error fetching today’s exercises:', error);
    }
  };

  const deleteExercise = async (exerciseId) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5001/api/workouts/${exerciseId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setTodayExercises((prevExercises) =>
          prevExercises.filter((exercise) => exercise._id !== exerciseId)
        );
        updateDashboard();
      } else {
        console.error("Failed to delete exercise");
      }
    } catch (error) {
      console.error('Error deleting exercise:', error);
    }
  };

  useEffect(() => {
    updateDashboard();
    fetchTodayExercises();
  }, []);

  const handleAddExercise = async () => {
    if (newExercise.name && newExercise.minutes && newExercise.caloriesBurned) {
      try {
        const token = localStorage.getItem('token');

        const response = await fetch('http://localhost:5001/api/workouts', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ exercises: [newExercise] }),
        });

        if (response.ok) {
          setNewExercise({ name: '', minutes: '', caloriesBurned: '' });
          await updateDashboard();
          await fetchTodayExercises();
        } else {
          console.error('Failed to add exercise');
        }
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const totalMinutes = todayExercises.reduce((sum, exercise) => sum + parseFloat(exercise.minutes), 0);
  const totalCalories = todayExercises.reduce((sum, exercise) => sum + parseFloat(exercise.caloriesBurned), 0);

  return (
    <div className="workouts">

      <h1>Workout Tracker</h1>

      <div className="card add-workout">
        <h2>Add Workout</h2>
        <div className="form-group">
          <label htmlFor="exercise">Exercise</label>
          <input
            id="exercise"
            value={newExercise.name}
            onChange={(e) => setNewExercise({ ...newExercise, name: e.target.value })}
            placeholder="Enter exercise name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="minutes">Minutes</label>
          <input
            id="minutes"
            type="number"
            value={newExercise.minutes}
            onChange={(e) => setNewExercise({ ...newExercise, minutes: e.target.value })}
            placeholder="Duration"
          />
        </div>
        <div className="form-group">
          <label htmlFor="calories">Calories Burned</label>
          <input
            id="calories"
            type="number"
            value={newExercise.caloriesBurned}
            onChange={(e) => setNewExercise({ ...newExercise, caloriesBurned: e.target.value })}
            placeholder="Calories"
          />
        </div>
        <button onClick={handleAddExercise} className="add-btn">Add Exercise</button>
      </div>

      <div className="card exercise-list">
        <h2>Today's Exercises</h2>
        <table>
          <thead>
            <tr>
              <th>Exercise</th>
              <th>Minutes</th>
              <th>Calories Burned</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {todayExercises.map((exercise) => (
              <tr key={exercise._id}>
                <td>{exercise.name}</td>
                <td>{exercise.minutes}</td>
                <td>{exercise.caloriesBurned}</td>
                <td>
                  <button onClick={() => deleteExercise(exercise._id)} className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="total-stats">
          <span>Total: {totalMinutes} minutes, {totalCalories} calories</span>
        </div>
      </div>
    </div>
  );
}

export default Workouts;
