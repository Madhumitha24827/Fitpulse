import React, { useState, useEffect } from 'react';
import './Nutrition.css';

function Nutrition() {
  const [foods, setFoods] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);
  const [waterIntake, setWaterIntake] = useState(0);
  const [newFood, setNewFood] = useState({ name: '', calories: '' });
  const [newWater, setNewWater] = useState('');

  useEffect(() => {
    fetchFoods();
    fetchWater();
  }, []);

  const fetchFoods = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/nutrition/food', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      
      
      if (Array.isArray(data.foods)) {
        setFoods(data.foods);
        setTotalCalories(data.totalCaloriesConsumed);
      } else {
        setFoods([]); 
      }
    } catch (error) {
      console.error('Error fetching foods:', error);
      setFoods([]); 
    }
  };
  

  const fetchWater = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/nutrition/water', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      setWaterIntake(data.totalGlasses);
  
    } catch (error) {
      console.error('Error fetching water intake:', error);
    }
  };

  const addFood = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5001/api/nutrition/food', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(newFood),
      });
      if (response.ok) {
        setNewFood({ name: '', calories: '' });
        fetchFoods();
      }
    } catch (error) {
      console.error('Error adding food:', error);
    }
  };

  const deleteFood = async (foodId) => {
    try {
      const response = await fetch(`http://localhost:5001/api/nutrition/food/${foodId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (response.ok) {
        fetchFoods();
      }
    } catch (error) {
      console.error('Error deleting food:', error);
    }
  };

  const addWater = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5001/api/nutrition/water', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ glasses: newWater }),
      });
      if (response.ok) {
        setNewWater('');
        fetchWater();
      }
    } catch (error) {
      console.error('Error adding water:', error);
    }
  };

  return (
    <div className="nutrition">

      
      <div className="section">
        <h2>Food Intake</h2>
        <form onSubmit={addFood}>
          <input
            type="text"
            placeholder="Food name"
            value={newFood.name}
            onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Calories"
            value={newFood.calories}
            onChange={(e) => setNewFood({ ...newFood, calories: e.target.value })}
            required
          />
          <button type="submit">Add Food</button>
        </form>
        <ul>
  {Array.isArray(foods) && foods.length > 0 ? (
    foods.map((food) => (
      <li key={food._id}>
        {food.name} - {food.calories} calories
        <button onClick={() => deleteFood(food._id)}>Delete</button>
      </li>
    ))
  ) : (
    <li>No food entries found for today</li>
  )}
</ul>

        <p>Total Calories: {totalCalories}</p>
      </div>

      <div className="section">
        <h2>Water Intake</h2>
        <form onSubmit={addWater}>
          <input
            type="number"
            placeholder="Glasses of water"
            value={newWater}
            onChange={(e) => setNewWater(e.target.value)}
            required
          />
          <button type="submit">Add Water</button>
        </form>
        <p>Total Glasses: {waterIntake}</p>
       
      </div>

    </div>
  );
}

export default Nutrition;