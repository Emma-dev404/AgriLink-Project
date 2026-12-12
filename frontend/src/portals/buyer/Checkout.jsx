
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Checkout() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    county: '',
    town: '',
    address: '',
    deliveryMethod: 'delivery',
    paymentMethod: 'mpesa',
    notes: '',
  });

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem('buyerCart') || '[]'
    );

    setCartItems(savedCart);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage('');
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee =
    cartItems.length === 0 || formData.deliveryMethod === 'pickup'
      ? 0
      : 300;

  const total = subtotal + deliveryFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setMessage('Your shopping cart is empty.');
      return;
    }

    setLoading(true);
    setMessage('');

    const existingOrders = JSON.parse(
      localStorage.getItem('buyerOrders') || '[]'
    );

    const newOrder = {
      id: `AG${Date.now()}`,
      customer: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      county: formData.county,
      town: formData.town,
      address: formData.address,
      deliveryMethod: formData.deliveryMethod,
      paymentMethod: formData.paymentMethod,
      notes: formData.notes,
      products: cartItems,
      subtotal,
      deliveryFee,
      total,
      status: 'Pending',
      paymentStatus: 'Awaiting Payment',
      date: new Date().toLocaleDateString('en-KE'),
    };

    const updatedOrders = [newOrder, ...existingOrders];

    localStorage.setItem(
      'buyerOrders',
      JSON.stringify(updatedOrders)
    );

    localStorage.removeItem('buyerCart');

    setLoading(false);

    alert('Your order has been placed successfully!');

    navigate('/buyer/orders');
  };

  if (cartItems.length === 0) {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-body text-center py-5">
          <i className="bi bi-cart-x display-2 text-muted"></i>
          <h4 className="fw-bold mt-3">Your Cart is Empty</h4>
          <p className="text-muted">
            Add some products before proceeding to checkout.
          </p>

          <Link to="/buyer/marketplace" className="btn btn-success">
            Browse Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Checkout</h3>
        <p className="text-muted mb-0">
          Complete your delivery and payment information.
        </p>
      </div>

      <form onSubmit={handlePlaceOrder}>
        <div className="row g-4">

          {/* CHECKOUT FORM */}
          <div className="col-lg-8">

            {/* CUSTOMER INFORMATION */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-person-circle text-success me-2"></i>
                  Customer Information
                </h5>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="+254 7XX XXX XXX"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      County *
                    </label>
                    <select
                      name="county"
                      className="form-select"
                      value={formData.county}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select County</option>
                      {[
                        'Nairobi',
                        'Kiambu',
                        'Nakuru',
                        'Mombasa',
                        'Kisumu',
                        'Nyeri',
                        'Meru',
                        'Uasin Gishu',
                        'Kisii',
                        'Machakos',
                        'Makueni',
                        'Kirinyaga',
                      ].map((county) => (
                        <option key={county} value={county}>
                          {county}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Town / Area *
                    </label>
                    <input
                      type="text"
                      name="town"
                      className="form-control"
                      placeholder="Enter your town"
                      value={formData.town}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Delivery Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      className="form-control"
                      placeholder="Building, street or estate"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      disabled={formData.deliveryMethod === 'pickup'}
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* DELIVERY METHOD */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-truck text-success me-2"></i>
                  Delivery Method
                </h5>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label
                      className={`border rounded-3 p-3 d-block h-100 ${
                        formData.deliveryMethod === 'delivery'
                          ? 'border-success bg-success-subtle'
                          : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="delivery"
                        checked={formData.deliveryMethod === 'delivery'}
                        onChange={handleChange}
                        className="form-check-input me-2"
                      />

                      <i className="bi bi-truck text-success fs-4"></i>
                      <h6 className="fw-bold mt-2">Home / Business Delivery</h6>
                      <p className="text-muted small mb-0">
                        Have your order delivered to your location.
                      </p>
                    </label>
                  </div>

                  <div className="col-md-6">
                    <label
                      className={`border rounded-3 p-3 d-block h-100 ${
                        formData.deliveryMethod === 'pickup'
                          ? 'border-success bg-success-subtle'
                          : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="pickup"
                        checked={formData.deliveryMethod === 'pickup'}
                        onChange={handleChange}
                        className="form-check-input me-2"
                      />

                      <i className="bi bi-shop text-success fs-4"></i>
                      <h6 className="fw-bold mt-2">Farm Pickup</h6>
                      <p className="text-muted small mb-0">
                        Collect your order directly from the seller.
                      </p>
                    </label>
                  </div>

                </div>

                {formData.deliveryMethod === 'pickup' && (
                  <div className="alert alert-info mt-3 mb-0">
                    <i className="bi bi-info-circle me-2"></i>
                    The seller's pickup location will need to be confirmed.
                  </div>
                )}
              </div>
            </div>

            {/* PAYMENT METHOD */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-credit-card text-success me-2"></i>
                  Payment Method
                </h5>

                <div className="mb-3">
                  <label className="border rounded-3 p-3 d-flex align-items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="mpesa"
                      checked={formData.paymentMethod === 'mpesa'}
                      onChange={handleChange}
                    />
                    <div>
                      <h6 className="fw-bold mb-1">M-Pesa</h6>
                      <small className="text-muted">
                        Mobile money payment.
                      </small>
                    </div>
                    <i className="bi bi-phone fs-3 text-success ms-auto"></i>
                  </label>
                </div>

                <div className="mb-3">
                  <label className="border rounded-3 p-3 d-flex align-items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleChange}
                    />
                    <div>
                      <h6 className="fw-bold mb-1">Debit / Credit Card</h6>
                      <small className="text-muted">
                        Pay using a supported bank card.
                      </small>
                    </div>
                    <i className="bi bi-credit-card fs-3 text-primary ms-auto"></i>
                  </label>
                </div>

                <div>
                  <label className="border rounded-3 p-3 d-flex align-items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={handleChange}
                    />
                    <div>
                      <h6 className="fw-bold mb-1">Cash on Delivery / Pickup</h6>
                      <small className="text-muted">
                        Pay directly when receiving your order.
                      </small>
                    </div>
                    <i className="bi bi-cash-stack fs-3 text-success ms-auto"></i>
                  </label>
                </div>

                <div className="alert alert-warning mt-3 mb-0 small">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  Payment options are currently demonstration selections.
                  No actual payment will be processed.
                </div>
              </div>
            </div>

            {/* ADDITIONAL NOTES */}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">
                  Additional Order Notes
                </h5>

                <textarea
                  name="notes"
                  className="form-control"
                  rows="3"
                  placeholder="Any special instructions for the farmer or delivery team..."
                  value={formData.notes}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

          </div>

          {/* ORDER SUMMARY */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">Your Order</h5>

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex justify-content-between gap-2 mb-3"
                  >
                    <div>
                      <h6 className="fw-semibold mb-1">{item.name}</h6>
                      <small className="text-muted">
                        {item.quantity} {item.unit}
                      </small>
                    </div>

                    <strong className="text-nowrap">
                      KES {(item.price * item.quantity).toLocaleString()}
                    </strong>
                  </div>
                ))}

                <hr />

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Subtotal</span>
                  <strong>KES {subtotal.toLocaleString()}</strong>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Delivery Fee</span>
                  <strong>KES {deliveryFee.toLocaleString()}</strong>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <strong>Total Amount</strong>
                  <h4 className="fw-bold text-success">
                    KES {total.toLocaleString()}
                  </h4>
                </div>

                {message && (
                  <div className="alert alert-danger">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Place Order'}
                  {!loading && (
                    <i className="bi bi-check-circle ms-2"></i>
                  )}
                </button>

                <p className="text-muted small text-center mt-3 mb-0">
                  By placing your order, you agree to AgriLink's terms and conditions.
                </p>

              </div>
            </div>
          </div>

        </div>
      </form>
    </div>
  );
}

export default Checkout;
