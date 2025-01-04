import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/workouts" className="nav-link">Workouts</Link>
        <Link to="/nutrition" className="nav-link">Nutrition</Link>
        <Link to="/wellness" className="nav-link">Wellness</Link>
        <Link to="/settings" className="nav-link">Settings</Link>
        <button onClick={handleSignOut} className="sign-out-btn">Sign Out</button>
      </div>
    </nav>
  );
}

export default Navbar;