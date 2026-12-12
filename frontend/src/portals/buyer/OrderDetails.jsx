
import React from 'react';
import { Link, useParams } from 'react-router-dom';

function OrderDetails() {
  const { id } = useParams();

  const demoOrders = [
    {
      id: 'AG001',
      date: '2026-12-10',
      customer: 'John Kamau',
      email: 'john@example.com',
      phone: '+254 712 345 678',
      county: 'Nairobi',
      town: 'Westlands',
      address: 'Westlands, Nairobi',
      deliveryMethod: 'Delivery',
      paymentMethod: 'M-Pesa',
      paymentStatus: 'Paid',
      notes: 'Please deliver in the morning.',
      products: [
        { name: 'Fresh Red Tomatoes', quantity: 20, unit: 'kg', price: 80 },
      ],
      subtotal: 1600,
      deliveryFee: 300,
      total: 1900,
      status: 'Delivered',
    },
    {
      id: 'AG002',
      date: '2026-12-09',
      customer: 'John Kamau',
      email: 'john@example.com',
      phone: '+254 712 345 678',
      county: 'Nakuru',
      town: 'Nakuru Town',
      address: '',
      deliveryMethod: 'Pickup',
      paymentMethod: 'Cash',
      paymentStatus: 'Paid',
      notes: '',
      products: [
        { name: 'Fresh Carrots', quantity: 15, unit: 'kg', price: 60 },
      ],
      subtotal: 900,
      deliveryFee: 0,
      total: 900,
      status: 'Processing',
    },
  ];

  const savedOrders = JSON.parse(localStorage.getItem('buyerOrders') || '[]');
  const allOrders = [...savedOrders, ...demoOrders];

  const order = allOrders.find(item => String(item.id) === String(id));

  const steps = ['Pending', 'Processing', 'Shipped', 'Delivered'];

  const statusIndex = steps.indexOf(order?.status);

  const getStatusClass = status => {
    switch (status) {
      case 'Delivered':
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

  if (!order) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-receipt display-1 text-muted"></i>
        <h3 className="fw-bold mt-3">Order Not Found</h3>
        <p className="text-muted">
          We could not find the order you are looking for.
        </p>
        <Link to="/buyer/orders" className="btn btn-success">
          Back to My Orders
        </Link>
      </div>
    );
  }

  const subtotal = Number(
    order.subtotal ??
    order.products?.reduce(
      (sum, product) => sum + Number(product.price || 0) * Number(product.quantity || 0),
      0
    ) ?? 0
  );

  const deliveryFee = Number(order.deliveryFee || 0);
  const total = Number(order.total ?? subtotal + deliveryFee);

  return (
    <div className="container-fluid py-4 px-3 px-lg-4">

      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <Link to="/buyer/orders" className="text-success text-decoration-none">
            <i className="bi bi-arrow-left me-2"></i>
            Back to My Orders
          </Link>

          <h3 className="fw-bold mt-2 mb-1">Order Details</h3>
          <p className="text-muted mb-0">
            Order #{order.id}
          </p>
        </div>

        <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(order.status)}`}>
          {order.status}
        </span>
      </div>

      {/* Tracking */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-4">
            <i className="bi bi-truck text-success me-2"></i>
            Order Tracking
          </h5>

          {order.status === 'Cancelled' ? (
            <div className="alert alert-danger mb-0">
              <i className="bi bi-x-circle me-2"></i>
              This order has been cancelled.
            </div>
          ) : (
            <div className="row text-center g-3">
              {steps.map((step, index) => {
                const completed = statusIndex >= index;

                return (
                  <div className="col-6 col-md-3" key={step}>
                    <div
                      className={`rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center ${
                        completed
                          ? 'bg-success text-white'
                          : 'bg-light text-muted'
                      }`}
                      style={{ width: '45px', height: '45px' }}
                    >
                      <i className={`bi ${
                        completed ? 'bi-check-lg' : 'bi-circle'
                      } fs-5`}></i>
                    </div>

                    <div className={`small fw-semibold ${
                      completed ? 'text-success' : 'text-muted'
                    }`}>
                      {step}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="row g-4">

        {/* Left Column */}
        <div className="col-12 col-lg-8">

          {/* Products */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white p-3">
              <h5 className="fw-bold mb-0">Products Ordered</h5>
            </div>

            <div className="card-body p-3">
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>

                  <tbody>
                    {order.products?.map((product, index) => (
                      <tr key={index}>
                        <td className="fw-semibold">{product.name}</td>
                        <td>{product.quantity} {product.unit}</td>
                        <td>
                          KES {Number(product.price || 0).toLocaleString()}
                        </td>
                        <td className="fw-semibold">
                          KES {
                            (
                              Number(product.price || 0) *
                              Number(product.quantity || 0)
                            ).toLocaleString()
                          }
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white p-3">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-geo-alt text-success me-2"></i>
                Delivery Information
              </h5>
            </div>

            <div className="card-body p-3">
              <div className="row g-3">
                <div className="col-md-6">
                  <small className="text-muted">Delivery Method</small>
                  <p className="fw-semibold">
                    {order.deliveryMethod || 'Delivery'}
                  </p>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">County</small>
                  <p className="fw-semibold">{order.county || 'Not provided'}</p>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Town</small>
                  <p className="fw-semibold">{order.town || 'Not provided'}</p>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Delivery Address</small>
                  <p className="fw-semibold">
                    {order.deliveryMethod === 'Pickup'
                      ? 'Customer pickup'
                      : order.address || 'Not provided'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Notes */}
          {order.notes && (
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-3">
                <h5 className="fw-bold">Order Notes</h5>
                <p className="text-muted mb-0">{order.notes}</p>
              </div>
            </div>
          )}

        </div>

        {/* Right Column */}
        <div className="col-12 col-lg-4">

          {/* Order Summary */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white p-3">
              <h5 className="fw-bold mb-0">Order Summary</h5>
            </div>

            <div className="card-body p-3">
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Order ID</span>
                <strong>{order.id}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Order Date</span>
                <strong>
                  {order.date
                    ? new Date(order.date).toLocaleDateString()
                    : 'N/A'}
                </strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>KES {subtotal.toLocaleString()}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Delivery Fee</span>
                <span>KES {deliveryFee.toLocaleString()}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between">
                <strong>Total Amount</strong>
                <h5 className="fw-bold text-success">
                  KES {total.toLocaleString()}
                </h5>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white p-3">
              <h5 className="fw-bold mb-0">Payment Information</h5>
            </div>

            <div className="card-body p-3">
              <p className="mb-2">
                <span className="text-muted">Payment Method:</span>
                <br />
                <strong>{order.paymentMethod || 'Not specified'}</strong>
              </p>

              <p className="mb-0">
                <span className="text-muted">Payment Status:</span>
                <br />
                <strong className="text-success">
                  {order.paymentStatus || 'Pending'}
                </strong>
              </p>
            </div>
          </div>

          <button
            className="btn btn-outline-success w-100"
            onClick={() => window.print()}
          >
            <i className="bi bi-printer me-2"></i>
            Print Order
          </button>

        </div>
      </div>

      <div className="alert alert-info border-0 mt-4">
        <i className="bi bi-info-circle me-2"></i>
        Order tracking and payment information are currently demonstration
        data. Live updates and payment verification will be connected to Django later.
      </div>

    </div>
  );
}

export default OrderDetails;
