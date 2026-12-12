
import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';

function FarmerLayout() {
  const navigate = useNavigate();

  const navigation = [
    {
      title: 'MAIN MENU',
      links: [
        { name: 'Dashboard', path: '/farmer/dashboard', icon: 'bi-speedometer2' },
        { name: 'Farm Profile', path: '/farmer/farm-profile', icon: 'bi-house-door' },
        { name: 'My Produce', path: '/farmer/produce', icon: 'bi-basket' },
        { name: 'Add Produce', path: '/farmer/produce/add', icon: 'bi-plus-circle' },
      ],
    },
    {
      title: 'BUSINESS',
      links: [
        { name: 'Orders Received', path: '/farmer/orders', icon: 'bi-box-seam' },
        { name: 'Sales History', path: '/farmer/sales', icon: 'bi-graph-up-arrow' },
        { name: 'Messages', path: '/farmer/messages', icon: 'bi-chat-dots' },
        { name: 'Reviews', path: '/farmer/reviews', icon: 'bi-star' },
      ],
    },
    {
      title: 'ACCOUNT',
      links: [
        { name: 'My Profile', path: '/farmer/profile', icon: 'bi-person-circle' },
      ],
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="container-fluid bg-light min-vh-100 p-0">
      <div className="row g-0 min-vh-100">

        {/* SIDEBAR */}
        <aside className="col-lg-2 col-md-3 bg-success text-white min-vh-100">

          <div className="p-3 border-bottom border-light border-opacity-25">
            <Link
              to="/farmer/dashboard"
              className="text-white text-decoration-none d-flex align-items-center gap-2"
            >
              <i className="bi bi-flower1 fs-2"></i>
              <div>
                <h4 className="fw-bold mb-0">AgriLink</h4>
                <small className="text-white-50">Farmer Portal</small>
              </div>
            </Link>
          </div>

          <div className="p-3">
            {navigation.map((section) => (
              <div key={section.title} className="mb-4">

                <small className="text-white-50 fw-bold">
                  {section.title}
                </small>

                <div className="mt-2">
                  {section.links.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      end
                      className={({ isActive }) =>
                        `d-flex align-items-center gap-3 text-decoration-none rounded p-2 mb-1 ${
                          isActive
                            ? 'bg-white text-success fw-bold'
                            : 'text-white'
                        }`
                      }
                    >
                      <i className={`bi ${link.icon}`}></i>
                      <span>{link.name}</span>
                    </NavLink>
                  ))}
                </div>

              </div>
            ))}
          </div>

          <div className="p-3 mt-auto">
            <button
              onClick={handleLogout}
              className="btn btn-outline-light w-100"
            >
              <i className="bi bi-box-arrow-left me-2"></i>
              Logout
            </button>
          </div>

        </aside>

        {/* MAIN CONTENT */}
        <div className="col-lg-10 col-md-9">

          {/* TOP NAVBAR */}
          <nav className="navbar navbar-expand bg-white shadow-sm px-3 px-md-4 py-3">
            <div className="container-fluid">

              <div>
                <h5 className="fw-bold mb-0">Farmer Workspace</h5>
                <small className="text-muted">
                  Manage your farm and grow your business.
                </small>
              </div>

              <div className="d-flex align-items-center gap-3">

                <Link
                  to="/farmer/messages"
                  className="text-success fs-5"
                  title="Messages"
                >
                  <i className="bi bi-chat-dots"></i>
                </Link>

                <Link
                  to="/farmer/profile"
                  className="text-success fs-5"
                  title="Profile"
                >
                  <i className="bi bi-person-circle"></i>
                </Link>

                <Link
                  to="/"
                  className="btn btn-outline-success btn-sm"
                >
                  Visit Website
                </Link>

              </div>
            </div>
          </nav>

          {/* PAGE CONTENT */}
          <main className="p-3 p-md-4">
            <Outlet />
          </main>

        </div>
      </div>
    </div>
  );
}

export default FarmerLayout;
