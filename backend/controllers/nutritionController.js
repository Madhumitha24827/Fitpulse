const Nutrition = require('../models/Nutrition');


exports.addFood = async (req, res) => {
  try {
    const { name, calories } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let nutrition = await Nutrition.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (nutrition) {
     
      nutrition.food.push({ name, calories: parseInt(calories) });
      nutrition.totalCaloriesConsumed += parseInt(calories);
    } else {
      
      nutrition = new Nutrition({
        userId: req.userId,
        food: [{ name, calories: parseInt(calories) }],
        totalCaloriesConsumed: parseInt(calories),
        totalGlasses: 0,
      });
    }

    await nutrition.save();
    res.status(201).json(nutrition);
  } catch (error) {
    res.status(500).json({ error: 'Error adding food' });
  }
};


exports.getTodayFoods = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nutrition = await Nutrition.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (!nutrition) {
      return res.status(404).json({ message: 'No food entries found for today.' });
    }

    res.status(200).json({ 
      foods: nutrition.food,
      totalCaloriesConsumed: nutrition.totalCaloriesConsumed 
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching today\'s food' });
  }
};


exports.deleteFood = async (req, res) => {
  try {
    const { foodId } = req.params;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nutrition = await Nutrition.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (!nutrition) {
      return res.status(404).json({ message: 'No nutrition entry found for today.' });
    }

   
    const foodIndex = nutrition.food.findIndex(food => food._id.toString() === foodId);
    if (foodIndex === -1) {
      return res.status(404).json({ message: 'Food item not found.' });
    }

   
    const [removedFood] = nutrition.food.splice(foodIndex, 1);
    nutrition.totalCaloriesConsumed -= removedFood.calories;

    await nutrition.save();
    res.status(200).json(nutrition);
  } catch (error) {
    res.status(500).json({ error: 'Error deleting food item' });
  }
};


exports.addWater = async (req, res) => {
  try {
    const { glasses } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let nutrition = await Nutrition.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (nutrition) {
      
      nutrition.water.push({ glasses: parseInt(glasses) });
      nutrition.totalGlasses += parseInt(glasses);
    } else {
      
      nutrition = new Nutrition({
        userId: req.userId,
        water: [{ glasses: parseInt(glasses) }],
        totalCaloriesConsumed: 0,
        totalGlasses: parseInt(glasses),
      });
    }

    await nutrition.save();
    res.status(201).json(nutrition);
  } catch (error) {
    res.status(500).json({ error: 'Error adding water' });
  }
};


exports.getTodayWater = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nutrition = await Nutrition.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (!nutrition) {
      return res.status(404).json({ message: 'No water entry found for today.' });
    }

    res.status(200).json({ 
      totalGlasses: nutrition.totalGlasses,
      waterGoal: nutrition.waterGoal 
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching today\'s water intake' });
  }
};

