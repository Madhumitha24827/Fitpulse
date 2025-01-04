const User = require('../models/User');
const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');

exports.getDashboardData = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);  
    
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999); 

    
    const workout = await Workout.findOne({
      userId: req.userId,
      date: { $gte: todayStart, $lte: todayEnd },  
    });

    const nutrition = await Nutrition.findOne({
      userId: req.userId,
      date: { $gte: todayStart, $lte: todayEnd },  
    });

    res.json({
      caloriesGoal: parseFloat(user.caloriesGoal),
      caloriesBurned: workout ? parseFloat(workout.totalCaloriesBurned) : 0,
      foodCalories: nutrition ? parseFloat(nutrition.totalCaloriesConsumed): 0, 
      exerciseMinutes: workout ? parseFloat(workout.totalMinutes) : 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dashboard data' });
  }
};


