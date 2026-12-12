
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setMessageType('danger');
      setMessage('Please enter your email address and password.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/login/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: formData.email.trim(),
            password: formData.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.non_field_errors?.[0] ||
          'Invalid email address or password.'
        );
      }

      // Remove previous login tokens.
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      sessionStorage.removeItem('access');
      sessionStorage.removeItem('refresh');

      // Store tokens depending on Remember Me.
      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem('access', data.access);
      storage.setItem('refresh', data.refresh);

      setMessageType('success');
      setMessage('Login successful! Redirecting...');

      setTimeout(() => {
        navigate('/marketplace');
      }, 800);

    } catch (error) {
      setMessageType('danger');
      setMessage(
        error.message || 'Unable to connect to the server. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="py-5"
      style={{
        background: 'linear-gradient(135deg, #f3f8f2 0%, #ffffff 55%, #eaf5ec 100%)',
        minHeight: '85vh'
      }}
    >
      <div className="container py-lg-4">
        <div className="row align-items-center justify-content-center g-5">

          {/* LEFT INFORMATION SECTION */}
          <div className="col-lg-6">
            <div className="pe-lg-4">

              <span
                className="badge rounded-pill px-3 py-2 mb-4"
                style={{
                  backgroundColor: '#e0f1e5',
                  color: '#176b42',
                  fontSize: '0.85rem'
                }}
              >
                <i className="bi bi-leaf-fill me-2"></i>
                WELCOME TO AGRILINK
              </span>

              <h1
                className="fw-bold mb-4"
                style={{
                  color: '#103d29',
                  fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                  lineHeight: '1.15',
                  letterSpacing: '-1.5px'
                }}
              >
                Your agricultural
                <span style={{ color: '#26945b' }}> opportunities </span>
                start here.
              </h1>

              <p
                className="text-secondary mb-4"
                style={{
                  fontSize: '1.05rem',
                  lineHeight: '1.9',
                  maxWidth: '540px'
                }}
              >
                Sign in to connect with farmers, discover quality
                agricultural products, access farming supplies and
                grow your business through one connected marketplace.
              </p>

              <div className="d-flex flex-column gap-4 mt-5">

                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-4 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '55px',
                      height: '55px',
                      backgroundColor: '#e2f2e7',
                      color: '#176b42'
                    }}
                  >
                    <i className="bi bi-shop fs-4"></i>
                  </div>

                  <div>
                    <h6 className="fw-bold mb-1" style={{ color: '#173b27' }}>
                      Explore the Marketplace
                    </h6>
                    <p className="text-secondary small mb-0">
                      Discover fresh produce and quality farming inputs.
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-4 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '55px',
                      height: '55px',
                      backgroundColor: '#e2f2e7',
                      color: '#176b42'
                    }}
                  >
                    <i className="bi bi-people fs-4"></i>
                  </div>

                  <div>
                    <h6 className="fw-bold mb-1" style={{ color: '#173b27' }}>
                      Connect with Buyers and Sellers
                    </h6>
                    <p className="text-secondary small mb-0">
                      Build valuable agricultural business relationships.
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-4 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '55px',
                      height: '55px',
                      backgroundColor: '#e2f2e7',
                      color: '#176b42'
                    }}
                  >
                    <i className="bi bi-truck fs-4"></i>
                  </div>

                  <div>
                    <h6 className="fw-bold mb-1" style={{ color: '#173b27' }}>
                      Manage Your Orders
                    </h6>
                    <p className="text-secondary small mb-0">
                      Keep track of your marketplace activities.
                    </p>
                  </div>
                </div>

              </div>

              <div
                className="d-flex align-items-center gap-2 mt-5 pt-4 border-top"
                style={{ color: '#176b42' }}
              >
                <i className="bi bi-shield-check fs-4"></i>
                <span className="small fw-semibold">
                  A connected marketplace for agricultural opportunities.
                </span>
              </div>

            </div>
          </div>

          {/* RIGHT LOGIN CARD */}
          <div className="col-lg-5 col-xl-4">
            <div
              className="bg-white rounded-4 p-4 p-md-5"
              style={{
                boxShadow: '0 20px 60px rgba(16, 61, 41, 0.10)',
                border: '1px solid #e9f0e9'
              }}
            >

              <div className="text-center mb-4">
                <div
                  className="rounded-4 d-inline-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: '65px',
                    height: '65px',
                    backgroundColor: '#176b42',
                    color: '#ffffff'
                  }}
                >
                  <i className="bi bi-flower1 fs-2"></i>
                </div>

                <h2 className="fw-bold mb-2" style={{ color: '#103d29' }}>
                  Welcome Back!
                </h2>

                <p className="text-secondary small mb-0">
                  Sign in to continue to your AgriLink account.
                </p>
              </div>

              {/* FEEDBACK MESSAGE */}
              {message && (
                <div
                  className={`alert alert-${messageType} rounded-3 small`}
                  role="alert"
                >
                  <i className={`bi ${
                    messageType === 'danger'
                      ? 'bi-exclamation-circle'
                      : messageType === 'success'
                      ? 'bi-check-circle'
                      : 'bi-info-circle'
                  } me-2`}></i>
                  {message}
                </div>
              )}

              {/* LOGIN FORM */}
              <form onSubmit={handleSubmit}>

                <div className="mb-4">
                  <label className="form-label fw-semibold small">
                    Email Address
                  </label>

                  <div className="input-group">
                    <span
                      className="input-group-text bg-light border-end-0"
                      style={{ color: '#176b42' }}
                    >
                      <i className="bi bi-envelope"></i>
                    </span>

                    <input
                      type="email"
                      name="email"
                      className="form-control bg-light border-start-0 py-3"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label className="form-label fw-semibold small mb-0">
                      Password
                    </label>

                    <Link
                      to="/forgot-password"
                      className="small text-decoration-none fw-semibold"
                      style={{ color: '#176b42' }}
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <div className="input-group">
                    <span
                      className="input-group-text bg-light border-end-0"
                      style={{ color: '#176b42' }}
                    >
                      <i className="bi bi-lock"></i>
                    </span>

                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      className="form-control bg-light border-start-0 border-end-0 py-3"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="input-group-text bg-light border-start-0"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      style={{ color: '#176b42' }}
                    >
                      <i className={`bi ${
                        showPassword ? 'bi-eye-slash' : 'bi-eye'
                      }`}></i>
                    </button>
                  </div>
                </div>

                <div className="d-flex align-items-center mb-4">
                  <input
                    type="checkbox"
                    className="form-check-input me-2"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />

                  <label
                    className="form-check-label small text-secondary"
                    htmlFor="rememberMe"
                  >
                    Remember me
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-lg w-100 text-white fw-semibold rounded-3 py-3"
                  style={{
                    backgroundColor: '#176b42',
                    border: 'none'
                  }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Signing In...
                    </>
                  ) : (
                    <>
                      Sign In
                      <i className="bi bi-arrow-right ms-2"></i>
                    </>
                  )}
                </button>

              </form>

              <div className="text-center my-4">
                <div className="d-flex align-items-center gap-3">
                  <hr className="flex-grow-1" />
                  <span className="text-secondary small text-nowrap">
                    New to AgriLink?
                  </span>
                  <hr className="flex-grow-1" />
                </div>
              </div>

              <Link
                to="/register"
                className="btn btn-outline-success btn-lg w-100 rounded-3 py-3 fw-semibold"
              >
                <i className="bi bi-person-plus me-2"></i>
                Create an Account
              </Link>

              <p
                className="text-center text-secondary mt-4 mb-0"
                style={{ fontSize: '0.76rem', lineHeight: '1.8' }}
              >
                By signing in, you agree to AgriLink's{' '}
                <Link
                  to="/terms"
                  className="text-decoration-none fw-semibold"
                  style={{ color: '#176b42' }}
                >
                  Terms of Service
                </Link>
                {' '}and{' '}
                <Link
                  to="/privacy"
                  className="text-decoration-none fw-semibold"
                  style={{ color: '#176b42' }}
                >
                  Privacy Policy
                </Link>.
              </p>

            </div>

            <p className="text-center text-secondary small mt-4">
              <i className="bi bi-shield-lock me-1"></i>
              Your account security matters to us.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
