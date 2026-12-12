
import React, { useState } from 'react';

function Profile() {
  const [profile, setProfile] = useState({
    fullName: 'John Kamau',
    email: 'johnkamau@example.com',
    phone: '+254 712 345 678',
    location: 'Kiambu, Kenya',
    accountType: 'Farmer',
    businessName: 'Green Valley Farm',
    bio: 'Passionate farmer committed to producing fresh and quality agricultural products.'
  });

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [passwordMessage, setPasswordMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile(previous => ({
      ...previous,
      [name]: value
    }));

    setSaved(false);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Image size must not exceed 2MB.');
      return;
    }

    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
    setSaved(true);
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswords(previous => ({
      ...previous,
      [name]: value
    }));

    setPasswordMessage('');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (passwords.newPassword.length < 8) {
      setPasswordMessage('Your new password must have at least 8 characters.');
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordMessage('The new passwords do not match.');
      return;
    }

    setPasswordMessage(
      'Password validation successful. Connect this form to Django to update your password.'
    );

    setPasswords({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">My Profile</h3>
        <p className="text-muted mb-0">
          Manage your personal information and account settings.
        </p>
      </div>

      {/* PROFILE HEADER */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <div className="d-flex flex-wrap align-items-center gap-4">

            <div className="position-relative">
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Profile"
                  className="rounded-circle border"
                  style={{
                    width: '100px',
                    height: '100px',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div
                  className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center"
                  style={{ width: '100px', height: '100px' }}
                >
                  <i className="bi bi-person-fill display-4"></i>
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

            <div className="flex-grow-1">
              <h4 className="fw-bold mb-1">{profile.fullName}</h4>
              <p className="text-muted mb-2">{profile.email}</p>
              <span className="badge bg-success-subtle text-success px-3 py-2">
                <i className="bi bi-patch-check-fill me-1"></i>
                Farmer Account
              </span>
            </div>

            <button
              className="btn btn-outline-success"
              onClick={() => {
                setEditing(!editing);
                setSaved(false);
              }}
            >
              <i className={`bi ${editing ? 'bi-x-circle' : 'bi-pencil-square'} me-2`}></i>
              {editing ? 'Cancel Editing' : 'Edit Profile'}
            </button>

          </div>
        </div>
      </div>

      {saved && (
        <div className="alert alert-success">
          <i className="bi bi-check-circle-fill me-2"></i>
          Profile updated successfully in this demonstration.
        </div>
      )}

      <div className="row g-4">

        {/* PERSONAL INFORMATION */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm mb-4">

            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-1">Personal Information</h5>
              <small className="text-muted">
                Your basic account and contact information.
              </small>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSave}>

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
                      disabled={!editing}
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
                      disabled={!editing}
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
                      disabled={!editing}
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
                      disabled={!editing}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Account Type
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile.accountType}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Business / Farm Name
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      className="form-control"
                      value={profile.businessName}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      About Me
                    </label>
                    <textarea
                      name="bio"
                      className="form-control"
                      rows="4"
                      value={profile.bio}
                      onChange={handleChange}
                      disabled={!editing}
                    ></textarea>
                  </div>

                </div>

                {editing && (
                  <div className="d-flex justify-content-end mt-4">
                    <button
                      type="submit"
                      className="btn btn-success px-4"
                    >
                      <i className="bi bi-check-circle me-2"></i>
                      Save Changes
                    </button>
                  </div>
                )}

              </form>
            </div>
          </div>

          {/* PASSWORD SECTION */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-1">Change Password</h5>
              <small className="text-muted">
                Keep your AgriLink account secure.
              </small>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handlePasswordSubmit}>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Current Password
                  </label>
                  <input
                    type="password"
                    name="currentPassword"
                    className="form-control"
                    value={passwords.currentPassword}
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
                    value={passwords.newPassword}
                    onChange={handlePasswordChange}
                    required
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
                    value={passwords.confirmPassword}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

                {passwordMessage && (
                  <div className="alert alert-info">
                    {passwordMessage}
                  </div>
                )}

                <button type="submit" className="btn btn-success">
                  Update Password
                </button>

              </form>
            </div>
          </div>
        </div>

        {/* ACCOUNT OVERVIEW */}
        <div className="col-lg-4">

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Account Overview</h5>

              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="bg-success-subtle text-success rounded p-3">
                  <i className="bi bi-person-check fs-4"></i>
                </div>
                <div>
                  <small className="text-muted">Account Type</small>
                  <h6 className="fw-bold mb-0">Farmer</h6>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="bg-primary-subtle text-primary rounded p-3">
                  <i className="bi bi-shop fs-4"></i>
                </div>
                <div>
                  <small className="text-muted">Business</small>
                  <h6 className="fw-bold mb-0">{profile.businessName}</h6>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div className="bg-warning-subtle text-warning rounded p-3">
                  <i className="bi bi-geo-alt fs-4"></i>
                </div>
                <div>
                  <small className="text-muted">Location</small>
                  <h6 className="fw-bold mb-0">{profile.location}</h6>
                </div>
              </div>

            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <i className="bi bi-shield-lock text-success fs-2"></i>
              <h6 className="fw-bold mt-3">Account Security</h6>
              <p className="text-muted small mb-0">
                Never share your password with anyone. Use a strong,
                unique password to protect your account.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Profile;
