import React, { useState } from 'react';
import './Settings.css';
import { useNavigate } from 'react-router-dom';
import ChangePassword from './ChangePassword';

const Settings = () => {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [loading, setLoading] = useState(false); 
  const navigate = useNavigate();

  const handleChangePassword = () => {
    setIsChangingPassword(true);
  };

  const handlePasswordChanged = () => {
    setIsChangingPassword(false); 
    alert('Password changed successfully!');
  };

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete your account? This action cannot be undone.');
    if (!confirmDelete) return;

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5001/api/user/delete-account', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`, 
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete account. Please try again.');
      }

      const data = await response.json();
      alert(data.message || 'Account deleted successfully.');
      localStorage.removeItem('token'); 
      navigate('/');
    } catch (error) {
      alert(error.message || 'An error occurred while deleting the account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-container">
      <h1 className="settings-title">Settings</h1>

      <div className="settings-profile-section">
 
        <div className="settings-avatar">
          <img
            src="/profilepic.jpg" 
            alt="Profile"
            className="settings-profile-image"
          />
        </div>
      </div>

      {isChangingPassword ? (
        <ChangePassword onPasswordChanged={handlePasswordChanged} />
      ) : (
        <div className="settings-buttons">
          <button
            className="settings-btn"
            onClick={handleChangePassword}
            disabled={loading} 
          >
            Change Password
          </button>
          <button
            className="settings-btn"
            onClick={handleDeleteAccount}
            disabled={loading} 
          >
            {loading ? 'Deleting Account...' : 'Delete Account'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Settings;
