
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function OrdersReceived() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [orders, setOrders] = useState([
    {
      id: 'AG001',
      buyer: 'Green Basket Stores',
      email: 'greenbasket@example.com',
      product: 'Fresh Red Tomatoes',
      quantity: '50 kg',
      amount: 4000,
      date: '2026-12-10',
      status: 'Pending',
    },
    {
      id: 'AG002',
      buyer: 'Sunrise Hotel',
      email: 'sunrise@example.com',
      product: 'Fresh Carrots',
      quantity: '30 kg',
      amount: 1800,
      date: '2026-12-09',
      status: 'Processing',
    },
    {
      id: 'AG003',
      buyer: 'City Fresh Market',
      email: 'cityfresh@example.com',
      product: 'Irish Potatoes',
      quantity: '100 kg',
      amount: 7000,
      date: '2026-12-08',
      status: 'Completed',
    },
    {
      id: 'AG004',
      buyer: 'Valley Supermarket',
      email: 'valley@example.com',
      product: 'Green Cabbages',
      quantity: '40 pieces',
      amount: 1800,
      date: '2026-12-07',
      status: 'Pending',
    },
    {
      id: 'AG005',
      buyer: 'Fresh Choice Ltd',
      email: 'freshchoice@example.com',
      product: 'Fresh Bananas',
      quantity: '20 bunches',
      amount: 2000,
      date: '2026-12-06',
      status: 'Cancelled',
    },
  ]);

  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-success-subtle text-success';
      case 'Processing':
        return 'bg-primary-subtle text-primary';
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'Cancelled':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.buyer.toLowerCase().includes(search.toLowerCase()) ||
      order.product.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === 'Pending'
  ).length;

  const processingOrders = orders.filter(
    (order) => order.status === 'Processing'
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === 'Completed'
  ).length;

  return (
    <div>

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Orders Received</h3>
          <p className="text-muted mb-0">
            Manage and track orders from your buyers.
          </p>
        </div>

        <button
          className="btn btn-outline-success mt-3 mt-md-0"
          onClick={() => window.print()}
        >
          <i className="bi bi-printer me-2"></i>
          Print Orders
        </button>
      </div>

      {/* STATISTICS */}
      <div className="row g-3 mb-4">

        {[
          {
            title: 'Total Orders',
            value: totalOrders,
            icon: 'bi-box-seam',
            color: 'success',
          },
          {
            title: 'Pending Orders',
            value: pendingOrders,
            icon: 'bi-clock-history',
            color: 'warning',
          },
          {
            title: 'Processing',
            value: processingOrders,
            icon: 'bi-arrow-repeat',
            color: 'primary',
          },
          {
            title: 'Completed',
            value: completedOrders,
            icon: 'bi-check-circle',
            color: 'success',
          },
        ].map((item) => (
          <div className="col-xl-3 col-sm-6" key={item.title}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="text-muted mb-1">{item.title}</p>
                    <h3 className="fw-bold mb-0">{item.value}</h3>
                  </div>
                  <div className={`bg-${item.color}-subtle text-${item.color} rounded p-3`}>
                    <i className={`bi ${item.icon} fs-4`}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* FILTERS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-md-7">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search order, buyer or product..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-5">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Order Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* ORDERS TABLE */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-3 p-md-4">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">All Orders</h5>
            <span className="text-muted small">
              {filteredOrders.length} orders found
            </span>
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
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>

                    <td className="fw-semibold">{order.id}</td>

                    <td>
                      <div className="fw-semibold">{order.buyer}</div>
                      <small className="text-muted">{order.email}</small>
                    </td>

                    <td>{order.product}</td>

                    <td>{order.quantity}</td>

                    <td className="fw-semibold">
                      KES {order.amount.toLocaleString('en-KE')}
                    </td>

                    <td>{order.date}</td>

                    <td>
                      <span className={`badge ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex gap-2">

                        <Link
                          to={`/farmer/orders/${order.id}`}
                          className="btn btn-sm btn-outline-success"
                          title="View details"
                        >
                          <i className="bi bi-eye"></i>
                        </Link>

                        {order.status === 'Pending' && (
                          <button
                            className="btn btn-sm btn-outline-primary"
                            title="Accept order"
                            onClick={() => updateStatus(order.id, 'Processing')}
                          >
                            <i className="bi bi-check-lg"></i>
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center py-5">
                      <i className="bi bi-inbox display-5 text-muted"></i>
                      <p className="text-muted mt-2 mb-0">
                        No orders found.
                      </p>
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

        </div>
      </div>

    </div>
  );
}

export default OrdersReceived;
