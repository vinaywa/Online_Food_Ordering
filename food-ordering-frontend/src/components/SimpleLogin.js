import React, { useState } from 'react';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SimpleLogin = ({ onToggleForm }) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login(formData);
      const customer = {
        id: response.customerId,
        username: response.username,
        name: response.username,
        contact: ''
      };
      login(response.token, customer);
    } catch (err) {
      setError(err.response?.data || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #fef3e2 0%, #fce7e7 100%)',
    padding: '20px',
  };

  const formStyle = {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px',
  };

  const titleStyle = {
    textAlign: 'center',
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px',
  };

  const subtitleStyle = {
    textAlign: 'center',
    color: '#666',
    marginBottom: '30px',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    boxSizing: 'border-box',
  };

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: '#ea580c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: loading ? 'not-allowed' : 'pointer',
    opacity: loading ? 0.7 : 1,
  };

  const errorStyle = {
    color: '#dc2626',
    textAlign: 'center',
    marginBottom: '20px',
  };

  const linkStyle = {
    textAlign: 'center',
    marginTop: '20px',
    color: '#666',
  };

  const linkButtonStyle = {
    color: '#ea580c',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={titleStyle}>Welcome Back!</h2>
        <p style={subtitleStyle}>Sign in to your account to order delicious food</p>
        
        <div>
          <input
            id="username"
            name="username"
            type="text"
            required
            style={inputStyle}
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />
          
          <input
            id="password"
            name="password"
            type="password"
            required
            style={inputStyle}
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        {error && <div style={errorStyle}>{error}</div>}

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>

        <div style={linkStyle}>
          <span>Don't have an account? </span>
          <button type="button" onClick={onToggleForm} style={linkButtonStyle}>
            Sign up
          </button>
        </div>
      </form>
    </div>
  );
};

export default SimpleLogin;








