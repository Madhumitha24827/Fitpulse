import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Main from './components/Main-page';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import Workouts from './components/Workouts';
import Nutrition from './components/Nutrition';
import './App.css';

import Wellness from './components/Wellness';
import Affirmations from './components/Affirmations';
import MindfulExercise from './components/MindfulExercise';  
import Settings from './components/Settings';
import Navbar from './components/Navbar';



function App() {
  const isAuthenticated = () => {
    
    return localStorage.getItem('token') !== null;
  };

  const PrivateRoute = ({ children }) => {
    return isAuthenticated() ? children : <Navigate to="/login" />;
  };

  return (

      <Router>
        <div className="App">
       
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Navbar />
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/workouts"
              element={
                <PrivateRoute>
                   <Navbar />
                  <Workouts />
                </PrivateRoute>
              }
            />
            <Route
              path="/nutrition"
              element={
                <PrivateRoute>
                   <Navbar />
                  <Nutrition />
                </PrivateRoute>
              }
            />
            <Route
              path="/wellness"
              element={
                <PrivateRoute>
                   <Navbar />
                  <Wellness />
                </PrivateRoute>
              }
            />
            <Route path="/affirmations" element={<PrivateRoute><Navbar/><Affirmations /></PrivateRoute>} />
            <Route path="/mindful-exercise" element={<PrivateRoute><Navbar/><MindfulExercise /></PrivateRoute>} />
            <Route
              path="/settings"
              element={
                <PrivateRoute>
                   <Navbar />
                  <Settings />
                </PrivateRoute>
              }
            />
           
          </Routes>
        </div>
      </Router>

  );
}

export default App;
