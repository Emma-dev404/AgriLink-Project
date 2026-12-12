
import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const statistics = [
    {
      title: 'Total Produce',
      value: '24',
      description: 'Active product listings',
      icon: 'bi-basket',
      color: 'success',
    },
    {
      title: 'Orders Received',
      value: '18',
      description: '12 completed orders',
      icon: 'bi-box-seam',
      color: 'primary',
    },
    {
      title: 'Total Sales',
      value: 'KES 85,400',
      description: 'Your overall sales',
      icon: 'bi-currency-dollar',
      color: 'warning',
    },
    {
      title: 'Pending Orders',
      value: '06',
      description: 'Orders awaiting action',
      icon: 'bi-clock-history',
      color: 'danger',
    },
  ];

  const recentOrders = [
    {
      id: 'AG001',
      buyer: 'Green Basket Stores',
      product: 'Fresh Tomatoes',
      quantity: '50 kg',
      amount: 'KES 4,000',
      status: 'Pending',
    },
    {
      id: 'AG002',
      buyer: 'Sunrise Hotel',
      product: 'Fresh Carrots',
      quantity: '30 kg',
      amount: 'KES 1,800',
      status: 'Processing',
    },
    {
      id: 'AG003',
      buyer: 'City Fresh Market',
      product: 'Irish Potatoes',
      quantity: '100 kg',
      amount: 'KES 7,000',
      status: 'Completed',
    },
    {
      id: 'AG004',
      buyer: 'Valley Supermarket',
      product: 'Green Cabbages',
      quantity: '40 pieces',
      amount: 'KES 1,800',
      status: 'Pending',
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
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

      {/* PAGE HEADING */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark">Dashboard</h3>
          <p className="text-muted mb-0">
            Welcome back! Here's what's happening on your farm.
          </p>
        </div>

        <Link
          to="/farmer/produce/add"
          className="btn btn-success mt-3 mt-md-0"
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add New Produce
        </Link>
      </div>

      {/* STATISTICS */}
      <div className="row g-3 mb-4">
        {statistics.map((item, index) => (
          <div className="col-xl-3 col-sm-6" key={index}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-3">

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted small fw-semibold">
                    {item.title}
                  </span>

                  <div className={`bg-${item.color}-subtle text-${item.color} rounded p-2`}>
                    <i className={`bi ${item.icon} fs-5`}></i>
                  </div>
                </div>

                <h4 className="fw-bold mb-1">{item.value}</h4>

                <small className="text-muted">
                  {item.description}
                </small>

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

            <div className="col-md-3 col-6">
              <Link
                to="/farmer/produce/add"
                className="btn btn-outline-success w-100 py-3"
              >
                <i className="bi bi-plus-circle fs-4 d-block mb-2"></i>
                Add Produce
              </Link>
            </div>

            <div className="col-md-3 col-6">
              <Link
                to="/farmer/produce"
                className="btn btn-outline-success w-100 py-3"
              >
                <i className="bi bi-basket fs-4 d-block mb-2"></i>
                My Produce
              </Link>
            </div>

            <div className="col-md-3 col-6">
              <Link
                to="/farmer/orders"
                className="btn btn-outline-success w-100 py-3"
              >
                <i className="bi bi-box-seam fs-4 d-block mb-2"></i>
                View Orders
              </Link>
            </div>

            <div className="col-md-3 col-6">
              <Link
                to="/farmer/sales"
                className="btn btn-outline-success w-100 py-3"
              >
                <i className="bi bi-graph-up-arrow fs-4 d-block mb-2"></i>
                Sales History
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3 p-md-4">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="fw-bold mb-1">Recent Orders</h5>
              <small className="text-muted">
                Keep track of your latest customer orders.
              </small>
            </div>

            <Link
              to="/farmer/orders"
              className="text-success text-decoration-none fw-semibold"
            >
              View All
            </Link>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Buyer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="fw-semibold">{order.id}</td>
                    <td>{order.buyer}</td>
                    <td>{order.product}</td>
                    <td>{order.quantity}</td>
                    <td className="fw-semibold">{order.amount}</td>
                    <td>
                      <span className={`badge ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <Link
                        to={`/farmer/orders/${order.id}`}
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

      {/* FARM BUSINESS OVERVIEW */}
      <div className="row g-3">

        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-success-subtle text-success rounded p-3">
                  <i className="bi bi-star fs-4"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-0">Customer Reviews</h5>
                  <small className="text-muted">Your marketplace reputation</small>
                </div>
              </div>

              <h3 className="fw-bold">4.8 / 5.0</h3>
              <p className="text-muted mb-3">
                Your average farmer rating.
              </p>

              <Link
                to="/farmer/reviews"
                className="btn btn-outline-success btn-sm"
              >
                View Reviews
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-primary-subtle text-primary rounded p-3">
                  <i className="bi bi-chat-dots fs-4"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-0">Messages</h5>
                  <small className="text-muted">Stay connected with buyers</small>
                </div>
              </div>

              <h3 className="fw-bold">03 New</h3>
              <p className="text-muted mb-3">
                You have new buyer messages waiting for a response.
              </p>

              <Link
                to="/farmer/messages"
                className="btn btn-outline-success btn-sm"
              >
                Open Messages
              </Link>
            </div>
          </div>
        </div>

      </div>

      <div className="text-center mt-4">
        <small className="text-muted">
          AgriLink Farmer Portal | Growing Together, Connecting Markets.
        </small>
      </div>

    </div>
  );
}

export default Dashboard;
