
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api';

function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    phone_number: '',
    location: '',
    business_name: ''
  });

  const getAccessToken = () => {
    const tokenKeys = ['access', 'accessToken', 'access_token'];

    for (const storage of [localStorage, sessionStorage]) {
      for (const key of tokenKeys) {
        const token = storage.getItem(key);
        if (token) return token;
      }
    }

    return null;
  };

  const fetchProfile = async () => {
    const token = getAccessToken();

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${API_URL}/profile/`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.status === 401) {
        throw new Error('Your session has expired. Please sign in again.');
      }

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.message ||
          'Unable to load your profile.'
        );
      }

      setProfile(data);

      setFormData({
        phone_number: data.phone_number || '',
        location: data.location || '',
        business_name: data.business_name || ''
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleEdit = () => {
    setFormData({
      phone_number: profile.phone_number || '',
      location: profile.location || '',
      business_name: profile.business_name || ''
    });

    setEditing(true);
    setError('');
    setSuccess('');
  };

  const handleCancel = () => {
    setFormData({
      phone_number: profile.phone_number || '',
      location: profile.location || '',
      business_name: profile.business_name || ''
    });

    setEditing(false);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const token = getAccessToken();

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setSuccess('');

      const response = await fetch(`${API_URL}/profile/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.status === 401) {
        throw new Error('Your session has expired. Please sign in again.');
      }

      if (!response.ok) {
        const validationErrors = Object.entries(data)
          .map(([field, messages]) => {
            const message = Array.isArray(messages)
              ? messages.join(', ')
              : messages;

            return `${field}: ${message}`;
          })
          .join(' | ');

        throw new Error(
          validationErrors || 'Unable to update your profile.'
        );
      }

      const updatedProfile = data.profile || data;

      setProfile(updatedProfile);

      setFormData({
        phone_number: updatedProfile.phone_number || '',
        location: updatedProfile.location || '',
        business_name: updatedProfile.business_name || ''
      });

      setEditing(false);
      setSuccess(data.message || 'Profile updated successfully.');

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    const tokenKeys = [
      'access',
      'refresh',
      'accessToken',
      'refreshToken',
      'access_token',
      'refresh_token'
    ];

    tokenKeys.forEach((key) => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });

    navigate('/login');
  };

  const user = profile?.user &&
    typeof profile.user === 'object'
    ? profile.user
    : {};

  const firstName = profile?.first_name || user.first_name || '';
  const lastName = profile?.last_name || user.last_name || '';

  const fullName =
    profile?.full_name ||
    `${firstName} ${lastName}`.trim() ||
    profile?.username ||
    user.username ||
    'AgriLink User';

  const email = profile?.email || user.email || 'Not provided';
  const role = profile?.role || profile?.account_type || 'Not provided';

  const displayRole = String(role).replace(/_/g, ' ');

  if (loading) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center"
        style={{ minHeight: '70vh' }}
      >
        <div className="spinner-border text-success mb-3"></div>
        <p className="text-secondary">Loading your profile...</p>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="container py-5" style={{ minHeight: '70vh' }}>
        <div className="alert alert-danger rounded-3">
          <i className="bi bi-exclamation-circle me-2"></i>
          {error}
        </div>

        <button
          className="btn btn-success me-2"
          onClick={fetchProfile}
        >
          Try Again
        </button>

        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate('/login')}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div
      className="py-5"
      style={{
        background: 'linear-gradient(135deg, #f3f8f2 0%, #ffffff 55%, #eaf5ec 100%)',
        minHeight: '100vh'
      }}
    >
      <div className="container">

        {/* PAGE HEADER */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <span
              className="badge rounded-pill px-3 py-2 mb-2"
              style={{
                backgroundColor: '#e0f1e5',
                color: '#176b42'
              }}
            >
              <i className="bi bi-person-circle me-2"></i>
              MY AGRILINK ACCOUNT
            </span>

            <h2 className="fw-bold mb-1" style={{ color: '#103d29' }}>
              My Profile
            </h2>

            <p className="text-secondary mb-0">
              Manage your personal and account information.
            </p>
          </div>

          <button
            className="btn btn-outline-danger rounded-3"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </div>

        {success && (
          <div className="alert alert-success rounded-3">
            <i className="bi bi-check-circle-fill me-2"></i>
            {success}
          </div>
        )}

        {error && profile && (
          <div className="alert alert-danger rounded-3">
            <i className="bi bi-exclamation-circle me-2"></i>
            {error}
          </div>
        )}

        <div className="row g-4">

          {/* PROFILE SUMMARY */}
          <div className="col-lg-4">
            <div
              className="bg-white rounded-4 p-4 text-center h-100"
              style={{
                border: '1px solid #e6eee6',
                boxShadow: '0 10px 35px rgba(16, 61, 41, 0.06)'
              }}
            >
              <div
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{
                  width: '105px',
                  height: '105px',
                  backgroundColor: '#e2f2e7',
                  color: '#176b42'
                }}
              >
                <i className="bi bi-person-fill" style={{ fontSize: '3.5rem' }}></i>
              </div>

              <h4 className="fw-bold mb-1" style={{ color: '#103d29' }}>
                {fullName}
              </h4>

              <p className="text-secondary small mb-3">{email}</p>

              <span
                className="badge rounded-pill px-3 py-2 text-capitalize"
                style={{
                  backgroundColor: '#e0f1e5',
                  color: '#176b42'
                }}
              >
                {displayRole}
              </span>

              <hr className="my-4" />

              <div className="text-start">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <i className="bi bi-shield-check fs-5 text-success"></i>
                  <div>
                    <strong className="d-block small">Account Status</strong>
                    <small className="text-secondary">Registered account</small>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <i className="bi bi-people fs-5 text-success"></i>
                  <div>
                    <strong className="d-block small">Community</strong>
                    <small className="text-secondary">AgriLink Member</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PERSONAL DETAILS */}
          <div className="col-lg-8">
            <div
              className="bg-white rounded-4 p-4 p-md-5 h-100"
              style={{
                border: '1px solid #e6eee6',
                boxShadow: '0 10px 35px rgba(16, 61, 41, 0.06)'
              }}
            >
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 pb-3 border-bottom">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: '48px',
                      height: '48px',
                      backgroundColor: '#e2f2e7',
                      color: '#176b42'
                    }}
                  >
                    <i className="bi bi-person-vcard fs-4"></i>
                  </div>

                  <div>
                    <h5 className="fw-bold mb-1" style={{ color: '#103d29' }}>
                      Personal Information
                    </h5>
                    <small className="text-secondary">
                      Your registered account details.
                    </small>
                  </div>
                </div>

                {!editing && (
                  <button
                    className="btn btn-outline-success rounded-3"
                    onClick={handleEdit}
                  >
                    <i className="bi bi-pencil-square me-2"></i>
                    Edit Profile
                  </button>
                )}
              </div>

              {editing ? (
                <form onSubmit={handleSave}>
                  <div className="row g-4">

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="form-control bg-light"
                        value={fullName}
                        disabled
                      />
                      <small className="text-secondary">
                        Name cannot be changed here.
                      </small>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-control bg-light"
                        value={email}
                        disabled
                      />
                      <small className="text-secondary">
                        Email cannot be changed here.
                      </small>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone_number"
                        className="form-control"
                        placeholder="Enter your phone number"
                        value={formData.phone_number}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Account Type
                      </label>
                      <input
                        type="text"
                        className="form-control bg-light text-capitalize"
                        value={displayRole}
                        disabled
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Location / County
                      </label>
                      <input
                        type="text"
                        name="location"
                        className="form-control"
                        placeholder="e.g. Kisumu County"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Business / Farm Name
                      </label>
                      <input
                        type="text"
                        name="business_name"
                        className="form-control"
                        placeholder="Enter your business or farm name"
                        value={formData.business_name}
                        onChange={handleChange}
                      />
                    </div>

                  </div>

                  <hr className="my-4" />

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="submit"
                      className="btn btn-success rounded-3 px-4"
                      style={{ backgroundColor: '#176b42', border: 'none' }}
                      disabled={saving}
                    >
                      {saving ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle me-2"></i>
                          Save Changes
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-3 px-4"
                      onClick={handleCancel}
                      disabled={saving}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="row g-4">

                    <div className="col-md-6">
                      <label className="text-secondary small mb-2">
                        Full Name
                      </label>
                      <div className="fw-semibold">
                        <i className="bi bi-person me-2 text-success"></i>
                        {fullName}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="text-secondary small mb-2">
                        Email Address
                      </label>
                      <div className="fw-semibold text-break">
                        <i className="bi bi-envelope me-2 text-success"></i>
                        {email}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="text-secondary small mb-2">
                        Phone Number
                      </label>
                      <div className="fw-semibold">
                        <i className="bi bi-telephone me-2 text-success"></i>
                        {profile.phone_number || 'Not provided'}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="text-secondary small mb-2">
                        Account Type
                      </label>
                      <div className="fw-semibold text-capitalize">
                        <i className="bi bi-person-badge me-2 text-success"></i>
                        {displayRole}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="text-secondary small mb-2">
                        Location / County
                      </label>
                      <div className="fw-semibold">
                        <i className="bi bi-geo-alt me-2 text-success"></i>
                        {profile.location || 'Not provided'}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="text-secondary small mb-2">
                        Business / Farm Name
                      </label>
                      <div className="fw-semibold">
                        <i className="bi bi-building me-2 text-success"></i>
                        {profile.business_name || 'Not provided'}
                      </div>
                    </div>

                  </div>

                  <hr className="my-4" />

                  <div className="d-flex flex-wrap gap-3">
                    <Link
                      to="/marketplace"
                      className="btn btn-success rounded-3 px-4"
                      style={{ backgroundColor: '#176b42', border: 'none' }}
                    >
                      <i className="bi bi-shop me-2"></i>
                      Explore Marketplace
                    </Link>

                    <Link
                      to="/"
                      className="btn btn-outline-success rounded-3 px-4"
                    >
                      <i className="bi bi-house me-2"></i>
                      Home
                    </Link>
                  </div>
                </>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;
