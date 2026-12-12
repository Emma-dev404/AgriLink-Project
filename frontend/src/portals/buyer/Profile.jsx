
import React, { useState } from 'react';

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [message, setMessage] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');

  const [profile, setProfile] = useState(() => {
    const savedProfile = JSON.parse(
      localStorage.getItem('buyerProfile') || 'null'
    );

    return savedProfile || {
      fullName: 'John Kamau',
      email: 'john@example.com',
      phone: '+254 712 345 678',
      location: 'Nairobi, Kenya',
      accountType: 'Buyer',
      businessName: 'Fresh Mart Retailers',
      businessType: 'Retail Shop',
      bio: 'We source fresh agricultural produce for our customers.',
    };
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = e => {
    const { name, value } = e.target;

    setProfile(previous => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePhotoChange = e => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Please select a valid image file.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage('Image size must not exceed 2MB.');
      return;
    }

    setPhotoPreview(URL.createObjectURL(file));
    setMessage('');
  };

  const saveProfile = e => {
    e.preventDefault();

    localStorage.setItem('buyerProfile', JSON.stringify(profile));

    setIsEditing(false);
    setMessage('Your profile information has been saved successfully!');
  };

  const handlePasswordChange = e => {
    const { name, value } = e.target;

    setPasswordData(previous => ({
      ...previous,
      [name]: value,
    }));
  };

  const updatePassword = e => {
    e.preventDefault();

    if (passwordData.newPassword.length < 8) {
      setMessage('Your new password must contain at least 8 characters.');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage('Your new passwords do not match.');
      return;
    }

    setMessage(
      'Password form validated. Actual password changes will be connected to Django.'
    );

    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });

    setShowPasswordForm(false);
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4">

      {/* Header */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">My Profile</h3>
        <p className="text-muted mb-0">
          Manage your personal and business account information.
        </p>
      </div>

      {/* Messages */}
      {message && (
        <div className="alert alert-info alert-dismissible fade show">
          {message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage('')}
          ></button>
        </div>
      )}

      <div className="row g-4">

        {/* Profile Summary */}
        <div className="col-12 col-lg-4">

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body text-center p-4">

              <div className="position-relative d-inline-block mb-3">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile"
                    className="rounded-circle border border-3 border-success"
                    style={{
                      width: '120px',
                      height: '120px',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div
                    className="rounded-circle bg-success-subtle text-success d-flex justify-content-center align-items-center fw-bold display-4"
                    style={{ width: '120px', height: '120px' }}
                  >
                    {profile.fullName.charAt(0).toUpperCase()}
                  </div>
                )}

                <label
                  htmlFor="profilePhoto"
                  className="btn btn-success btn-sm rounded-circle position-absolute bottom-0 end-0"
                  title="Change profile photo"
                >
                  <i className="bi bi-camera"></i>
                </label>

                <input
                  type="file"
                  id="profilePhoto"
                  className="d-none"
                  accept="image/*"
                  onChange={handlePhotoChange}
                />
              </div>

              <h4 className="fw-bold mb-1">{profile.fullName}</h4>

              <p className="text-muted mb-2">{profile.email}</p>

              <span className="badge bg-success-subtle text-success px-3 py-2">
                <i className="bi bi-person-check me-1"></i>
                {profile.accountType}
              </span>

              <hr />

              <div className="text-start">
                <p className="mb-3">
                  <i className="bi bi-building text-success me-2"></i>
                  <strong>Business:</strong>
                  <br />
                  <span className="text-muted ms-4">
                    {profile.businessName || 'Not provided'}
                  </span>
                </p>

                <p className="mb-0">
                  <i className="bi bi-geo-alt text-success me-2"></i>
                  <strong>Location:</strong>
                  <br />
                  <span className="text-muted ms-4">
                    {profile.location}
                  </span>
                </p>
              </div>

            </div>
          </div>

          {/* Security Card */}
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">
                <i className="bi bi-shield-lock text-success me-2"></i>
                Account Security
              </h5>

              <p className="text-muted small">
                Keep your account secure by using a strong password.
              </p>

              <button
                className="btn btn-outline-success w-100"
                onClick={() => setShowPasswordForm(!showPasswordForm)}
              >
                <i className="bi bi-key me-2"></i>
                {showPasswordForm ? 'Cancel' : 'Change Password'}
              </button>
            </div>
          </div>

        </div>

        {/* Profile Form */}
        <div className="col-12 col-lg-8">

          <div className="card border-0 shadow-sm mb-4">

            <div className="card-header bg-white p-3 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">Personal Information</h5>

              {!isEditing && (
                <button
                  className="btn btn-outline-success btn-sm"
                  onClick={() => setIsEditing(true)}
                >
                  <i className="bi bi-pencil me-1"></i>
                  Edit Profile
                </button>
              )}
            </div>

            <div className="card-body p-4">

              <form onSubmit={saveProfile}>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      className="form-control"
                      value={profile.fullName}
                      onChange={handleChange}
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={profile.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      value={profile.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      className="form-control"
                      value={profile.location}
                      onChange={handleChange}
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Account Type
                    </label>
                    <input
                      type="text"
                      name="accountType"
                      className="form-control"
                      value={profile.accountType}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Business Name
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      className="form-control"
                      value={profile.businessName}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Business Type
                    </label>
                    <input
                      type="text"
                      name="businessType"
                      className="form-control"
                      value={profile.businessType}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      About Your Business
                    </label>
                    <textarea
                      name="bio"
                      className="form-control"
                      rows="4"
                      value={profile.bio}
                      onChange={handleChange}
                      disabled={!isEditing}
                    ></textarea>
                  </div>

                </div>

                {isEditing && (
                  <div className="d-flex gap-2 mt-4">
                    <button type="submit" className="btn btn-success">
                      <i className="bi bi-check-circle me-2"></i>
                      Save Changes
                    </button>

                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                )}

              </form>
            </div>
          </div>

          {/* Password Form */}
          {showPasswordForm && (
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white p-3">
                <h5 className="fw-bold mb-0">Change Password</h5>
              </div>

              <div className="card-body p-4">
                <form onSubmit={updatePassword}>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Current Password
                    </label>
                    <input
                      type="password"
                      name="currentPassword"
                      className="form-control"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      New Password
                    </label>
                    <input
                      type="password"
                      name="newPassword"
                      className="form-control"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      required
                      minLength="8"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-success">
                    Update Password
                  </button>

                </form>
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="alert alert-info border-0 mt-4">
        <i className="bi bi-info-circle me-2"></i>
        Profile information is currently saved in your browser. Password
        changes and profile photo uploads will be connected to Django later.
      </div>

    </div>
  );
}

export default Profile;
