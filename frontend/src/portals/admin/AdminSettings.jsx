
import React, { useState } from 'react';

function AdminSettings() {
  const [settings, setSettings] = useState({
    platformName: 'AgriLink',
    supportEmail: 'support@agrilink.co.ke',
    supportPhone: '+254 700 000 000',
    platformDescription: 'Connecting farmers, buyers and agricultural suppliers across Kenya.',
    maintenanceMode: false,
    allowRegistration: true,
    emailNotifications: true,
    orderNotifications: true,
    paymentNotifications: true,
    requireProductApproval: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Platform settings saved successfully! (Demo only)');
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the settings?')) {
      setSettings({
        platformName: 'AgriLink',
        supportEmail: 'support@agrilink.co.ke',
        supportPhone: '+254 700 000 000',
        platformDescription: 'Connecting farmers, buyers and agricultural suppliers across Kenya.',
        maintenanceMode: false,
        allowRegistration: true,
        emailNotifications: true,
        orderNotifications: true,
        paymentNotifications: true,
        requireProductApproval: true
      });
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Platform Settings</h2>
        <p className="text-muted mb-0">
          Manage AgriLink platform configuration and administrative preferences.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-building me-2 text-success"></i>
                  General Information
                </h5>
              </div>

              <div className="card-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold">Platform Name</label>
                  <input
                    type="text"
                    name="platformName"
                    className="form-control"
                    value={settings.platformName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Support Email</label>
                  <input
                    type="email"
                    name="supportEmail"
                    className="form-control"
                    value={settings.supportEmail}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Support Phone</label>
                  <input
                    type="text"
                    name="supportPhone"
                    className="form-control"
                    value={settings.supportPhone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Platform Description</label>
                  <textarea
                    name="platformDescription"
                    className="form-control"
                    rows="3"
                    value={settings.platformDescription}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-sliders me-2 text-success"></i>
                  Platform Controls
                </h5>
              </div>

              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div className="me-3">
                    <h6 className="fw-semibold mb-1">Maintenance Mode</h6>
                    <small className="text-muted">
                      Temporarily restrict access while maintenance is performed.
                    </small>
                  </div>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="maintenanceMode"
                      checked={settings.maintenanceMode}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div className="me-3">
                    <h6 className="fw-semibold mb-1">Allow New Registrations</h6>
                    <small className="text-muted">
                      Allow new farmers, buyers and suppliers to create accounts.
                    </small>
                  </div>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="allowRegistration"
                      checked={settings.allowRegistration}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center py-3">
                  <div className="me-3">
                    <h6 className="fw-semibold mb-1">Require Product Approval</h6>
                    <small className="text-muted">
                      Require administrator approval before products are published.
                    </small>
                  </div>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="requireProductApproval"
                      checked={settings.requireProductApproval}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-bell me-2 text-success"></i>
                  Notification Preferences
                </h5>
              </div>

              <div className="card-body">
                {[
                  {
                    name: 'emailNotifications',
                    title: 'Email Notifications',
                    description: 'Receive platform updates through email.'
                  },
                  {
                    name: 'orderNotifications',
                    title: 'Order Notifications',
                    description: 'Receive alerts when new orders are placed.'
                  },
                  {
                    name: 'paymentNotifications',
                    title: 'Payment Notifications',
                    description: 'Receive alerts about payment transactions.'
                  }
                ].map(item => (
                  <div
                    className="d-flex justify-content-between align-items-center py-3 border-bottom"
                    key={item.name}
                  >
                    <div className="me-3">
                      <h6 className="fw-semibold mb-1">{item.title}</h6>
                      <small className="text-muted">{item.description}</small>
                    </div>

                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        name={item.name}
                        checked={settings[item.name]}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="d-flex flex-wrap justify-content-between gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleReset}
              >
                <i className="bi bi-arrow-counterclockwise me-2"></i>
                Reset Settings
              </button>

              <button type="submit" className="btn btn-success px-4">
                <i className="bi bi-save me-2"></i>
                Save Settings
              </button>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body text-center py-4">
                <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: '75px', height: '75px' }}>
                  <i className="bi bi-flower1 fs-1"></i>
                </div>

                <h4 className="fw-bold mb-1">AgriLink</h4>
                <p className="text-muted small mb-3">
                  Agricultural Marketplace Platform
                </p>

                <span className="badge bg-success-subtle text-success">
                  Administrator Portal
                </span>
              </div>
            </div>

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-white py-3">
                <h6 className="fw-bold mb-0">System Information</h6>
              </div>

              <div className="card-body">
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Platform</span>
                  <span className="fw-semibold">AgriLink</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Version</span>
                  <span className="fw-semibold">1.0.0</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Backend</span>
                  <span className="fw-semibold">Django REST</span>
                </div>

                <div className="d-flex justify-content-between">
                  <span className="text-muted">Frontend</span>
                  <span className="fw-semibold">React</span>
                </div>
              </div>
            </div>

            <div className="alert alert-warning">
              <i className="bi bi-exclamation-triangle me-2"></i>
              <strong>Important:</strong> These settings currently demonstrate the interface only. They do not yet change actual platform behavior or save to the database.
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AdminSettings;
