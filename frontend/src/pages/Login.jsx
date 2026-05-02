import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '100px' }}>
      <div className="card">
        <h1 style={{ marginBottom: '24px', textAlign: 'center' }}>Login</h1>
        {error && <p style={{ color: '#dc2626', marginBottom: '16px' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
        </form>
        <p style={{ marginTop: '20px', textAlign: 'center', color: '#64748b' }}>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
        <div style={{ marginTop: '24px', padding: '16px', background: '#f1f5f9', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '8px' }}>Demo Accounts:</h4>
          <p style={{ fontSize: '14px', marginBottom: '4px' }}>Admin: admin@example.com / admin123</p>
          <p style={{ fontSize: '14px', marginBottom: '4px' }}>Agent: agent@example.com / agent123</p>
          <p style={{ fontSize: '14px' }}>User: user@example.com / user123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
