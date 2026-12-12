
import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const stats = [
    {
      title: 'Total Orders',
      value: '24',
      icon: 'bi-bag-check',
      color: 'primary',
      change: '+12% this month',
    },
    {
      title: 'Total Purchases',
      value: 'KES 125,400',
      icon: 'bi-wallet2',
      color: 'success',
      change: 'Your purchase value',
    },
    {
      title: 'Pending Orders',
      value: '04',
      icon: 'bi-clock-history',
      color: 'warning',
      change: 'Awaiting fulfilment',
    },
    {
      title: 'Favorite Products',
      value: '12',
      icon: 'bi-heart',
      color: 'danger',
      change: 'Saved products',
    },
  ];

  const recentOrders = [
    {
      id: 'AG001',
      product: 'Fresh Red Tomatoes',
      farmer: 'Green Valley Farm',
      date: '10 Dec 2026',
      amount: 'KES 8,000',
      status: 'Delivered',
    },
    {
      id: 'AG002',
      product: 'Fresh Carrots',
      farmer: 'Nakuru Fresh Farm',
      date: '09 Dec 2026',
      amount: 'KES 6,000',
      status: 'Processing',
    },
    {
      id: 'AG003',
      product: 'Irish Potatoes',
      farmer: 'Meru Agricultural Farm',
      date: '08 Dec 2026',
      amount: 'KES 12,500',
      status: 'Pending',
    },
    {
      id: 'AG004',
      product: 'Fresh Cabbages',
      farmer: 'Nyeri Green Farm',
      date: '06 Dec 2026',
      amount: 'KES 4,500',
      status: 'Delivered',
    },
  ];

  const recommendedProducts = [
    {
      name: 'Fresh Red Tomatoes',
      category: 'Vegetables',
      price: 'KES 80/kg',
      location: 'Kiambu',
      icon: 'bi-basket2',
    },
    {
      name: 'Fresh Carrots',
      category: 'Vegetables',
      price: 'KES 60/kg',
      location: 'Nakuru',
      icon: 'bi-flower1',
    },
    {
      name: 'Irish Potatoes',
      category: 'Tubers',
      price: 'KES 70/kg',
      location: 'Meru',
      icon: 'bi-box-seam',
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-success-subtle text-success';
      case 'Processing':
        return 'bg-primary-subtle text-primary';
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  return (
    <div>

      {/* PAGE HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Buyer Dashboard</h3>
          <p className="text-muted mb-0">
            Welcome back! Here's an overview of your shopping activity.
          </p>
        </div>

        <Link to="/buyer/marketplace" className="btn btn-success mt-3 mt-md-0">
          <i className="bi bi-shop me-2"></i>
          Browse Marketplace
        </Link>
      </div>

      {/* STATISTICS */}
      <div className="row g-3 mb-4">
        {stats.map((stat, index) => (
          <div className="col-12 col-sm-6 col-xl-3" key={index}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <p className="text-muted mb-1">{stat.title}</p>
                    <h4 className="fw-bold mb-0">{stat.value}</h4>
                  </div>

                  <div className={`bg-${stat.color}-subtle text-${stat.color} rounded-3 p-3`}>
                    <i className={`bi ${stat.icon} fs-4`}></i>
                  </div>
                </div>

                <small className="text-muted">{stat.change}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* QUICK ACTIONS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-3">Quick Actions</h5>

          <div className="row g-3">
            <div className="col-6 col-md-3">
              <Link
                to="/buyer/marketplace"
                className="btn btn-light border w-100 py-3 h-100"
              >
                <i className="bi bi-search fs-3 text-success d-block mb-2"></i>
                Browse Products
              </Link>
            </div>

            <div className="col-6 col-md-3">
              <Link
                to="/buyer/cart"
                className="btn btn-light border w-100 py-3 h-100"
              >
                <i className="bi bi-cart3 fs-3 text-success d-block mb-2"></i>
                View Cart
              </Link>
            </div>

            <div className="col-6 col-md-3">
              <Link
                to="/buyer/orders"
                className="btn btn-light border w-100 py-3 h-100"
              >
                <i className="bi bi-box-seam fs-3 text-success d-block mb-2"></i>
                Track Orders
              </Link>
            </div>

            <div className="col-6 col-md-3">
              <Link
                to="/buyer/favorites"
                className="btn btn-light border w-100 py-3 h-100"
              >
                <i className="bi bi-heart fs-3 text-success d-block mb-2"></i>
                My Favorites
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Recent Orders</h5>
            <Link to="/buyer/orders" className="text-success text-decoration-none fw-semibold">
              View All
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Product</th>
                  <th>Farmer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="fw-semibold">{order.id}</td>
                    <td>{order.product}</td>
                    <td>{order.farmer}</td>
                    <td>{order.date}</td>
                    <td className="fw-semibold">{order.amount}</td>
                    <td>
                      <span className={`badge ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <Link
                        to={`/buyer/orders/${order.id}`}
                        className="btn btn-sm btn-outline-success"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* RECOMMENDED PRODUCTS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Recommended Products</h5>

            <Link to="/buyer/marketplace" className="text-success text-decoration-none fw-semibold">
              Explore More
            </Link>
          </div>

          <div className="row g-3">
            {recommendedProducts.map((product, index) => (
              <div className="col-12 col-md-4" key={index}>
                <div className="border rounded-3 p-3 h-100">
                  <div className="bg-success-subtle rounded-3 p-3 text-center mb-3">
                    <i className={`bi ${product.icon} display-5 text-success`}></i>
                  </div>

                  <span className="badge bg-light text-success mb-2">
                    {product.category}
                  </span>

                  <h6 className="fw-bold">{product.name}</h6>

                  <p className="text-muted small mb-1">
                    <i className="bi bi-geo-alt me-1"></i>
                    {product.location}
                  </p>

                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="fw-bold text-success">{product.price}</span>

                    <Link
                      to="/buyer/marketplace"
                      className="btn btn-sm btn-outline-success"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM INFORMATION */}
      <div className="row g-3">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-success-subtle text-success rounded-circle p-3">
                  <i className="bi bi-truck fs-3"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Delivery Updates</h6>
                  <p className="text-muted small mb-0">
                    Keep track of your purchases and delivery progress.
                  </p>
                </div>
              </div>

              <Link to="/buyer/orders" className="btn btn-outline-success btn-sm mt-3">
                Track My Orders
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-warning-subtle text-warning rounded-circle p-3">
                  <i className="bi bi-chat-dots fs-3"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">Need Help?</h6>
                  <p className="text-muted small mb-0">
                    Contact farmers directly about products and orders.
                  </p>
                </div>
              </div>

              <Link to="/buyer/messages" className="btn btn-outline-success btn-sm mt-3">
                Open Messages
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
