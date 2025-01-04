const User = require('../models/User');
const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');


exports.updateCaloriesGoal = async (req, res) => {
  const userId = req.userId; 
  const { caloriesGoal } = req.body;

  if (caloriesGoal == null) {
    return res.status(400).json({ message: 'Calories goal is required' });
  }

  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { caloriesGoal },
      { new: true } 
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'Calories goal updated', user });
  } catch (error) {
    console.error('Error updating calories goal:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.changePassword = async (req, res) => {
  const userId = req.userId; 
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Both current and new passwords are required' });
  }

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (currentPassword !== user.password) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Error changing password:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.deleteAccount = async (req, res) => {
  const userId = req.userId;

  try {
    
    await Workout.deleteMany({ userId });
    await Nutrition.deleteMany({ userId });

    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'Account and associated data deleted successfully' });
  } catch (error) {
    console.error('Error deleting user account:', error);
    res.status(500).json({ message: 'Error deleting user account' });
  }
};
