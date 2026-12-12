
import React from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Total Users',
      value: '1,248',
      change: '+12% this month',
      icon: 'bi-people',
      color: 'primary'
    },
    {
      title: 'Total Products',
      value: '856',
      change: '+8% this month',
      icon: 'bi-box-seam',
      color: 'success'
    },
    {
      title: 'Total Orders',
      value: '432',
      change: '+18% this month',
      icon: 'bi-cart-check',
      color: 'warning'
    },
    {
      title: 'Total Revenue',
      value: 'KES 2.4M',
      change: '+15% this month',
      icon: 'bi-currency-exchange',
      color: 'info'
    }
  ];

  const recentOrders = [
    {
      id: '#AGR001',
      customer: 'John Kamau',
      product: 'Fresh Tomatoes',
      amount: 'KES 8,500',
      status: 'Completed'
    },
    {
      id: '#AGR002',
      customer: 'Mary Wanjiku',
      product: 'Organic Fertilizer',
      amount: 'KES 12,000',
      status: 'Processing'
    },
    {
      id: '#AGR003',
      customer: 'Peter Otieno',
      product: 'Maize Seeds',
      amount: 'KES 6,500',
      status: 'Pending'
    },
    {
      id: '#AGR004',
      customer: 'Grace Njeri',
      product: 'Farm Tools',
      amount: 'KES 15,000',
      status: 'Completed'
    }
  ];

  const activities = [
    {
      title: 'New farmer registered',
      description: 'A new farmer joined AgriLink.',
      time: '10 minutes ago',
      icon: 'bi-person-plus',
      color: 'success'
    },
    {
      title: 'New product listed',
      description: 'Organic vegetables added to the marketplace.',
      time: '35 minutes ago',
      icon: 'bi-box-seam',
      color: 'primary'
    },
    {
      title: 'New order received',
      description: 'An order was placed by a buyer.',
      time: '1 hour ago',
      icon: 'bi-cart-check',
      color: 'warning'
    },
    {
      title: 'Payment received',
      description: 'A customer completed a payment.',
      time: '2 hours ago',
      icon: 'bi-wallet2',
      color: 'info'
    }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-success-subtle text-success-emphasis';
      case 'Processing':
        return 'bg-primary-subtle text-primary-emphasis';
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
          <h3 className="fw-bold mb-1">
            Admin Dashboard
          </h3>

          <p className="text-muted mb-0">
            Welcome back! Here's what's happening across AgriLink.
          </p>
        </div>

        <button
          className="btn btn-success mt-3 mt-md-0"
          onClick={() => navigate('/admin/reports')}
        >
          <i className="bi bi-bar-chart me-2"></i>
          View Reports
        </button>

      </div>

      {/* STATISTICS */}
      <div className="row g-4 mb-4">

        {stats.map((stat, index) => (
          <div className="col-12 col-sm-6 col-xl-3" key={index}>

            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center mb-3">

                  <span className="text-muted fw-semibold">
                    {stat.title}
                  </span>

                  <div className={`bg-${stat.color}-subtle text-${stat.color} rounded-3 p-3`}>
                    <i className={`bi ${stat.icon} fs-4`}></i>
                  </div>

                </div>

                <h3 className="fw-bold mb-2">
                  {stat.value}
                </h3>

                <small className="text-success">
                  <i className="bi bi-graph-up-arrow me-1"></i>
                  {stat.change}
                </small>

              </div>
            </div>

          </div>
        ))}

      </div>

      {/* QUICK ACTIONS */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">
            Quick Actions
          </h5>

          <div className="row g-3">

            <div className="col-12 col-md-3">
              <button
                className="btn btn-outline-success w-100 p-3"
                onClick={() => navigate('/admin/users')}
              >
                <i className="bi bi-people fs-4 d-block mb-2"></i>
                Manage Users
              </button>
            </div>

            <div className="col-12 col-md-3">
              <button
                className="btn btn-outline-primary w-100 p-3"
                onClick={() => navigate('/admin/products')}
              >
                <i className="bi bi-box-seam fs-4 d-block mb-2"></i>
                Manage Products
              </button>
            </div>

            <div className="col-12 col-md-3">
              <button
                className="btn btn-outline-warning w-100 p-3"
                onClick={() => navigate('/admin/orders')}
              >
                <i className="bi bi-cart-check fs-4 d-block mb-2"></i>
                Manage Orders
              </button>
            </div>

            <div className="col-12 col-md-3">
              <button
                className="btn btn-outline-info w-100 p-3"
                onClick={() => navigate('/admin/payments')}
              >
                <i className="bi bi-wallet2 fs-4 d-block mb-2"></i>
                View Payments
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* RECENT ORDERS */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h5 className="fw-bold mb-0">
              Recent Orders
            </h5>

            <button
              className="btn btn-sm btn-outline-success"
              onClick={() => navigate('/admin/orders')}
            >
              View All
            </button>

          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {recentOrders.map((order, index) => (
                  <tr key={index}>

                    <td className="fw-semibold">
                      {order.id}
                    </td>

                    <td>{order.customer}</td>

                    <td>{order.product}</td>

                    <td className="fw-semibold">
                      {order.amount}
                    </td>

                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* RECENT ACTIVITIES */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <h5 className="fw-bold mb-4">
            Recent Platform Activities
          </h5>

          <div className="d-flex flex-column gap-4">

            {activities.map((activity, index) => (
              <div
                className="d-flex align-items-start gap-3"
                key={index}
              >

                <div className={`bg-${activity.color}-subtle text-${activity.color} rounded-circle p-3`}>
                  <i className={`bi ${activity.icon} fs-5`}></i>
                </div>

                <div className="flex-grow-1">

                  <h6 className="fw-bold mb-1">
                    {activity.title}
                  </h6>

                  <p className="text-muted mb-1">
                    {activity.description}
                  </p>

                  <small className="text-muted">
                    {activity.time}
                  </small>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
