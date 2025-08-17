import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode'; // Changed from default import to named import
import './Login.css';
import { FaTimes, FaGoogle } from 'react-icons/fa';

function Login({ onClose, onLoginSuccess }) {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleGoogleLoginSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential); // Use jwtDecode instead of jwt_decode
      const user = {
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
      };
      setSuccessMessage('Login successful!');
      setError('');
      onLoginSuccess(user);
      console.log('Google Login successful:', user);
      setTimeout(() => onClose(), 2000);
    } catch (error) {
      console.error('Error decoding Google token:', error);
      setError('Failed to log in with Google. Please try again.');
    }
  };

  const handleGoogleLoginFailure = () => {
    setError('Google Login failed. Please try again.');
    console.log('Google Login failed');
  };

  return (
    <div className="login-overlay">
      <div className="login-popup">
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>
        <div className="login-header">
          <FaGoogle className="login-icon" />
          <h2>Login to Abdul's Chicken</h2>
        </div>
        <p className="login-subtitle">Sign in with your Google account to unlock delicious deals!</p>
        <div className="input-group">
          <GoogleLogin
            onSuccess={handleGoogleLoginSuccess}
            onError={handleGoogleLoginFailure}
            buttonText="Sign in with Google"
          />
          {error && <p className="error-message">{error}</p>}
          {successMessage && <p className="success-message">{successMessage}</p>}
        </div>
      </div>
    </div>
  );
}

export default Login;