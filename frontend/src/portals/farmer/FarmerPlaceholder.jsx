
import React from 'react';

function FarmerPlaceholder({ title }) {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body p-5 text-center">
        <i className="bi bi-flower1 text-success display-4"></i>
        <h3 className="fw-bold mt-3">{title}</h3>
        <p className="text-muted">
          This section is being developed.
          It will be connected to your AgriLink system.
        </p>
      </div>
    </div>
  );
}

export default FarmerPlaceholder;
