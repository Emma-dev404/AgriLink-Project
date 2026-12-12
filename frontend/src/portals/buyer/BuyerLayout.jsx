
import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

function BuyerLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');

    navigate('/login');
  };

  const menuItems = [
    {
      title: 'MAIN MENU',
      items: [
        { name: 'Dashboard', path: '/buyer/dashboard', icon: 'bi-speedometer2' },
        { name: 'Browse Marketplace', path: '/buyer/marketplace', icon: 'bi-shop' },
        { name: 'Shopping Cart', path: '/buyer/cart', icon: 'bi-cart3' },
        { name: 'My Orders', path: '/buyer/orders', icon: 'bi-box-seam' },
      ],
    },
    {
      title: 'MY ACTIVITY',
      items: [
        { name: 'Messages', path: '/buyer/messages', icon: 'bi-chat-dots' },
        { name: 'My Favorites', path: '/buyer/favorites', icon: 'bi-heart' },
      ],
    },
    {
      title: 'ACCOUNT',
      items: [
        { name: 'My Profile', path: '/buyer/profile', icon: 'bi-person-circle' },
      ],
    },
  ];

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* SIDEBAR */}
      <aside
        className="d-flex flex-column text-white p-3"
        style={{
          width: '260px',
          minWidth: '260px',
          backgroundColor: '#14532d',
        }}
      >
        <div className="d-flex align-items-center gap-2 mb-4 px-2">
          <i className="bi bi-flower1 fs-2 text-warning"></i>
          <div>
            <h4 className="fw-bold mb-0">AgriLink</h4>
            <small className="text-white-50">Buyer Portal</small>
          </div>
        </div>

        <hr className="border-light opacity-25" />

        <div className="flex-grow-1">
          {menuItems.map((section) => (
            <div key={section.title} className="mb-4">
              <small className="text-uppercase text-white-50 fw-bold px-2">
                {section.title}
              </small>

              <div className="mt-2">
                {section.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `d-flex align-items-center gap-3 text-decoration-none rounded-3 px-3 py-2 mb-1 ${
                        isActive
                          ? 'bg-white text-success fw-bold'
                          : 'text-white'
                      }`
                    }
                  >
                    <i className={`bi ${item.icon} fs-5`}></i>
                    <span>{item.name}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-top border-light border-opacity-25 pt-3">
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
      <div className="flex-grow-1 d-flex flex-column">

        {/* TOP NAVBAR */}
        <nav className="navbar bg-white shadow-sm px-4 py-3">
          <div>
            <h5 className="fw-bold mb-0 text-dark">
              Buyer Workspace
            </h5>
            <small className="text-muted">
              Your agricultural shopping centre
            </small>
          </div>

          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-light position-relative"
              onClick={() => navigate('/buyer/messages')}
              title="Messages"
            >
              <i className="bi bi-chat-dots fs-5"></i>
            </button>

            <button
              className="btn btn-light"
              onClick={() => navigate('/buyer/cart')}
              title="Shopping Cart"
            >
              <i className="bi bi-cart3 fs-5"></i>
            </button>

            <button
              className="btn btn-light"
              onClick={() => navigate('/buyer/profile')}
              title="My Profile"
            >
              <i className="bi bi-person-circle fs-5"></i>
            </button>

            <button
              className="btn btn-success"
              onClick={() => navigate('/')}
            >
              <i className="bi bi-house me-2"></i>
              Visit Website
            </button>
          </div>
        </nav>

        {/* PAGE CONTENT */}
        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>

        <footer className="bg-white text-center py-3 border-top">
          <small className="text-muted">
            © {new Date().getFullYear()} AgriLink. Connecting farmers and buyers.
          </small>
        </footer>

      </div>
    </div>
  );
}

export default BuyerLayout;
