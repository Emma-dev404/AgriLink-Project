
import React, { useState } from 'react';

function SupplierOrders() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [orders, setOrders] = useState([
    {
      id: 'SUP001',
      buyer: 'Green Valley Farm',
      product: 'Organic Fertilizer',
      quantity: 20,
      unit: 'Bags',
      amount: 17000,
      date: '2026-12-10',
      payment: 'Paid',
      status: 'Pending'
    },
    {
      id: 'SUP002',
      buyer: 'Fresh Mart Limited',
      product: 'Farm Tools',
      quantity: 5,
      unit: 'Sets',
      amount: 7500,
      date: '2026-12-09',
      payment: 'Paid',
      status: 'Processing'
    },
    {
      id: 'SUP003',
      buyer: 'Nairobi Fresh Foods',
      product: 'Hybrid Maize Seeds',
      quantity: 15,
      unit: 'Packets',
      amount: 18000,
      date: '2026-12-08',
      payment: 'Paid',
      status: 'Delivered'
    },
    {
      id: 'SUP004',
      buyer: 'Agro Solutions Ltd',
      product: 'Drip Irrigation Kit',
      quantity: 4,
      unit: 'Sets',
      amount: 18000,
      date: '2026-12-07',
      payment: 'Pending',
      status: 'Pending'
    },
    {
      id: 'SUP005',
      buyer: 'Farmers Cooperative',
      product: 'Organic Pesticide',
      quantity: 10,
      unit: 'Litres',
      amount: 9500,
      date: '2026-12-06',
      payment: 'Paid',
      status: 'Processing'
    },
    {
      id: 'SUP006',
      buyer: 'County Agricultural Group',
      product: 'Tomato Seeds',
      quantity: 30,
      unit: 'Packets',
      amount: 15000,
      date: '2026-12-05',
      payment: 'Paid',
      status: 'Cancelled'
    }
  ]);

  const [selectedOrder, setSelectedOrder] = useState(null);

  const updateStatus = (id, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );

    setSelectedOrder((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.buyer.toLowerCase().includes(search.toLowerCase()) ||
      order.product.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' ||
      order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'Processing':
        return 'bg-primary-subtle text-primary-emphasis';
      case 'Delivered':
        return 'bg-success-subtle text-success';
      case 'Cancelled':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  const closeModal = () => setSelectedOrder(null);

  return (
    <div>

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

        <div>
          <h3 className="fw-bold mb-1">Supplier Orders</h3>
          <p className="text-muted mb-0">
            Manage and track orders received from buyers.
          </p>
        </div>

        <button className="btn btn-outline-success mt-3 mt-md-0">
          <i className="bi bi-download me-2"></i>
          Export Orders
        </button>

      </div>

      {/* SUMMARY CARDS */}
      <div className="row g-3 mb-4">

        {[
          {
            title: 'Total Orders',
            value: orders.length,
            icon: 'bi-cart-check',
            color: 'primary'
          },
          {
            title: 'Pending Orders',
            value: orders.filter(o => o.status === 'Pending').length,
            icon: 'bi-clock-history',
            color: 'warning'
          },
          {
            title: 'Processing',
            value: orders.filter(o => o.status === 'Processing').length,
            icon: 'bi-arrow-repeat',
            color: 'info'
          },
          {
            title: 'Delivered',
            value: orders.filter(o => o.status === 'Delivered').length,
            icon: 'bi-check-circle',
            color: 'success'
          }
        ].map((stat, index) => (
          <div className="col-12 col-sm-6 col-xl-3" key={index}>

            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center">

                  <div>
                    <p className="text-muted mb-2">{stat.title}</p>
                    <h3 className="fw-bold mb-0">{stat.value}</h3>
                  </div>

                  <div className={`rounded-3 p-3 bg-${stat.color}-subtle text-${stat.color}`}>
                    <i className={`bi ${stat.icon} fs-4`}></i>
                  </div>

                </div>

              </div>
            </div>

          </div>
        ))}

      </div>

      {/* SEARCH AND FILTER */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body">

          <div className="row g-3">

            <div className="col-md-7">

              <label className="form-label fw-semibold">
                Search Orders
              </label>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search order ID, buyer or product..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

            </div>

            <div className="col-md-5">

              <label className="form-label fw-semibold">
                Order Status
              </label>

              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Orders</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

            </div>

          </div>

        </div>

      </div>

      {/* ORDERS TABLE */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">All Orders</h5>

            <span className="text-muted small">
              {filteredOrders.length} orders found
            </span>
          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Buyer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredOrders.length > 0 ? (

                  filteredOrders.map((order) => (

                    <tr key={order.id}>

                      <td className="fw-semibold">
                        #{order.id}
                      </td>

                      <td>{order.buyer}</td>

                      <td>{order.product}</td>

                      <td>
                        {order.quantity} {order.unit}
                      </td>

                      <td className="fw-semibold">
                        KES {order.amount.toLocaleString()}
                      </td>

                      <td>
                        <span className={`badge ${order.payment === 'Paid' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning-emphasis'}`}>
                          {order.payment}
                        </span>
                      </td>

                      <td>
                        <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => setSelectedOrder(order)}
                        >
                          View
                        </button>
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="8" className="text-center py-5 text-muted">
                      <i className="bi bi-inbox fs-1 d-block mb-2"></i>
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
          role="dialog"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={closeModal}
        >

          <div
            className="modal-dialog modal-dialog-centered"
            role="document"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-content border-0 shadow">

              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  Order Details - #{selectedOrder.id}
                </h5>

                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>

              <div className="modal-body">

                <div className="mb-3">
                  <small className="text-muted">Buyer</small>
                  <h6 className="fw-bold">{selectedOrder.buyer}</h6>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Product</small>
                  <h6 className="fw-bold">{selectedOrder.product}</h6>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Quantity</small>
                  <h6>{selectedOrder.quantity} {selectedOrder.unit}</h6>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Order Amount</small>
                  <h5 className="text-success fw-bold">
                    KES {selectedOrder.amount.toLocaleString()}
                  </h5>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Order Date</small>
                  <h6>{selectedOrder.date}</h6>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Payment Status</small>
                  <h6>{selectedOrder.payment}</h6>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Update Order Status
                  </label>

                  <select
                    className="form-select"
                    value={selectedOrder.status}
                    onChange={(e) =>
                      updateStatus(selectedOrder.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                </div>

              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-success"
                  onClick={closeModal}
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

export default SupplierOrders;
