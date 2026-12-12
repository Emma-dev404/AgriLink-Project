
import React from 'react';

function AdminProfile() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="container-fluid py-4">
      <h3 className="fw-bold mb-2">Administrator Profile</h3>
      <p className="text-muted mb-4">
        View your administrator account information.
      </p>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: 90, height: 90, fontSize: 35 }}>
              <i className="bi bi-person-fill"></i>
            </div>
            <h4 className="fw-bold mt-3">
              {user.fullName || user.username || 'Administrator'}
            </h4>
            <span className="badge bg-success">Administrator</span>
          </div>

          <hr />

          <p><strong>Username:</strong> {user.username || 'Not available'}</p>
          <p><strong>Email:</strong> {user.email || 'Not available'}</p>
          <p><strong>Account Type:</strong> Administrator</p>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
