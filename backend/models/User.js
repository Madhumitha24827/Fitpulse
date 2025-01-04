const mongoose=require('mongoose');

const UserSchema= new mongoose.Schema({
  name: {type: String, required: true},
  email: {type: String, required: true, unique: true},
  password: {type: String, required: true},
  currentWeight: {type: Number, required: true},
  currentHeight: {type: Number, required: true},
  caloriesGoal: {type: Number, required: true},
});

module.exports=mongoose.model('User', UserSchema);