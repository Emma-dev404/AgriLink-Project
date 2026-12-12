
import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `nav-link px-3 fw-semibold ${
      isActive ? 'active' : ''
    }`;

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top bg-white border-bottom shadow-sm py-3"
      style={{ zIndex: 1030 }}
    >
      <div className="container">

        {/* Brand */}
        <Link
          className="navbar-brand d-flex align-items-center gap-2 me-4"
          to="/"
        >
          <span
            className="d-flex align-items-center justify-content-center rounded-3 text-white"
            style={{
              width: '43px',
              height: '43px',
              backgroundColor: '#176b42',
              fontSize: '22px'
            }}
          >
            <i className="bi bi-flower1"></i>
          </span>

          <span className="fw-bold fs-3" style={{ color: '#103d29' }}>
            Agri<span style={{ color: '#219653' }}>Link</span>
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#agriNavigation"
          aria-controls="agriNavigation"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="agriNavigation">

          <div className="navbar-nav mx-auto align-items-lg-center gap-lg-2 mt-3 mt-lg-0">

            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/marketplace" className={navLinkClass}>
              Marketplace
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>

          </div>

          {/* Authentication Buttons */}
          <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 mt-3 mt-lg-0">

            <Link
              to="/login"
              className="btn fw-semibold px-4 py-2"
              style={{
                color: '#176b42',
                border: '1px solid #176b42',
                borderRadius: '8px'
              }}
            >
              Login
            </Link>

            <Link
              to="/register"
              className="btn text-white fw-semibold px-4 py-2"
              style={{
                backgroundColor: '#176b42',
                borderRadius: '8px'
              }}
            >
              Get Started
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

          </div>

        </div>
      </div>

      <style>{`
        .navbar .nav-link {
          color: #52665a;
          transition: color 0.2s ease;
        }

        .navbar .nav-link:hover,
        .navbar .nav-link.active {
          color: #176b42;
        }

        .navbar .nav-link.active {
          font-weight: 700;
        }

        .navbar .btn:hover {
          filter: brightness(0.94);
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
