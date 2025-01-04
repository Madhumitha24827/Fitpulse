import React, { useEffect, useState } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    caloriesGoal: 0,
    caloriesBurned: 0,
    foodCalories: 0,
    exerciseMinutes: 0,
  });

  const [todayExercises, setTodayExercises] = useState([]);
  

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


  useEffect(() => {
    updateDashboard(); 
    fetchTodayExercises(); 
  }, []); 

  const remainingCalories = dashboardData.caloriesGoal - dashboardData.foodCalories + dashboardData.caloriesBurned;

  const handleUpdateGoal = async () => {
    const newGoal = prompt('Enter your new calorie goal:');
    
    if (newGoal && !isNaN(newGoal)) {
      try {
        const token = localStorage.getItem('token'); 
        const response = await fetch('http://localhost:5001/api/user/update-calories-goal', {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ caloriesGoal: Number(newGoal) }),  
        });

        if (response.ok) {
          alert('Calorie goal updated successfully!');
          await updateDashboard();  
        } else {
          console.error('Failed to update calorie goal');
        }
      } catch (error) {
        console.error('Error updating calorie goal:', error);
      }
    } else {
      alert('Please enter a valid number.');
    }
  };

  return (
    <div className="dashboard">
      <button id="goal-button" onClick={handleUpdateGoal}>Update Goal</button>
      <main className="dashboard-content">
        <div className="dashboard-grid">
          <div className="card calories-overview">
            <h2>Calories Overview</h2>
            <div className="calories-stats">
              <div className="stat">
                <span className="stat-label">Goal</span>
                <span className="stat-value">{dashboardData.caloriesGoal}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Food</span>
                <span className="stat-value">{dashboardData.foodCalories}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Exercise</span>
                <span className="stat-value">{dashboardData.caloriesBurned}</span>
              </div>
            </div>
          </div>

          <div className="card today-activity">
            <h2>Today's Activity</h2>
            <div className="activity-stats">
              <div className="stat">
                <span className="stat-label">Exercise Minutes</span>
                <span className="stat-value">{dashboardData.exerciseMinutes}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Calories Remaining</span>
                <span className="stat-value">{remainingCalories}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
