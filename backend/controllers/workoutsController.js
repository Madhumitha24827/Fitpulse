const Workout = require('../models/Workout');

exports.addWorkout = (req, res) => {
  const { exercises } = req.body;
  const totalMinutes = exercises.reduce((sum, ex) => sum + parseFloat(ex.minutes), 0);
  const totalCaloriesBurned = exercises.reduce((sum, ex) => sum + parseFloat(ex.caloriesBurned), 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  Workout.findOne({ userId: req.userId, date: { $gte: today } })
    .then((workout) => {
      if (workout) {
        
        workout.exercises.push(...exercises);
        workout.totalMinutes += totalMinutes;
        workout.totalCaloriesBurned += totalCaloriesBurned;
      } else {
        
        workout = new Workout({
          userId: req.userId,
          exercises,
          totalMinutes,
          totalCaloriesBurned,
        });
      }
      return workout.save();
    })
    .then((savedWorkout) => {
      res.status(201).json(savedWorkout);
    })
    .catch((error) => {
      res.status(500).json({ error: 'Error saving workout' });
    });
};

exports.getTodayWorkouts = (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); 

  Workout.findOne({ userId: req.userId, date: { $gte: today } })
    .then((workout) => {
      if (!workout) {
        return res.status(404).json({ message: 'No workouts found for today.' });
      }
      res.status(200).json({ exercises: workout.exercises });
    })
    .catch((error) => {
      res.status(500).json({ error: 'Error fetching today\'s workouts' });
    });
};

exports.deleteExercise = (req, res) => {
  const { exerciseId } = req.params;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  Workout.findOne({ userId: req.userId, date: { $gte: today } })
    .then((workout) => {
      if (!workout) {
        return res.status(404).json({ message: 'No workout found for today.' });
      }

      const exerciseIndex = workout.exercises.findIndex((ex) => ex._id.toString() === exerciseId);
      if (exerciseIndex === -1) {
        return res.status(404).json({ message: 'Exercise not found.' });
      }

      const [removedExercise] = workout.exercises.splice(exerciseIndex, 1);
      workout.totalMinutes -= removedExercise.minutes;
      workout.totalCaloriesBurned -= removedExercise.caloriesBurned;

      return workout.save();
    })
    .then((updatedWorkout) => {
      res.status(200).json(updatedWorkout);
    })
    .catch((error) => {
      res.status(500).json({ error: 'Error deleting exercise' });
    });
};

