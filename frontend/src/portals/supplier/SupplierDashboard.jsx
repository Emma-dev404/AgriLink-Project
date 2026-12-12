
import React from 'react';
import { useNavigate } from 'react-router-dom';

function SupplierDashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Total Products',
      value: '24',
      icon: 'bi-box-seam',
      color: 'success',
      change: '+4 this month'
    },
    {
      title: 'Active Orders',
      value: '12',
      icon: 'bi-cart-check',
      color: 'primary',
      change: '5 pending'
    },
    {
      title: 'Total Sales',
      value: 'KES 85,400',
      icon: 'bi-currency-exchange',
      color: 'warning',
      change: '+12% this month'
    },
    {
      title: 'Completed Orders',
      value: '38',
      icon: 'bi-check-circle',
      color: 'info',
      change: 'Successfully delivered'
    }
  ];

  const recentOrders = [
    {
      id: '#SUP001',
      buyer: 'Green Valley Farm',
      product: 'Organic Fertilizer',
      amount: 'KES 12,500',
      status: 'Pending'
    },
    {
      id: '#SUP002',
      buyer: 'Fresh Mart Limited',
      product: 'Farm Tools',
      amount: 'KES 8,000',
      status: 'Processing'
    },
    {
      id: '#SUP003',
      buyer: 'Nairobi Fresh Foods',
      product: 'Maize Seeds',
      amount: 'KES 15,000',
      status: 'Delivered'
    },
    {
      id: '#SUP004',
      buyer: 'Agro Solutions Ltd',
      product: 'Irrigation Equipment',
      amount: 'KES 22,000',
      status: 'Pending'
    }
  ];

  // EXPORT REPORT
  const exportReport = () => {
    const rows = [
      ['AGRILINK SUPPLIER REPORT'],
      ['Metric', 'Value'],
      ...stats.map(stat => [stat.title, stat.value]),
      [],
      ['ORDER ID', 'BUYER', 'PRODUCT', 'AMOUNT', 'STATUS'],
      ...recentOrders.map(order => [
        order.id,
        order.buyer,
        order.product,
        order.amount,
        order.status
      ])
    ];

    const csv = rows
      .map(row =>
        row
          .map(value => `"${String(value ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'agrilink-supplier-report.csv';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
  };

  // STATUS BADGES
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'Processing':
        return 'bg-primary-subtle text-primary-emphasis';
      case 'Delivered':
        return 'bg-success-subtle text-success-emphasis';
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
            Supplier Dashboard
          </h3>

          <p className="text-muted mb-0">
            Welcome back! Here's an overview of your supplier business.
          </p>
        </div>

        <div className="d-flex gap-2 mt-3 mt-md-0">

          <button
            type="button"
            className="btn btn-outline-success"
            onClick={exportReport}
          >
            <i className="bi bi-download me-2"></i>
            Export Report
          </button>

          <button
            type="button"
            className="btn btn-success"
            onClick={() => navigate('/supplier/products/add')}
          >
            <i className="bi bi-plus-lg me-2"></i>
            Add Product
          </button>

        </div>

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

                <small className="text-muted">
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

            <div className="col-12 col-md-4">
              <button
                type="button"
                className="btn btn-outline-success w-100 p-3"
                onClick={() => navigate('/supplier/products/add')}
              >
                <i className="bi bi-plus-circle fs-4 d-block mb-2"></i>
                Add New Product
              </button>
            </div>

            <div className="col-12 col-md-4">
              <button
                type="button"
                className="btn btn-outline-primary w-100 p-3"
                onClick={() => navigate('/supplier/orders')}
              >
                <i className="bi bi-cart-check fs-4 d-block mb-2"></i>
                Manage Orders
              </button>
            </div>

            <div className="col-12 col-md-4">
              <button
                type="button"
                className="btn btn-outline-warning w-100 p-3"
                onClick={() => navigate('/supplier/messages')}
              >
                <i className="bi bi-chat-dots fs-4 d-block mb-2"></i>
                View Messages
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* RECENT ORDERS */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h5 className="fw-bold mb-0">
              Recent Orders
            </h5>

            <button
              type="button"
              className="btn btn-sm btn-outline-success"
              onClick={() => navigate('/supplier/orders')}
            >
              View All
            </button>

          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Buyer</th>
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

                    <td>{order.buyer}</td>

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

    </div>
  );
}

export default SupplierDashboard;
