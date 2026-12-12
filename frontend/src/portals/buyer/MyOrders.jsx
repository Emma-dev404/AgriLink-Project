
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = 'http://127.0.0.1:8000/api';

function getAccessToken() {
  const keys = ['access', 'access_token', 'accessToken'];

  for (const storage of [localStorage, sessionStorage]) {
    for (const key of keys) {
      const token = storage.getItem(key);
      if (token) return token;
    }
  }

  return null;
}

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState('');

  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState('');
  const [paymentError, setPaymentError] = useState('');

  const getHeaders = () => {
    const token = getAccessToken();

    if (!token) {
      throw new Error('Your login session has expired. Please log in again.');
    }

    return {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        `${API_BASE}/orders/my-orders/`,
        {
          method: 'GET',
          headers: getHeaders()
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.error || 'Unable to load your orders.'
        );
      }

      setOrders(data.results || data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch =
        String(order.id).includes(search.toLowerCase()) ||
        order.order_number?.toLowerCase().includes(search.toLowerCase()) ||
        order.items?.some(item =>
          item.product_name?.toLowerCase().includes(search.toLowerCase())
        );

      const matchesStatus =
        statusFilter === 'All' ||
        order.status?.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const getStatusClass = status => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return 'bg-success-subtle text-success';
      case 'processing':
        return 'bg-primary-subtle text-primary';
      case 'pending':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'cancelled':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  const formatStatus = status => {
    if (!status) return 'Unknown';

    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const totalSpent = orders
    .filter(order => order.payment_status === 'paid')
    .reduce(
      (sum, order) => sum + Number(order.total_amount || 0),
      0
    );

  const deliveredOrders = orders.filter(
    order => order.status === 'delivered'
  ).length;

  const pendingOrders = orders.filter(
    order => ['pending', 'processing'].includes(order.status)
  ).length;

  const initiatePayment = async order => {
    setPaymentError('');
    setPaymentMessage('');

    if (!phoneNumber.trim()) {
      setPaymentError('Please enter your M-Pesa phone number.');
      return;
    }

    setPaymentLoading(true);

    try {
      const response = await fetch(
        `${API_BASE}/payments/mpesa/initiate/`,
        {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({
            order_id: order.id,
            phone_number: phoneNumber.trim()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
          data.detail ||
          'Unable to initiate M-Pesa payment.'
        );
      }

      setPaymentMessage(
        `${data.message || 'M-Pesa payment request sent.'} Payment ID: ${data.payment_id}. Check your phone for the STK prompt.`
      );

      setSelectedOrder(null);
      setPhoneNumber('');

      await fetchOrders();

    } catch (err) {
      setPaymentError(err.message);
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4">

      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold mb-1">My Orders</h3>
          <p className="text-muted mb-0">
            View, pay for and track your agricultural purchases.
          </p>
        </div>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-success"
            onClick={fetchOrders}
            disabled={loading}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Refresh
          </button>

          <Link to="/buyer/marketplace" className="btn btn-success">
            <i className="bi bi-cart-plus me-2"></i>
            Shop Now
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-1">Total Orders</p>
              <h3 className="fw-bold">{orders.length}</h3>
              <i className="bi bi-bag-check fs-2 text-success"></i>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-1">Paid Purchases</p>
              <h3 className="fw-bold">
                KES {totalSpent.toLocaleString()}
              </h3>
              <i className="bi bi-wallet2 fs-2 text-primary"></i>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-1">Awaiting Completion</p>
              <h3 className="fw-bold">{pendingOrders}</h3>
              <i className="bi bi-truck fs-2 text-warning"></i>
            </div>
          </div>
        </div>

      </div>

      {/* Payment feedback */}
      {paymentMessage && (
        <div className="alert alert-success">
          <i className="bi bi-check-circle me-2"></i>
          {paymentMessage}
          <p className="small mb-0 mt-2">
            Your order will only be marked as paid after Safaricom confirms
            the successful payment callback. Refresh your orders to check.
          </p>
        </div>
      )}

      {paymentError && (
        <div className="alert alert-danger">
          <i className="bi bi-exclamation-circle me-2"></i>
          {paymentError}
        </div>
      )}

      {error && (
        <div className="alert alert-danger">
          {error}
          <button
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={fetchOrders}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Order History */}
      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white border-0 p-3 p-lg-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <h5 className="fw-bold mb-0">Order History</h5>
            <span className="text-muted small">
              {deliveredOrders} delivered orders
            </span>
          </div>
        </div>

        <div className="card-body p-3 p-lg-4">

          {/* Search and Filter */}
          <div className="row g-3 mb-4">

            <div className="col-12 col-md-7">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search by order ID, number or product..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-12 col-md-5">
              <select
                className="form-select"
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option value="All">All Orders</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success"></div>
              <p className="text-muted mt-3 mb-0">
                Loading your orders...
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Products</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map(order => (
                    <React.Fragment key={order.id}>
                      <tr>
                        <td>
                          <span className="fw-semibold">
                            #{order.id}
                          </span>
                          <div className="small text-muted">
                            {order.order_number?.slice(0, 8)}
                          </div>
                        </td>

                        <td>
                          {order.items?.map(item => (
                            <div key={item.id} className="mb-1">
                              {item.product_name}
                              <div className="small text-muted">
                                {item.quantity} × KES{' '}
                                {Number(item.unit_price).toLocaleString()}
                              </div>
                            </div>
                          ))}
                        </td>

                        <td>
                          {order.created_at
                            ? new Date(order.created_at).toLocaleDateString()
                            : 'N/A'}
                        </td>

                        <td className="fw-semibold">
                          KES {Number(order.total_amount || 0).toLocaleString()}
                        </td>

                        <td>
                          <span className={
                            order.payment_status === 'paid'
                              ? 'badge bg-success-subtle text-success'
                              : 'badge bg-warning-subtle text-warning-emphasis'
                          }>
                            {formatStatus(order.payment_status)}
                          </span>
                        </td>

                        <td>
                          <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(order.status)}`}>
                            {formatStatus(order.status)}
                          </span>
                        </td>

                        <td>
                          {order.payment_status !== 'paid' &&
                           order.status !== 'cancelled' ? (
                            <button
                              className="btn btn-sm btn-success"
                              onClick={() => {
                                setSelectedOrder(
                                  selectedOrder === order.id ? null : order.id
                                );
                                setPaymentError('');
                                setPaymentMessage('');
                              }}
                            >
                              <i className="bi bi-phone me-1"></i>
                              Pay
                            </button>
                          ) : (
                            <span className="text-muted small">
                              {order.payment_status === 'paid'
                                ? 'Paid'
                                : 'Unavailable'}
                            </span>
                          )}
                        </td>
                      </tr>

                      {selectedOrder === order.id && (
                        <tr>
                          <td colSpan="7">
                            <div className="bg-light rounded p-3">
                              <h6 className="fw-bold">
                                <i className="bi bi-phone me-2 text-success"></i>
                                Pay with M-Pesa
                              </h6>

                              <p className="small text-muted">
                                Order #{order.id} · KES{' '}
                                {Number(order.total_amount).toLocaleString()}
                              </p>

                              <div className="row g-2">
                                <div className="col-12 col-md-7">
                                  <input
                                    type="tel"
                                    className="form-control"
                                    placeholder="e.g. 254712345678"
                                    value={phoneNumber}
                                    onChange={e => setPhoneNumber(e.target.value)}
                                  />
                                </div>

                                <div className="col-12 col-md-5 d-flex gap-2">
                                  <button
                                    className="btn btn-success"
                                    disabled={paymentLoading}
                                    onClick={() => initiatePayment(order)}
                                  >
                                    {paymentLoading ? (
                                      <>
                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                        Sending...
                                      </>
                                    ) : (
                                      'Send STK Push'
                                    )}
                                  </button>

                                  <button
                                    className="btn btn-outline-secondary"
                                    onClick={() => setSelectedOrder(null)}
                                    disabled={paymentLoading}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>

                              <small className="text-muted d-block mt-2">
                                Enter the phone number registered with M-Pesa.
                                Never share your M-Pesa PIN.
                              </small>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}

                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center py-5">
                        <i className="bi bi-bag-x display-5 text-muted"></i>
                        <h6 className="fw-bold mt-3">No orders found</h6>
                        <p className="text-muted mb-0">
                          Try changing your search or status filter.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>

      <div className="alert alert-info border-0 mt-4">
        <i className="bi bi-info-circle me-2"></i>
        Your order information is retrieved directly from the AgriLink server.
        Payments are confirmed through Safaricom M-Pesa callbacks.
      </div>

    </div>
  );
}

export default MyOrders;
