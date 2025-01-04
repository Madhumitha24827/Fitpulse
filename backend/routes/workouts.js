const express = require('express');
const router = express.Router();
const workoutsController = require('../controllers/workoutsController');
const authMiddleware = require('../middleware/auth');


router.post('/', authMiddleware, workoutsController.addWorkout);

router.get('/today', authMiddleware, workoutsController.getTodayWorkouts);

router.delete('/:exerciseId', authMiddleware, workoutsController.deleteExercise);

module.exports = router;

