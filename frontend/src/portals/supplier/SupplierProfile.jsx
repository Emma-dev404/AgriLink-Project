
import React, { useState } from 'react';

function SupplierProfile() {
  const [profile, setProfile] = useState({
    businessName: 'Fresh Harvest Supplies',
    ownerName: 'John Mwangi',
    email: 'supplier@agrilink.com',
    phone: '+254 712 345 678',
    location: 'Nakuru, Kenya',
    businessType: 'Agricultural Supplier',
    description:
      'We supply quality agricultural produce and farm inputs to businesses and individual customers.',
    website: 'www.freshharvest.co.ke',
  });

  const [logo, setLogo] = useState('');
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setLogo(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="container-fluid py-4">

      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">My Supplier Profile</h3>
          <p className="text-muted mb-0">
            Manage your business information and account details.
          </p>
        </div>

        <span className="badge bg-success-subtle text-success px-3 py-2 mt-2">
          <i className="bi bi-patch-check-fill me-1"></i>
          Supplier Account
        </span>
      </div>

      {message && (
        <div className="alert alert-success">
          <i className="bi bi-check-circle-fill me-2"></i>
          {message}
        </div>
      )}

      <div className="row g-4">

        <div className="col-lg-4">

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body text-center p-4">

              <div className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center overflow-hidden mx-auto mb-3"
                style={{ width: '120px', height: '120px' }}>

                {logo ? (
                  <img
                    src={logo}
                    alt="Business logo"
                    className="w-100 h-100 object-fit-cover"
                  />
                ) : (
                  <i className="bi bi-building fs-1"></i>
                )}

              </div>

              <h5 className="fw-bold mb-1">{profile.businessName}</h5>
              <p className="text-muted small mb-2">
                {profile.businessType}
              </p>

              <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                Active Supplier
              </span>

              <hr className="my-4" />

              <div className="text-start">

                <p className="small text-muted mb-2">
                  <i className="bi bi-person me-2 text-success"></i>
                  {profile.ownerName}
                </p>

                <p className="small text-muted mb-2">
                  <i className="bi bi-envelope me-2 text-success"></i>
                  {profile.email}
                </p>

                <p className="small text-muted mb-2">
                  <i className="bi bi-telephone me-2 text-success"></i>
                  {profile.phone}
                </p>

                <p className="small text-muted mb-0">
                  <i className="bi bi-geo-alt me-2 text-success"></i>
                  {profile.location}
                </p>

              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4 mt-4">
            <div className="card-body p-4">

              <h6 className="fw-bold mb-3">
                <i className="bi bi-shield-check text-success me-2"></i>
                Account Information
              </h6>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted small">Account Type</span>
                <span className="fw-semibold small">Supplier</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted small">Account Status</span>
                <span className="text-success fw-semibold small">Active</span>
              </div>

              <div className="d-flex justify-content-between">
                <span className="text-muted small">Platform</span>
                <span className="fw-semibold small">AgriLink</span>
              </div>

            </div>
          </div>

        </div>

        <div className="col-lg-8">

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">

              <h5 className="fw-bold mb-1">Business Information</h5>
              <p className="text-muted small mb-4">
                Keep your supplier information accurate and up to date.
              </p>

              <form onSubmit={handleSubmit}>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Business Logo
                  </label>

                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleLogoChange}
                  />

                  <div className="form-text">
                    Upload a clear image representing your business.
                  </div>
                </div>

                <div className="row g-3">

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
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Business Owner
                    </label>
                    <input
                      type="text"
                      name="ownerName"
                      className="form-control"
                      value={profile.ownerName}
                      onChange={handleChange}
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
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Business Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      className="form-control"
                      value={profile.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Business Type
                    </label>
                    <select
                      name="businessType"
                      className="form-select"
                      value={profile.businessType}
                      onChange={handleChange}
                    >
                      <option>Agricultural Supplier</option>
                      <option>Farm Inputs Supplier</option>
                      <option>Seeds and Fertilizer Supplier</option>
                      <option>Equipment Supplier</option>
                      <option>Produce Supplier</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Business Website
                    </label>
                    <input
                      type="text"
                      name="website"
                      className="form-control"
                      value={profile.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Business Description
                    </label>
                    <textarea
                      name="description"
                      className="form-control"
                      rows="4"
                      value={profile.description}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                </div>

                <hr className="my-4" />

                <div className="d-flex justify-content-end">
                  <button type="submit" className="btn btn-success px-4">
                    <i className="bi bi-save me-2"></i>
                    Save Changes
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default SupplierProfile;
