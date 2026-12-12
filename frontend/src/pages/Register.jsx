import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    accountType: '',
    businessName: '',
    location: '',
    password: '',
    confirmPassword: '',
    terms: false
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');

  const accountTypes = [
    {
      value: 'Farmer',
      icon: 'bi-flower2',
      description: 'Sell agricultural produce.'
    },
    {
      value: 'Buyer',
      icon: 'bi-cart3',
      description: 'Purchase produce and supplies.'
    },
    {
      value: 'Supplier',
      icon: 'bi-box-seam',
      description: 'Sell farming inputs and equipment.'
    },
    {
      value: 'Wholesaler',
      icon: 'bi-shop',
      description: 'Buy and sell in bulk.'
    },
    {
      value: 'Retailer',
      icon: 'bi-basket',
      description: 'Source products for resale.'
    },
    {
      value: 'Cooperative',
      icon: 'bi-people',
      description: 'Manage collective trading.'
    }
  ];

  const counties = [
    'Nairobi',
    'Kiambu',
    'Nakuru',
    'Nyeri',
    'Meru',
    'Uasin Gishu',
    'Kisumu',
    'Kakamega',
    'Mombasa',
    'Machakos',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });

    setMessage('');
  };

  // REGISTER USER THROUGH DJANGO API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.accountType) {
      setMessageType('danger');
      setMessage('Please select your account type.');
      return;
    }

    if (formData.password.length < 8) {
      setMessageType('danger');
      setMessage('Your password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessageType('danger');
      setMessage('Your passwords do not match. Please try again.');
      return;
    }

    if (!formData.terms) {
      setMessageType('danger');
      setMessage('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }

    // Split full name into first and last name
    const nameParts = formData.fullName.trim().split(/\s+/);
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ');

    // Generate a unique username from the email
    const emailPrefix = formData.email
      .trim()
      .split('@')[0]
      .replace(/[^a-zA-Z0-9@.+_-]/g, '');

    const username = `${emailPrefix}_${Date.now().toString().slice(-6)}`;

    // Match frontend account type to Django role
    const role = formData.accountType.toLowerCase();

    // Prepare data expected by Django RegisterSerializer
    const registrationData = {
      username,
      email: formData.email.trim(),
      first_name: firstName,
      last_name: lastName,
      password: formData.password,
      confirm_password: formData.confirmPassword,
      role,
      phone_number: formData.phone.trim(),
      location: formData.location,
      business_name: formData.businessName.trim()
    };

    setLoading(true);

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/register/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(registrationData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errors = Object.entries(data)
          .map(([field, messages]) => {
            const readableField = field.replace(/_/g, ' ');

            const errorText = Array.isArray(messages)
              ? messages.join(', ')
              : typeof messages === 'string'
              ? messages
              : JSON.stringify(messages);

            return `${readableField}: ${errorText}`;
          })
          .join(' | ');

        throw new Error(
          errors || 'Registration failed. Please try again.'
        );
      }

      setMessageType('success');
      setMessage(
        'Your AgriLink account has been created successfully! Redirecting to login...'
      );

      // Redirect to login after successful registration
      setTimeout(() => {
        navigate('/login');
      }, 1800);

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
        minHeight: '100vh'
      }}
    >
      <div className="container py-lg-3">

        {/* PAGE HEADING */}
        <div className="text-center mb-5 mx-auto" style={{ maxWidth: '750px' }}>

          <span
            className="badge rounded-pill px-3 py-2 mb-3"
            style={{
              backgroundColor: '#e0f1e5',
              color: '#176b42',
              fontSize: '0.85rem'
            }}
          >
            <i className="bi bi-flower1 me-2"></i>
            JOIN THE AGRILINK COMMUNITY
          </span>

          <h1
            className="fw-bold mb-3"
            style={{
              color: '#103d29',
              fontSize: 'clamp(2rem, 5vw, 3.3rem)',
              letterSpacing: '-1px'
            }}
          >
            Create Your{' '}
            <span style={{ color: '#26945b' }}>AgriLink Account</span>
          </h1>

          <p className="text-secondary mb-0" style={{ lineHeight: '1.8' }}>
            Connect with agricultural opportunities, reach new markets
            and grow your business with a connected marketplace.
          </p>

        </div>

        <div className="row g-4 align-items-stretch">

          {/* REGISTRATION FORM */}
          <div className="col-lg-8">
            <div
              className="bg-white rounded-4 p-4 p-md-5 h-100"
              style={{
                border: '1px solid #e6eee6',
                boxShadow: '0 15px 50px rgba(16, 61, 41, 0.07)'
              }}
            >

              {/* FORM HEADER */}
              <div className="d-flex justify-content-between align-items-center mb-4 pb-4 border-bottom">

                <div>
                  <h3 className="fw-bold mb-1" style={{ color: '#103d29' }}>
                    Get Started
                  </h3>
                  <p className="text-secondary small mb-0">
                    Fill in your details to create an account.
                  </p>
                </div>

                <div
                  className="rounded-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: '58px',
                    height: '58px',
                    backgroundColor: '#e2f2e7',
                    color: '#176b42'
                  }}
                >
                  <i className="bi bi-person-plus fs-3"></i>
                </div>

              </div>

              {/* FEEDBACK */}
              {message && (
                <div className={`alert alert-${messageType} rounded-3 small`} role="alert">
                  <i className={`bi ${
                    messageType === 'success'
                      ? 'bi-check-circle'
                      : 'bi-exclamation-circle'
                  } me-2`}></i>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                {/* SECTION 1: PERSONAL INFORMATION */}
                <div className="mb-5">

                  <div className="d-flex align-items-center gap-3 mb-4">
                    <span
                      className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                      style={{
                        width: '38px',
                        height: '38px',
                        backgroundColor: '#176b42',
                        color: '#ffffff'
                      }}
                    >
                      01
                    </span>

                    <div>
                      <h5 className="fw-bold mb-0" style={{ color: '#173b27' }}>
                        Personal Information
                      </h5>
                      <small className="text-secondary">
                        Tell us a little about yourself.
                      </small>
                    </div>
                  </div>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">
                        Full Name <span className="text-danger">*</span>
                      </label>

                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0 text-success">
                          <i className="bi bi-person"></i>
                        </span>

                        <input
                          type="text"
                          name="fullName"
                          className="form-control bg-light border-start-0 py-3"
                          placeholder="Enter your full name"
                          value={formData.fullName}
                          onChange={handleChange}
                          autoComplete="name"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">
                        Email Address <span className="text-danger">*</span>
                      </label>

                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0 text-success">
                          <i className="bi bi-envelope"></i>
                        </span>

                        <input
                          type="email"
                          name="email"
                          className="form-control bg-light border-start-0 py-3"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          autoComplete="email"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">
                        Phone Number <span className="text-danger">*</span>
                      </label>

                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0 text-success">
                          <i className="bi bi-telephone"></i>
                        </span>

                        <input
                          type="tel"
                          name="phone"
                          className="form-control bg-light border-start-0 py-3"
                          placeholder="e.g. 0712345678"
                          value={formData.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">
                        Location / County <span className="text-danger">*</span>
                      </label>

                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0 text-success">
                          <i className="bi bi-geo-alt"></i>
                        </span>

                        <select
                          name="location"
                          className="form-select bg-light border-start-0 py-3"
                          value={formData.location}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select your county</option>
                          {counties.map((county) => (
                            <option key={county} value={county}>
                              {county}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                  </div>
                </div>

                {/* SECTION 2: ACCOUNT TYPE */}
                <div className="mb-5">

                  <div className="d-flex align-items-center gap-3 mb-4">
                    <span
                      className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                      style={{
                        width: '38px',
                        height: '38px',
                        backgroundColor: '#176b42',
                        color: '#ffffff'
                      }}
                    >
                      02
                    </span>

                    <div>
                      <h5 className="fw-bold mb-0" style={{ color: '#173b27' }}>
                        Choose Your Account Type
                      </h5>
                      <small className="text-secondary">
                        Select the option that best describes you.
                      </small>
                    </div>
                  </div>

                  <div className="row g-3">

                    {accountTypes.map((type) => {
                      const selected = formData.accountType === type.value;

                      return (
                        <div className="col-md-6" key={type.value}>
                          <label
                            className="d-flex align-items-center gap-3 p-3 rounded-3 h-100"
                            style={{
                              cursor: 'pointer',
                              border: selected
                                ? '2px solid #176b42'
                                : '1px solid #e2eae2',
                              backgroundColor: selected ? '#eff8f1' : '#ffffff',
                              transition: 'all 0.2s ease'
                            }}
                          >

                            <input
                              type="radio"
                              name="accountType"
                              value={type.value}
                              checked={selected}
                              onChange={handleChange}
                              required
                              className="form-check-input flex-shrink-0 m-0"
                            />

                            <span
                              className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                              style={{
                                width: '45px',
                                height: '45px',
                                backgroundColor: selected ? '#176b42' : '#e8f4eb',
                                color: selected ? '#ffffff' : '#176b42'
                              }}
                            >
                              <i className={`bi ${type.icon} fs-5`}></i>
                            </span>

                            <span className="flex-grow-1">
                              <strong
                                className="d-block"
                                style={{ color: '#173b27' }}
                              >
                                {type.value}
                              </strong>

                              <small className="text-secondary">
                                {type.description}
                              </small>
                            </span>

                            {selected && (
                              <i
                                className="bi bi-check-circle-fill"
                                style={{ color: '#176b42' }}
                              ></i>
                            )}

                          </label>
                        </div>
                      );
                    })}

                  </div>

                  {/* BUSINESS NAME */}
                  <div className="mt-4">
                    <label className="form-label fw-semibold small">
                      Business / Farm Name
                      <span className="text-secondary fw-normal"> (Optional)</span>
                    </label>

                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-success">
                        <i className="bi bi-building"></i>
                      </span>

                      <input
                        type="text"
                        name="businessName"
                        className="form-control bg-light border-start-0 py-3"
                        placeholder="Enter your business or farm name"
                        value={formData.businessName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                </div>

                {/* SECTION 3: ACCOUNT SECURITY */}
                <div className="mb-4">

                  <div className="d-flex align-items-center gap-3 mb-4">
                    <span
                      className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                      style={{
                        width: '38px',
                        height: '38px',
                        backgroundColor: '#176b42',
                        color: '#ffffff'
                      }}
                    >
                      03
                    </span>

                    <div>
                      <h5 className="fw-bold mb-0" style={{ color: '#173b27' }}>
                        Account Security
                      </h5>
                      <small className="text-secondary">
                        Create a secure password for your account.
                      </small>
                    </div>
                  </div>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">
                        Password <span className="text-danger">*</span>
                      </label>

                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0 text-success">
                          <i className="bi bi-lock"></i>
                        </span>

                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          className="form-control bg-light border-start-0 border-end-0 py-3"
                          placeholder="Minimum 8 characters"
                          value={formData.password}
                          onChange={handleChange}
                          minLength={8}
                          autoComplete="new-password"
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

                      <small className="text-secondary">
                        Use at least 8 characters.
                      </small>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">
                        Confirm Password <span className="text-danger">*</span>
                      </label>

                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0 text-success">
                          <i className="bi bi-shield-lock"></i>
                        </span>

                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          className="form-control bg-light border-start-0 border-end-0 py-3"
                          placeholder="Re-enter your password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          autoComplete="new-password"
                          required
                        />

                        <button
                          type="button"
                          className="input-group-text bg-light border-start-0"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          aria-label={
                            showConfirmPassword ? 'Hide password' : 'Show password'
                          }
                          style={{ color: '#176b42' }}
                        >
                          <i className={`bi ${
                            showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'
                          }`}></i>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* TERMS AND CONDITIONS */}
                <div
                  className="p-3 rounded-3 mb-4"
                  style={{ backgroundColor: '#f3f8f3' }}
                >
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="registerTerms"
                      name="terms"
                      checked={formData.terms}
                      onChange={handleChange}
                    />

                    <label
                      className="form-check-label small text-secondary"
                      htmlFor="registerTerms"
                    >
                      I agree to AgriLink's{' '}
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
                    </label>
                  </div>
                </div>

                {/* SUBMIT BUTTON */}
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
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create My Account
                      <i className="bi bi-arrow-right ms-2"></i>
                    </>
                  )}
                </button>

              </form>

              {/* LOGIN LINK */}
              <div className="text-center mt-4 pt-4 border-top">
                <span className="text-secondary small">
                  Already have an account?
                </span>

                <Link
                  to="/login"
                  className="text-decoration-none fw-bold ms-1"
                  style={{ color: '#176b42' }}
                >
                  Sign In
                </Link>
              </div>

            </div>
          </div>

          {/* RIGHT INFORMATION PANEL */}
          <div className="col-lg-4">
            <div
              className="rounded-4 overflow-hidden h-100 text-white d-flex flex-column"
              style={{
                background: 'linear-gradient(155deg, #176b42 0%, #103d29 100%)',
                boxShadow: '0 15px 45px rgba(16, 61, 41, 0.16)'
              }}
            >

              <div className="p-4 p-xl-4">

                <span
                  className="badge rounded-pill px-3 py-2 mb-4"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.14)',
                    color: '#ffffff'
                  }}
                >
                  <i className="bi bi-leaf me-2"></i>
                  GROW WITH AGRILINK
                </span>

                <h3 className="fw-bold mb-3" style={{ lineHeight: '1.35' }}>
                  One marketplace.
                  <br />
                  Endless possibilities.
                </h3>

                <p className="text-white-50 mb-0" style={{ lineHeight: '1.8' }}>
                  Whether you're growing crops, supplying farm inputs
                  or sourcing agricultural products, AgriLink brings
                  opportunities closer to you.
                </p>

              </div>

              {/* SIDE IMAGE */}
              <div
                className="position-relative mx-4 rounded-4 overflow-hidden"
                style={{ minHeight: '260px' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
                  alt="Green agricultural farmland"
                  className="w-100 h-100 position-absolute top-0 start-0"
                  style={{
                    objectFit: 'cover',
                    minHeight: '260px'
                  }}
                />

                <div
                  className="position-absolute bottom-0 start-0 w-100 p-4"
                  style={{
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))'
                  }}
                >
                  <small className="text-white-50">
                    CONNECTING AGRICULTURE
                  </small>

                  <h4 className="fw-bold mb-0 text-white">
                    From Farm to Market
                  </h4>
                </div>
              </div>

              {/* BENEFITS */}
              <div className="p-4 pt-4">

                <h6 className="fw-bold mb-3">
                  What you can do with AgriLink
                </h6>

                <div className="d-flex flex-column gap-3">

                  <div className="d-flex align-items-start gap-2">
                    <i className="bi bi-check-circle-fill text-white"></i>
                    <span className="small text-white-50">
                      Access a wider agricultural marketplace.
                    </span>
                  </div>

                  <div className="d-flex align-items-start gap-2">
                    <i className="bi bi-check-circle-fill text-white"></i>
                    <span className="small text-white-50">
                      Connect with potential business partners.
                    </span>
                  </div>

                  <div className="d-flex align-items-start gap-2">
                    <i className="bi bi-check-circle-fill text-white"></i>
                    <span className="small text-white-50">
                      Explore produce and farming inputs.
                    </span>
                  </div>

                  <div className="d-flex align-items-start gap-2">
                    <i className="bi bi-check-circle-fill text-white"></i>
                    <span className="small text-white-50">
                      Discover new agricultural opportunities.
                    </span>
                  </div>

                </div>

              </div>

              <div
                className="mt-auto p-4 border-top"
                style={{ borderColor: 'rgba(255,255,255,0.15)' }}
              >
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-shield-check fs-5"></i>
                  <span className="small">
                    Building stronger agricultural connections.
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;