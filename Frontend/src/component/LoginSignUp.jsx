import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const LoginSignUp = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
// new added
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!isLogin && !formData.name) {
      return setError('Name is required');
    }
    if (!formData.email || !formData.password) {
      return setError('All fields are required');
    }

    try {
      const endpoint = isLogin ? 'login' : 'signup';
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Store user data and redirect
      localStorage.setItem('user', JSON.stringify(data));
      toast.success(`${isLogin ? 'Login' : 'Signup'} successful!`);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      toast.error(err.message || 'Authentication failed');
    }
  };
// new added end
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">{isLogin ? 'Login' : 'Sign Up'}</h2>
        
        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name" className="form-label">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="form-input"
              />
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={isLogin ? "Enter your password" : "Create a password"}
              className="form-input"
            />
          </div>
          
          <button type="submit" className="auth-button">
            {isLogin ? 'Login' : 'Continue'}
          </button>
        </form>
        
        <div className="auth-footer">
          {isLogin ? (
            <>Don't have an account? <button type="button" className="auth-link" onClick={() => setIsLogin(false)}>Sign up here</button></>
          ) : (
            <>Already have an account? <button type="button" className="auth-link" onClick={() => setIsLogin(true)}>Login here</button></>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;