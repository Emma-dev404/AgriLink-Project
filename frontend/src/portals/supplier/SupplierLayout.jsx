
import React from 'react';
import {
  NavLink,
  Outlet,
  useNavigate
} from 'react-router-dom';

function SupplierLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');

    navigate('/login');
  };

  const menuItems = [
    {
      title: 'Dashboard',
      icon: 'bi-grid',
      path: '/supplier/dashboard'
    },
    {
      title: 'My Products',
      icon: 'bi-box-seam',
      path: '/supplier/products'
    },
    {
      title: 'Add Product',
      icon: 'bi-plus-circle',
      path: '/supplier/products/add'
    },
    {
      title: 'Supplier Orders',
      icon: 'bi-cart-check',
      path: '/supplier/orders'
    },
    {
      title: 'Messages',
      icon: 'bi-chat-dots',
      path: '/supplier/messages'
    },
    {
      title: 'My Profile',
      icon: 'bi-person-circle',
      path: '/supplier/profile'
    }
  ];

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* SIDEBAR */}
      <aside
        className="text-white d-flex flex-column"
        style={{
          width: '260px',
          minWidth: '260px',
          backgroundColor: '#14532d'
        }}
      >

        {/* BRAND */}
        <div className="p-4 border-bottom border-secondary">
          <h3 className="fw-bold mb-1">
            <i className="bi bi-flower1 me-2"></i>
            AgriLink
          </h3>

          <small className="text-white-50">
            Supplier Portal
          </small>
        </div>

        {/* PROFILE */}
        <div className="p-4 border-bottom border-secondary">
          <div className="d-flex align-items-center gap-3">

            <div
              className="rounded-circle bg-white text-success d-flex align-items-center justify-content-center fw-bold"
              style={{
                width: '45px',
                height: '45px'
              }}
            >
              <i className="bi bi-shop fs-4"></i>
            </div>

            <div>
              <h6 className="mb-0 fw-bold">
                Supplier Account
              </h6>

              <small className="text-white-50">
                Business Partner
              </small>
            </div>

          </div>
        </div>

        {/* NAVIGATION */}
        <div className="p-3 flex-grow-1">

          <small className="text-uppercase text-white-50 fw-bold px-3">
            Main Menu
          </small>

          <nav className="nav flex-column gap-2 mt-3">

            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link rounded-3 px-3 py-3 d-flex align-items-center gap-3 ${
                    isActive
                      ? 'bg-white text-success fw-bold shadow-sm'
                      : 'text-white'
                  }`
                }
              >
                <i className={`bi ${item.icon} fs-5`}></i>
                <span>{item.title}</span>
              </NavLink>
            ))}

          </nav>

        </div>

        {/* LOGOUT */}
        <div className="p-3 border-top border-secondary">

          <button
            onClick={handleLogout}
            className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2"
          >
            <i className="bi bi-box-arrow-right"></i>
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
                Supplier Workspace
              </h5>

              <small className="text-muted">
                Manage your agricultural supplies and orders
              </small>
            </div>

            <div className="d-flex align-items-center gap-3">

              <button
                onClick={() => navigate('/supplier/messages')}
                className="btn btn-light position-relative"
                title="Messages"
              >
                <i className="bi bi-bell fs-5"></i>
              </button>

              <button
                onClick={() => navigate('/supplier/profile')}
                className="btn btn-light"
                title="My Profile"
              >
                <i className="bi bi-person-circle fs-5"></i>
              </button>

            </div>

          </div>

        </header>

        {/* PAGE CONTENT */}
        <main className="p-4 flex-grow-1">

          <Outlet />

        </main>

        {/* FOOTER */}
        <footer className="bg-white border-top text-center py-3">

          <small className="text-muted">
            © {new Date().getFullYear()} AgriLink.
            Connecting Agricultural Suppliers to Markets.
          </small>

        </footer>

      </div>

    </div>
  );
}

export default SupplierLayout;
