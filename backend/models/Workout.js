const mongoose=require('mongoose');

const WorkoutSchema=new mongoose.Schema({
  userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
  date:{type: Date, default: Date.now},
  exercises:[{
    name: {type: String, required: true},
    minutes: {type: Number,required: true},
    caloriesBurned: {type: Number, required: true},
  }],
  totalMinutes:{type: Number, required: true},
  totalCaloriesBurned: {type: Number,required: true}
});

module.exports=mongoose.model('Workout', WorkoutSchema);


