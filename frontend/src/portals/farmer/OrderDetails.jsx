
import React from 'react';
import { Link, useParams } from 'react-router-dom';

function OrderDetails() {
  const { id } = useParams();

  // Sample order data. This will later come from the Django API.
  const orders = [
    {
      id: 'AG001',
      buyer: 'Green Basket Supermarket',
      email: 'orders@greenbasket.com',
      phone: '+254 712 345 678',
      location: 'Westlands, Nairobi',
      product: 'Fresh Red Tomatoes',
      category: 'Vegetables',
      quantity: 100,
      unit: 'kg',
      price: 80,
      amount: 8000,
      date: '10 Dec 2026',
      deliveryDate: '13 Dec 2026',
      deliveryMethod: 'Farmer delivery',
      deliveryAddress: 'Westlands, Nairobi',
      paymentMethod: 'M-Pesa',
      paymentStatus: 'Paid',
      status: 'Pending',
      notes: 'Please deliver fresh, carefully packed tomatoes.'
    },
    {
      id: 'AG002',
      buyer: 'Fresh Mart Retailers',
      email: 'purchases@freshmart.co.ke',
      phone: '+254 723 456 789',
      location: 'Nakuru Town',
      product: 'Fresh Carrots',
      category: 'Vegetables',
      quantity: 50,
      unit: 'kg',
      price: 60,
      amount: 3000,
      date: '09 Dec 2026',
      deliveryDate: '12 Dec 2026',
      deliveryMethod: 'Buyer pickup',
      deliveryAddress: 'Farmer collection point',
      paymentMethod: 'Bank Transfer',
      paymentStatus: 'Pending',
      status: 'Processing',
      notes: 'Buyer will arrange collection.'
    },
    {
      id: 'AG003',
      buyer: 'Sunrise Hotels',
      email: 'supply@sunrisehotels.co.ke',
      phone: '+254 734 567 890',
      location: 'Nyeri',
      product: 'Fresh Cabbages',
      category: 'Vegetables',
      quantity: 80,
      unit: 'pieces',
      price: 45,
      amount: 3600,
      date: '08 Dec 2026',
      deliveryDate: '11 Dec 2026',
      deliveryMethod: 'Farmer delivery',
      deliveryAddress: 'Sunrise Hotels, Nyeri',
      paymentMethod: 'M-Pesa',
      paymentStatus: 'Paid',
      status: 'Completed',
      notes: 'Deliver to the hotel receiving department.'
    },
    {
      id: 'AG004',
      buyer: 'County Fresh Produce',
      email: 'buying@countyfresh.co.ke',
      phone: '+254 745 678 901',
      location: 'Kisii',
      product: 'Fresh Bananas',
      category: 'Fruits',
      quantity: 30,
      unit: 'bunches',
      price: 100,
      amount: 3000,
      date: '07 Dec 2026',
      deliveryDate: '10 Dec 2026',
      deliveryMethod: 'Buyer pickup',
      deliveryAddress: 'Farmer collection point',
      paymentMethod: 'Cash',
      paymentStatus: 'Pending',
      status: 'Completed',
      notes: 'Buyer will collect directly from the farm.'
    },
    {
      id: 'AG005',
      buyer: 'Uasin Gishu Grain Traders',
      email: 'orders@uggrain.co.ke',
      phone: '+254 756 789 012',
      location: 'Eldoret',
      product: 'Dry Maize',
      category: 'Cereals',
      quantity: 200,
      unit: 'kg',
      price: 75,
      amount: 15000,
      date: '06 Dec 2026',
      deliveryDate: '14 Dec 2026',
      deliveryMethod: 'Farmer delivery',
      deliveryAddress: 'Eldoret Industrial Area',
      paymentMethod: 'Bank Transfer',
      paymentStatus: 'Paid',
      status: 'Pending',
      notes: 'Maize should be properly dried and clean.'
    }
  ];

  const order = orders.find(item => item.id === id);

  if (!order) {
    return (
      <div className="container-fluid p-4">
        <div className="card border-0 shadow-sm text-center p-5">
          <i className="bi bi-receipt display-3 text-muted"></i>
          <h4 className="fw-bold mt-3">Order Not Found</h4>
          <p className="text-muted">
            We could not find the order you are looking for.
          </p>
          <Link to="/farmer/orders" className="btn btn-success mx-auto">
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const statusColor = {
    Pending: 'warning',
    Processing: 'info',
    Completed: 'success',
    Cancelled: 'danger'
  };

  const progress = {
    Pending: 25,
    Processing: 65,
    Completed: 100,
    Cancelled: 0
  };

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* PAGE HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <Link
            to="/farmer/orders"
            className="text-decoration-none text-success small fw-semibold"
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back to Orders
          </Link>

          <h3 className="fw-bold mt-2 mb-1">Order Details</h3>
          <p className="text-muted mb-0">
            Review the information for order #{order.id}.
          </p>
        </div>

        <button
          className="btn btn-outline-success"
          onClick={() => window.print()}
        >
          <i className="bi bi-printer me-2"></i>
          Print Order
        </button>
      </div>

      {/* ORDER SUMMARY */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <div className="row align-items-center g-3">
            <div className="col-md-4">
              <small className="text-muted">Order Number</small>
              <h5 className="fw-bold mb-0">{order.id}</h5>
            </div>

            <div className="col-md-4">
              <small className="text-muted">Order Date</small>
              <h6 className="fw-semibold mb-0">{order.date}</h6>
            </div>

            <div className="col-md-4">
              <small className="text-muted d-block mb-1">Order Status</small>
              <span className={`badge bg-${statusColor[order.status]}-subtle text-${statusColor[order.status]} px-3 py-2`}>
                {order.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">

        {/* LEFT COLUMN */}
        <div className="col-lg-8">

          {/* PRODUCT INFORMATION */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-basket text-success me-2"></i>
                Ordered Produce
              </h5>
            </div>

            <div className="card-body p-4">
              <div className="d-flex flex-wrap justify-content-between gap-3">
                <div>
                  <h5 className="fw-bold">{order.product}</h5>
                  <span className="badge bg-light text-dark">
                    {order.category}
                  </span>
                  <p className="text-muted mt-2 mb-0">
                    Quantity: {order.quantity} {order.unit}
                  </p>
                </div>

                <div className="text-md-end">
                  <small className="text-muted">Unit Price</small>
                  <h6 className="fw-bold">
                    KES {order.price.toLocaleString()} / {order.unit}
                  </h6>
                </div>
              </div>

              <hr />

              <div className="d-flex justify-content-between">
                <span className="text-muted">Subtotal</span>
                <strong>KES {order.amount.toLocaleString()}</strong>
              </div>

              <div className="d-flex justify-content-between mt-3">
                <span className="fw-bold">Total Amount</span>
                <h5 className="fw-bold text-success">
                  KES {order.amount.toLocaleString()}
                </h5>
              </div>
            </div>
          </div>

          {/* BUYER INFORMATION */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-person text-success me-2"></i>
                Buyer Information
              </h5>
            </div>

            <div className="card-body p-4">
              <div className="row g-4">
                <div className="col-md-6">
                  <small className="text-muted">Buyer / Business Name</small>
                  <p className="fw-semibold mb-0">{order.buyer}</p>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Email Address</small>
                  <p className="fw-semibold mb-0">{order.email}</p>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Phone Number</small>
                  <p className="fw-semibold mb-0">{order.phone}</p>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Buyer Location</small>
                  <p className="fw-semibold mb-0">{order.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* DELIVERY INFORMATION */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-truck text-success me-2"></i>
                Delivery Information
              </h5>
            </div>

            <div className="card-body p-4">
              <div className="row g-4">
                <div className="col-md-6">
                  <small className="text-muted">Delivery Method</small>
                  <p className="fw-semibold mb-0">{order.deliveryMethod}</p>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Expected Delivery Date</small>
                  <p className="fw-semibold mb-0">{order.deliveryDate}</p>
                </div>

                <div className="col-12">
                  <small className="text-muted">Delivery / Collection Address</small>
                  <p className="fw-semibold mb-0">{order.deliveryAddress}</p>
                </div>
              </div>

              <hr />

              <small className="text-muted">Buyer Instructions</small>
              <p className="mb-0">{order.notes}</p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="col-lg-4">

          {/* PAYMENT */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-credit-card text-success me-2"></i>
                Payment Information
              </h5>
            </div>

            <div className="card-body p-4">
              <small className="text-muted">Payment Method</small>
              <p className="fw-semibold">{order.paymentMethod}</p>

              <small className="text-muted">Payment Status</small>
              <p>
                <span className={`badge bg-${order.paymentStatus === 'Paid' ? 'success' : 'warning'}-subtle text-${order.paymentStatus === 'Paid' ? 'success' : 'warning'} px-3 py-2`}>
                  {order.paymentStatus}
                </span>
              </p>

              <hr />

              <small className="text-muted">Order Total</small>
              <h4 className="fw-bold text-success">
                KES {order.amount.toLocaleString()}
              </h4>
            </div>
          </div>

          {/* ORDER PROGRESS */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-clock-history text-success me-2"></i>
                Order Progress
              </h5>
            </div>

            <div className="card-body p-4">
              <div className="d-flex justify-content-between mb-2">
                <small className="text-muted">Completion</small>
                <strong>{progress[order.status]}%</strong>
              </div>

              <div className="progress mb-4" style={{ height: '9px' }}>
                <div
                  className={`progress-bar bg-${statusColor[order.status]}`}
                  style={{ width: `${progress[order.status]}%` }}
                ></div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <i className="bi bi-check-circle-fill text-success me-3"></i>
                <div>
                  <strong className="d-block">Order Received</strong>
                  <small className="text-muted">Order has been placed.</small>
                </div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <i className={`bi ${order.status === 'Pending' ? 'bi-circle text-muted' : 'bi-check-circle-fill text-success'} me-3`}></i>
                <div>
                  <strong className="d-block">Processing</strong>
                  <small className="text-muted">Order is being prepared.</small>
                </div>
              </div>

              <div className="d-flex align-items-center">
                <i className={`bi ${order.status === 'Completed' ? 'bi-check-circle-fill text-success' : 'bi-circle text-muted'} me-3`}></i>
                <div>
                  <strong className="d-block">Completed</strong>
                  <small className="text-muted">Order has been fulfilled.</small>
                </div>
              </div>
            </div>
          </div>

          <Link
            to="/farmer/messages"
            className="btn btn-success w-100"
          >
            <i className="bi bi-chat-dots me-2"></i>
            Contact Buyer
          </Link>

        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
