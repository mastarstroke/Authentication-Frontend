import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const API_URL = 'http://localhost:5000';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Check for existing token on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      fetchUser(token);
    }
  }, []);

  const fetchUser = async (token) => {
    try {
      const response = await fetch(`${API_URL}/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        localStorage.removeItem('authToken');
      }
    } catch (error) {
      console.error('Fetch user error:', error);
      localStorage.removeItem('authToken');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const endpoint = isLogin ? '/login' : '/register';
    
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.details?.[0]?.msg || 'Authentication failed');
      }

      if (isLogin) {
        localStorage.setItem('authToken', data.token);
        setUser(data.user);
        setSuccess('Login successful! Redirecting...');
        setTimeout(() => setSuccess(''), 3000);
        setEmail('');
        setPassword('');
      } else {
        setSuccess('Registration successful! Please login.');
        setTimeout(() => {
          setIsLogin(true);
          setSuccess('');
        }, 2000);
        setEmail('');
        setPassword('');
      }
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    setSuccess('Logged out successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  if (user) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <div className="bg-success bg-gradient rounded-circle p-3 d-inline-flex mb-3">
                    <i className="bi bi-person-check fs-1 text-white"></i>
                  </div>
                  <h2 className="fw-bold mb-1">Welcome back!</h2>
                  <p className="text-muted">You're successfully logged in</p>
                </div>

                <div className="bg-light rounded-3 p-4 mb-4">
                  <div className="d-flex align-items-center mb-3">
                    <i className="bi bi-envelope-fill text-primary fs-5 me-3"></i>
                    <div>
                      <small className="text-muted d-block">Email Address</small>
                      <strong className="fs-6">{user.email}</strong>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <i className="bi bi-person-fill text-primary fs-5 me-3"></i>
                    <div>
                      <small className="text-muted d-block">User ID</small>
                      <strong className="fs-6">#{user.id}</strong>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleLogout} 
                  className="btn btn-danger w-100 py-2 fw-bold"
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              {/* Header */}
              <div className="text-center mb-4">
                <div className="bg-primary bg-gradient rounded-circle p-3 d-inline-flex mb-3">
                  <i className="bi bi-person-plus fs-1 text-white"></i>
                </div>
                <h2 className="fw-bold mb-1">
                  {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-muted">
                  {isLogin 
                    ? 'Please sign in to continue' 
                    : 'Register to get started'}
                </p>
              </div>

              {/* Alerts */}
              {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {error}
                  <button type="button" className="btn-close" onClick={() => setError('')}></button>
                </div>
              )}
              
              {success && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  {success}
                  <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    <i className="bi bi-envelope me-2"></i>
                    Email Address
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="bi bi-envelope-fill text-muted"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="user@example.com"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold">
                    <i className="bi bi-lock me-2"></i>
                    Password
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="bi bi-lock-fill text-muted"></i>
                    </span>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isLogin ? "Enter your password" : "Minimum 6 characters"}
                      required
                      disabled={loading}
                      minLength={!isLogin ? 6 : undefined}
                    />
                  </div>
                  {!isLogin && (
                    <div className="form-text mt-2">
                      <i className="bi bi-info-circle me-1"></i>
                      Password must be at least 6 characters
                    </div>
                  )}
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg w-100 mb-3 fw-bold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className={`bi ${isLogin ? 'bi-box-arrow-in-right' : 'bi-person-plus'} me-2`}></i>
                      {isLogin ? 'Sign In' : 'Register'}
                    </>
                  )}
                </button>

                <div className="text-center">
                  <button 
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="btn btn-link text-decoration-none"
                  >
                    <i className="bi bi-arrow-repeat me-1"></i>
                    {isLogin 
                      ? "Don't have an account? Create one" 
                      : "Already have an account? Sign in"}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Footer note */}
          <div className="text-center mt-4">
            <small className="text-white-50">
              <i className="bi bi-shield-lock me-1"></i>
              Secure authentication system
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;