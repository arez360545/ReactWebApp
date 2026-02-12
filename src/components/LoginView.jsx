import React from 'react';

const LoginView = () => {
  return (
    <div className="login-view">
      <div className="login-container">
        <div className="login-header">
          <span className="login-icon">🔐</span>
          <h2>Welcome Back!</h2>
          <p>Sign in to manage your expenses</p>
        </div>

        <form className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Password"
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Sign In
          </button>
        </form>

        <div className="login-footer">
          <p>Don't have an account? <a href="#signup">Sign up</a></p>
          <p><a href="#forgot">Forgot password?</a></p>
        </div>

        <div className="login-note">
          <small>🚧 This is a demo. Authentication coming soon!</small>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
