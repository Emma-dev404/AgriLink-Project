
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer
      className="text-white mt-auto"
      style={{ backgroundColor: '#103d29' }}
    >
      <div className="container py-5">

        <div className="row g-5">

          {/* Brand and Description */}
          <div className="col-lg-4 col-md-6">

            <Link
              to="/"
              className="text-decoration-none d-inline-flex align-items-center gap-2 mb-3"
            >
              <span
                className="d-flex align-items-center justify-content-center rounded-3"
                style={{
                  width: '45px',
                  height: '45px',
                  backgroundColor: '#219653',
                  color: '#ffffff',
                  fontSize: '23px'
                }}
              >
                <i className="bi bi-flower1"></i>
              </span>

              <span className="fw-bold fs-3 text-white">
                Agri<span style={{ color: '#79d99a' }}>Link</span>
              </span>
            </Link>

            <p
              className="lh-lg mb-4"
              style={{ color: '#c4d8cb', maxWidth: '360px' }}
            >
              Connecting farmers, buyers and agricultural suppliers
              through a smarter digital marketplace. Together, we are
              building better opportunities for agriculture.
            </p>

            <div className="d-flex gap-3">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="d-flex align-items-center justify-content-center rounded-circle text-white text-decoration-none"
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#24583e'
                }}
              >
                <i className="bi bi-facebook fs-5"></i>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="d-flex align-items-center justify-content-center rounded-circle text-white text-decoration-none"
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#24583e'
                }}
              >
                <i className="bi bi-instagram fs-5"></i>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="d-flex align-items-center justify-content-center rounded-circle text-white text-decoration-none"
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#24583e'
                }}
              >
                <i className="bi bi-linkedin fs-5"></i>
              </a>

            </div>
          </div>

          {/* Explore */}
          <div className="col-6 col-lg-2 col-md-6">

            <h6 className="fw-bold mb-4 text-white">Explore</h6>

            <div className="d-flex flex-column gap-3">

              <Link to="/" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                Home
              </Link>

              <Link to="/about" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                About Us
              </Link>

              <Link to="/marketplace" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                Marketplace
              </Link>

              <Link to="/contact" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                Contact Us
              </Link>

            </div>
          </div>

          {/* Marketplace */}
          <div className="col-6 col-lg-3 col-md-6">

            <h6 className="fw-bold mb-4 text-white">Marketplace</h6>

            <div className="d-flex flex-column gap-3">

              <Link to="/marketplace?category=Vegetables" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                Fresh Produce
              </Link>

              <Link to="/marketplace?type=Farming Input" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                Farming Inputs
              </Link>

              <Link to="/register" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                Become a Farmer
              </Link>

              <Link to="/register" className="text-decoration-none" style={{ color: '#c4d8cb' }}>
                Become a Supplier
              </Link>

            </div>
          </div>

          {/* Get Started */}
          <div className="col-lg-3 col-md-6">

            <h6 className="fw-bold mb-3 text-white">Get Started</h6>

            <p className="lh-lg mb-4" style={{ color: '#c4d8cb' }}>
              Be part of a growing agricultural community.
              Discover products, connect with businesses and grow your opportunities.
            </p>

            <Link
              to="/register"
              className="btn fw-semibold px-4 py-3 text-white"
              style={{
                backgroundColor: '#219653',
                borderRadius: '8px'
              }}
            >
              Join AgriLink
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

          </div>

        </div>

        {/* Divider */}
        <hr
          className="my-5"
          style={{ borderColor: '#527461', opacity: 0.6 }}
        />

        {/* Bottom Footer */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 text-center text-md-start">

          <p className="mb-0 small" style={{ color: '#c4d8cb' }}>
            © {new Date().getFullYear()} AgriLink. All rights reserved.
          </p>

          <p className="mb-0 small fw-medium" style={{ color: '#79d99a' }}>
            Growing connections. Growing opportunities.
            <i className="bi bi-heart-fill ms-2"></i>
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
