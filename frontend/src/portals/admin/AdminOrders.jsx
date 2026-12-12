
import React, { useState } from 'react';

function AdminOrders() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const [orders, setOrders] = useState([
    {
      id: '#AGR001',
      customer: 'John Kamau',
      email: 'john@gmail.com',
      product: 'Fresh Red Tomatoes',
      quantity: '100 Kg',
      amount: 'KES 8,000',
      date: '10 Dec 2026',
      status: 'Completed'
    },
    {
      id: '#AGR002',
      customer: 'Mary Wanjiku',
      email: 'mary@gmail.com',
      product: 'Organic Fertilizer',
      quantity: '15 Bags',
      amount: 'KES 12,750',
      date: '10 Dec 2026',
      status: 'Processing'
    },
    {
      id: '#AGR003',
      customer: 'Peter Otieno',
      email: 'peter@gmail.com',
      product: 'Yellow Maize',
      quantity: '200 Kg',
      amount: 'KES 15,000',
      date: '09 Dec 2026',
      status: 'Pending'
    },
    {
      id: '#AGR004',
      customer: 'Grace Njeri',
      email: 'grace@gmail.com',
      product: 'Farm Tools',
      quantity: '5 Sets',
      amount: 'KES 6,000',
      date: '09 Dec 2026',
      status: 'Completed'
    },
    {
      id: '#AGR005',
      customer: 'David Mwangi',
      email: 'david@gmail.com',
      product: 'Irish Potatoes',
      quantity: '80 Kg',
      amount: 'KES 5,600',
      date: '08 Dec 2026',
      status: 'Cancelled'
    },
    {
      id: '#AGR006',
      customer: 'Sarah Achieng',
      email: 'sarah@gmail.com',
      product: 'Fresh Carrots',
      quantity: '50 Kg',
      amount: 'KES 3,000',
      date: '08 Dec 2026',
      status: 'Pending'
    }
  ]);

  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = (id, status) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );

    setSelectedOrder((previousOrder) =>
      previousOrder && previousOrder.id === id
        ? { ...previousOrder, status }
        : previousOrder
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-success-subtle text-success-emphasis';
      case 'Processing':
        return 'bg-primary-subtle text-primary-emphasis';
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'Cancelled':
        return 'bg-danger-subtle text-danger-emphasis';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  const completed = orders.filter(
    (order) => order.status === 'Completed'
  ).length;

  const pending = orders.filter(
    (order) => order.status === 'Pending'
  ).length;

  const processing = orders.filter(
    (order) => order.status === 'Processing'
  ).length;

  const cancelled = orders.filter(
    (order) => order.status === 'Cancelled'
  ).length;

  return (
    <div>

      {/* PAGE HEADING */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

        <div>
          <h3 className="fw-bold mb-1">
            Order Management
          </h3>

          <p className="text-muted mb-0">
            Monitor and manage all AgriLink marketplace orders.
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

      {/* ORDER STATISTICS */}
      <div className="row g-3 mb-4">

        <div className="col-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <small className="text-muted">Total Orders</small>
              <h3 className="fw-bold mb-0">{orders.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <small className="text-muted">Pending</small>
              <h3 className="fw-bold text-warning mb-0">{pending}</h3>
            </div>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <small className="text-muted">Processing</small>
              <h3 className="fw-bold text-primary mb-0">{processing}</h3>
            </div>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-3">
              <small className="text-muted">Completed</small>
              <h3 className="fw-bold text-success mb-0">{completed}</h3>
            </div>
          </div>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body p-3">

          <div className="row g-3">

            <div className="col-12 col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by order ID or customer..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-12 col-md-4">
              <select
                className="form-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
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

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h5 className="fw-bold mb-0">
              All Orders
            </h5>

            <span className="text-muted small">
              {filteredOrders.length} orders found
            </span>

          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredOrders.map((order) => (
                  <tr key={order.id}>

                    <td className="fw-semibold">
                      {order.id}
                    </td>

                    <td>
                      <div className="fw-semibold">
                        {order.customer}
                      </div>
                      <small className="text-muted">
                        {order.email}
                      </small>
                    </td>

                    <td>{order.product}</td>

                    <td className="fw-semibold">
                      {order.amount}
                    </td>

                    <td>{order.date}</td>

                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        title="View Order"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <i className="bi bi-eye"></i>
                      </button>
                    </td>

                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">
                      No orders found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* ORDER DETAILS MODAL */}
      {selectedOrder && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">

              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  Order Details
                </h5>

                <button
                  className="btn-close"
                  onClick={() => setSelectedOrder(null)}
                ></button>
              </div>

              <div className="modal-body">

                <div className="mb-3">
                  <small className="text-muted">Order ID</small>
                  <div className="fw-semibold">{selectedOrder.id}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Customer</small>
                  <div className="fw-semibold">{selectedOrder.customer}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Email</small>
                  <div className="fw-semibold">{selectedOrder.email}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Product</small>
                  <div className="fw-semibold">{selectedOrder.product}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Quantity</small>
                  <div className="fw-semibold">{selectedOrder.quantity}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Total Amount</small>
                  <div className="fw-semibold">{selectedOrder.amount}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Order Date</small>
                  <div className="fw-semibold">{selectedOrder.date}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Current Status</small>
                  <div>
                    <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(selectedOrder.status)}`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="form-label fw-semibold">
                    Update Order Status
                  </label>

                  <select
                    className="form-select"
                    value={selectedOrder.status}
                    onChange={(e) =>
                      updateStatus(selectedOrder.id, e.target.value)
                    }
                    disabled={selectedOrder.status === 'Cancelled'}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

              </div>

              <div className="modal-footer">

                {selectedOrder.status !== 'Cancelled' &&
                  selectedOrder.status !== 'Completed' && (
                    <button
                      className="btn btn-outline-danger me-auto"
                      onClick={() =>
                        updateStatus(selectedOrder.id, 'Cancelled')
                      }
                    >
                      <i className="bi bi-x-circle me-2"></i>
                      Cancel Order
                    </button>
                  )}

                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedOrder(null)}
                >
                  Close
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminOrders;
