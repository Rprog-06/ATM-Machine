import React, { useState } from 'react';
import { atmAPI } from '../services/api';

const RegisterScreen = ({ onRegister, onBackToLogin }) => {
  const [formData, setFormData] = useState({
    ownerName: '',
    accountNumber: '',
    pin: '',
    confirmPin: '',
    initialDeposit: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.ownerName || !formData.accountNumber || !formData.pin || !formData.confirmPin) {
      setError('Please fill in all required fields');
      return false;
    }

    if (formData.pin !== formData.confirmPin) {
      setError('PIN and Confirm PIN do not match');
      return false;
    }

    if (formData.pin.length !== 4) {
      setError('PIN must be exactly 4 digits');
      return false;
    }

    if (!/^\d+$/.test(formData.pin)) {
      setError('PIN must contain only numbers');
      return false;
    }

    if (formData.accountNumber.length < 6) {
      setError('Account number must be at least 6 digits');
      return false;
    }

    if (!/^\d+$/.test(formData.accountNumber)) {
      setError('Account number must contain only numbers');
      return false;
    }

    if (formData.initialDeposit && parseFloat(formData.initialDeposit) < 0) {
      setError('Initial deposit cannot be negative');
      return false;
    }

    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const initialDeposit = formData.initialDeposit ? parseFloat(formData.initialDeposit) : 0;
      
      await atmAPI.register(
        formData.ownerName,
        formData.accountNumber,
        formData.pin,
        initialDeposit
      );

      setSuccess(`Account ${formData.accountNumber} created successfully! You can now login.`);
      
      // Clear form
      setFormData({
        ownerName: '',
        accountNumber: '',
        pin: '',
        confirmPin: '',
        initialDeposit: ''
      });

      // Auto-redirect to login after 2 seconds
      setTimeout(() => {
        onBackToLogin();
      }, 2000);

    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Registration failed. Account number may already exist.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="atm-screen">
      <h2 className="atm-title">Create New Account</h2>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="ownerName"
            value={formData.ownerName}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label>Account Number *</label>
          <input
            type="text"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleInputChange}
            placeholder="Enter desired account number (min 6 digits)"
            disabled={loading}
            required
          />
        </div>
        
        <div className="form-group">
          <label>PIN *</label>
          <input
            type="password"
            name="pin"
            value={formData.pin}
            onChange={handleInputChange}
            placeholder="Enter 4-digit PIN"
            maxLength="4"
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label>Confirm PIN *</label>
          <input
            type="password"
            name="confirmPin"
            value={formData.confirmPin}
            onChange={handleInputChange}
            placeholder="Confirm your PIN"
            maxLength="4"
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label>Initial Deposit (Optional)</label>
          <input
            type="number"
            name="initialDeposit"
            value={formData.initialDeposit}
            onChange={handleInputChange}
            placeholder="Enter initial deposit amount"
            min="0"
            step="0.01"
            disabled={loading}
          />
        </div>
        
        <button 
          type="submit" 
          className="btn btn-success"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
        
        <button 
          type="button" 
          className="btn btn-secondary"
          onClick={onBackToLogin}
          disabled={loading}
        >
          Back to Login
        </button>
      </form>
    </div>
  );
};

export default RegisterScreen;
