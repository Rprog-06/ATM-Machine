import React, { useState } from 'react';
import { atmAPI } from '../services/api';

const LoginScreen = ({ onLogin, onRegister }) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!accountNumber || !pin) {
      setError('Please enter both account number and PIN');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Login to get authentication token
      const response = await atmAPI.login(accountNumber, pin);
      const { token } = response.data;
      onLogin({ accountNumber, token });
    } catch (err) {
      setError('Invalid account number or PIN');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="atm-screen">
      <h2 className="atm-title">Welcome to ATM</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Account Number</label>
          <input
            type="text"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="Enter your account number"
            disabled={loading}
          />
        </div>
        
        <div className="form-group">
          <label>PIN</label>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Enter your PIN"
            maxLength="4"
            disabled={loading}
          />
        </div>
        
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Validating...' : 'Login'}
        </button>
      </form>
      
      <div style={{ marginTop: '20px', textAlign: 'center', color: '#bdc3c7' }}>
        <p>Demo Accounts:</p>
        <p>Account: 100001, PIN: 1234</p>
        <p>Account: 100002, PIN: 4321</p>
      </div>

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p style={{ color: '#bdc3c7', marginBottom: '10px' }}>Don't have an account?</p>
        <button 
          type="button" 
          className="btn btn-secondary"
          onClick={onRegister}
          disabled={loading}
        >
          Create New Account
        </button>
      </div>
    </div>
  );
};

export default LoginScreen;
