
import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

function AdminLayout() {
  const navigate = useNavigate();

  const menuItems = [
    { title: 'Dashboard', path: '/admin/dashboard', icon: 'bi-speedometer2' },
    { title: 'User Management', path: '/admin/users', icon: 'bi-people' },
    { title: 'Product Management', path: '/admin/products', icon: 'bi-box-seam' },
    { title: 'Order Management', path: '/admin/orders', icon: 'bi-cart-check' },
    { title: 'Payment Management', path: '/admin/payments', icon: 'bi-wallet2' },
    { title: 'Delivery Management', path: '/admin/deliveries', icon: 'bi-truck' },
    { title: 'Complaints & Reviews', path: '/admin/complaints', icon: 'bi-chat-square-text' },
    { title: 'Reports & Analytics', path: '/admin/reports', icon: 'bi-bar-chart' },
    { title: 'Announcements', path: '/admin/announcements', icon: 'bi-megaphone' },
    { title: 'Admin Settings', path: '/admin/settings', icon: 'bi-gear' },
    { title: 'My Profile', path: '/admin/profile', icon: 'bi-person-circle' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* SIDEBAR */}
      <aside
        className="d-flex flex-column text-white shadow"
        style={{
          width: '260px',
          minWidth: '260px',
          backgroundColor: '#198754'
        }}
      >
        <div className="p-4 border-bottom border-light border-opacity-25">
          <h4 className="fw-bold text-white mb-1">
            <i className="bi bi-flower1 me-2"></i>
            AgriLink
          </h4>
          <small className="text-white">
            Administrator Portal
          </small>
        </div>

        <div className="p-3 flex-grow-1">
          <small className="fw-bold text-white px-3">
            MAIN MENU
          </small>

          <nav className="nav flex-column gap-1 mt-3">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link rounded-3 d-flex align-items-center py-2 px-3 ${
                    isActive
                      ? 'bg-white text-success fw-bold'
                      : 'text-white'
                  }`
                }
                style={({ isActive }) => ({
                  transition: '0.2s',
                  opacity: isActive ? 1 : 0.9
                })}
              >
                <i className={`bi ${item.icon} me-3 fs-5`}></i>
                <span>{item.title}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-3 border-top border-light border-opacity-25">
          <button
            className="btn btn-outline-light w-100"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-left me-2"></i>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-grow-1 d-flex flex-column">

        {/* TOP NAVBAR */}
        <header className="bg-white shadow-sm px-4 py-3">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h5 className="fw-bold text-success mb-0">
                Administration
              </h5>
              <small className="text-muted">
                Manage your AgriLink platform
              </small>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="text-end d-none d-sm-block">
                <div className="fw-semibold text-success">
                  Administrator
                </div>
                <small className="text-muted">
                  System Admin
                </small>
              </div>

              <div
                className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style={{ width: '42px', height: '42px' }}
              >
                A
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-3 p-md-4 flex-grow-1">
          <Outlet />
        </main>

        {/* FOOTER */}
        <footer className="bg-white border-top text-center py-3">
          <small className="text-muted">
            © {new Date().getFullYear()} AgriLink. All rights reserved.
          </small>
        </footer>

      </div>
    </div>
  );
}

export default AdminLayout;
