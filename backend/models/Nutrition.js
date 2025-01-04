const mongoose = require('mongoose');

const NutritionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  food: [{
    name: { type: String, required: true },
    calories: { type: Number, required: true },
  }],
  water: [{
    glasses: { type: Number, required: true }
  }],
  totalCaloriesConsumed: { type: Number, default: 0 },
  totalGlasses: { type: Number, default: 0 },
});

module.exports = mongoose.model('Nutrition', NutritionSchema);
