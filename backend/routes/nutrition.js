const express = require('express');
const router = express.Router();
const nutritionController = require('../controllers/nutritionController');
const authMiddleware = require('../middleware/auth');


router.use(authMiddleware);
router.post('/food', nutritionController.addFood);
router.get('/food', nutritionController.getTodayFoods);
router.delete('/food/:foodId', nutritionController.deleteFood);
router.post('/water', nutritionController.addWater);
router.get('/water', nutritionController.getTodayWater);

module.exports = router;
