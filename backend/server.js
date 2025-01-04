const http = require('http');
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const workoutsRoutes = require('./routes/workouts');
const userRoutes = require('./routes/user');
const nutritionRoutes = require('./routes/nutrition');
require('dotenv').config();


connectDB();

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/workouts', workoutsRoutes);
app.use('/api/user', userRoutes);
app.use('/api/nutrition', nutritionRoutes);


const server = http.createServer(app);

const PORT = 5001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
