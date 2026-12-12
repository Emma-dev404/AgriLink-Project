
import React, { useState } from 'react';

function AdminPayments() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const [payments, setPayments] = useState([
    {
      id: 'PAY001',
      orderId: '#AGR001',
      customer: 'John Kamau',
      method: 'M-Pesa',
      amount: 8000,
      date: '10 Dec 2026',
      status: 'Successful'
    },
    {
      id: 'PAY002',
      orderId: '#AGR002',
      customer: 'Mary Wanjiku',
      method: 'Card',
      amount: 12750,
      date: '10 Dec 2026',
      status: 'Pending'
    },
    {
      id: 'PAY003',
      orderId: '#AGR003',
      customer: 'Peter Otieno',
      method: 'M-Pesa',
      amount: 15000,
      date: '09 Dec 2026',
      status: 'Successful'
    },
    {
      id: 'PAY004',
      orderId: '#AGR004',
      customer: 'Grace Njeri',
      method: 'Bank Transfer',
      amount: 6000,
      date: '09 Dec 2026',
      status: 'Failed'
    },
    {
      id: 'PAY005',
      orderId: '#AGR005',
      customer: 'David Mwangi',
      method: 'M-Pesa',
      amount: 5600,
      date: '08 Dec 2026',
      status: 'Refunded'
    },
    {
      id: 'PAY006',
      orderId: '#AGR006',
      customer: 'Sarah Achieng',
      method: 'Card',
      amount: 3000,
      date: '08 Dec 2026',
      status: 'Successful'
    }
  ]);

  const [selectedPayment, setSelectedPayment] = useState(null);

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.id.toLowerCase().includes(search.toLowerCase()) ||
      payment.orderId.toLowerCase().includes(search.toLowerCase()) ||
      payment.customer.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || payment.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = (id, status) => {
    setPayments((previousPayments) =>
      previousPayments.map((payment) =>
        payment.id === id
          ? { ...payment, status }
          : payment
      )
    );

    setSelectedPayment((previousPayment) =>
      previousPayment && previousPayment.id === id
        ? { ...previousPayment, status }
        : previousPayment
    );
  };

  const formatCurrency = (amount) =>
    `KES ${amount.toLocaleString('en-KE')}`;

  const successful = payments.filter(
    (payment) => payment.status === 'Successful'
  );

  const totalRevenue = successful.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const pending = payments.filter(
    (payment) => payment.status === 'Pending'
  ).length;

  const refunded = payments.filter(
    (payment) => payment.status === 'Refunded'
  );

  const totalRefunded = refunded.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const getStatusClass = (status) => {
    switch (status) {
      case 'Successful':
        return 'bg-success-subtle text-success-emphasis';
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'Failed':
        return 'bg-danger-subtle text-danger-emphasis';
      case 'Refunded':
        return 'bg-info-subtle text-info-emphasis';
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
            Payment Management
          </h3>

          <p className="text-muted mb-0">
            Monitor transactions and manage payment records across AgriLink.
          </p>
        </div>

        <button
          className="btn btn-outline-success mt-3 mt-md-0"
          onClick={() => window.print()}
        >
          <i className="bi bi-printer me-2"></i>
          Print Report
        </button>

      </div>

      {/* PAYMENT STATISTICS */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <small className="text-muted">Successful Payments</small>
              <h3 className="fw-bold text-success mt-2 mb-0">
                {successful.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <small className="text-muted">Total Revenue</small>
              <h3 className="fw-bold mt-2 mb-0">
                {formatCurrency(totalRevenue)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <small className="text-muted">Pending Payments</small>
              <h3 className="fw-bold text-warning mt-2 mb-0">
                {pending}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <small className="text-muted">Total Refunded</small>
              <h3 className="fw-bold text-info mt-2 mb-0">
                {formatCurrency(totalRefunded)}
              </h3>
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
                  placeholder="Search transaction, order or customer..."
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
                <option value="All">All Payment Statuses</option>
                <option value="Successful">Successful</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>

          </div>

        </div>

      </div>

      {/* PAYMENTS TABLE */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h5 className="fw-bold mb-0">
              Transaction History
            </h5>

            <span className="text-muted small">
              {filteredPayments.length} transactions found
            </span>

          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>Transaction ID</th>
                  <th>Customer</th>
                  <th>Order ID</th>
                  <th>Payment Method</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredPayments.map((payment) => (
                  <tr key={payment.id}>

                    <td className="fw-semibold">
                      {payment.id}
                    </td>

                    <td>{payment.customer}</td>

                    <td>{payment.orderId}</td>

                    <td>
                      {payment.method === 'M-Pesa' && (
                        <i className="bi bi-phone me-2 text-success"></i>
                      )}

                      {payment.method === 'Card' && (
                        <i className="bi bi-credit-card me-2 text-primary"></i>
                      )}

                      {payment.method === 'Bank Transfer' && (
                        <i className="bi bi-bank me-2 text-secondary"></i>
                      )}

                      {payment.method}
                    </td>

                    <td className="fw-semibold">
                      {formatCurrency(payment.amount)}
                    </td>

                    <td>{payment.date}</td>

                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(payment.status)}`}>
                        {payment.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => setSelectedPayment(payment)}
                        title="View Payment"
                      >
                        <i className="bi bi-eye"></i>
                      </button>
                    </td>

                  </tr>
                ))}

                {filteredPayments.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center text-muted py-4">
                      No transactions found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* PAYMENT DETAILS MODAL */}
      {selectedPayment && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >

          <div className="modal-dialog modal-dialog-centered">

            <div className="modal-content border-0 shadow">

              <div className="modal-header">

                <h5 className="modal-title fw-bold">
                  Payment Details
                </h5>

                <button
                  className="btn-close"
                  onClick={() => setSelectedPayment(null)}
                ></button>

              </div>

              <div className="modal-body">

                <div className="mb-3">
                  <small className="text-muted">Transaction ID</small>
                  <div className="fw-semibold">{selectedPayment.id}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Customer</small>
                  <div className="fw-semibold">{selectedPayment.customer}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Order Reference</small>
                  <div className="fw-semibold">{selectedPayment.orderId}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Payment Method</small>
                  <div className="fw-semibold">{selectedPayment.method}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Amount Paid</small>
                  <div className="fw-bold fs-5">
                    {formatCurrency(selectedPayment.amount)}
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Transaction Date</small>
                  <div className="fw-semibold">{selectedPayment.date}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Payment Status</small>
                  <div>
                    <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(selectedPayment.status)}`}>
                      {selectedPayment.status}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="form-label fw-semibold">
                    Update Payment Status
                  </label>

                  <select
                    className="form-select"
                    value={selectedPayment.status}
                    onChange={(e) =>
                      updateStatus(selectedPayment.id, e.target.value)
                    }
                  >
                    <option value="Successful">Successful</option>
                    <option value="Pending">Pending</option>
                    <option value="Failed">Failed</option>
                    <option value="Refunded">Refunded</option>
                  </select>

                  <small className="text-muted">
                    This demo changes the displayed record only. Actual refunds and payment confirmations must be handled through the payment provider.
                  </small>
                </div>

              </div>

              <div className="modal-footer">

                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedPayment(null)}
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

export default AdminPayments;
