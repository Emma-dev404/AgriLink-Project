
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem('buyerCart') || '[]'
    );

    setCartItems(savedCart);
  }, []);

  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem('buyerCart', JSON.stringify(updatedCart));
  };

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: Math.min(
              item.quantity + 1,
              item.stock ?? item.quantity + 1
            ),
          }
        : item
    );

    saveCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    saveCart(updatedCart);
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Demonstration delivery estimate
  const deliveryFee = cartItems.length > 0 ? 300 : 0;

  const total = subtotal + deliveryFee;

  return (
    <div>

      {/* PAGE HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Shopping Cart</h3>
          <p className="text-muted mb-0">
            Review your selected products before checkout.
          </p>
        </div>

        <Link
          to="/buyer/marketplace"
          className="btn btn-outline-success mt-3 mt-md-0"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Continue Shopping
        </Link>
      </div>

      {cartItems.length === 0 ? (

        /* EMPTY CART */
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <i className="bi bi-cart-x display-1 text-muted"></i>

            <h4 className="fw-bold mt-3">Your Cart is Empty</h4>

            <p className="text-muted">
              You haven't added any products to your shopping cart yet.
            </p>

            <Link to="/buyer/marketplace" className="btn btn-success mt-2">
              <i className="bi bi-shop me-2"></i>
              Explore Marketplace
            </Link>
          </div>
        </div>

      ) : (

        <div className="row g-4">

          {/* CART ITEMS */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">
                    Cart Items ({cartItems.length})
                  </h5>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to clear your cart?')) {
                        saveCart([]);
                      }
                    }}
                  >
                    <i className="bi bi-trash me-1"></i>
                    Clear Cart
                  </button>
                </div>

                {cartItems.map((item) => (
                  <div key={item.id}>
                    <div className="row align-items-center g-3 py-3">

                      {/* PRODUCT ICON */}
                      <div className="col-3 col-md-2">
                        <div
                          className="bg-success-subtle rounded-3 d-flex justify-content-center align-items-center text-success"
                          style={{ height: '85px' }}
                        >
                          <i className={`bi ${item.icon || 'bi-basket2'} fs-1`}></i>
                        </div>
                      </div>

                      {/* PRODUCT DETAILS */}
                      <div className="col-9 col-md-4">
                        <h6 className="fw-bold mb-1">{item.name}</h6>

                        <small className="text-muted d-block">
                          {item.category}
                        </small>

                        <small className="text-muted">
                          <i className="bi bi-geo-alt me-1"></i>
                          {item.location}
                        </small>

                        <p className="text-success fw-semibold mb-0 mt-1">
                          KES {Number(item.price).toLocaleString()} / {item.unit}
                        </p>
                      </div>

                      {/* QUANTITY */}
                      <div className="col-7 col-md-3">
                        <label className="small text-muted d-block mb-2">
                          Quantity ({item.unit})
                        </label>

                        <div className="input-group input-group-sm">
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => decreaseQuantity(item.id)}
                          >
                            <i className="bi bi-dash"></i>
                          </button>

                          <span className="form-control text-center">
                            {item.quantity}
                          </span>

                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => increaseQuantity(item.id)}
                          >
                            <i className="bi bi-plus"></i>
                          </button>
                        </div>
                      </div>

                      {/* PRICE AND REMOVE */}
                      <div className="col-5 col-md-3 text-end">
                        <h6 className="fw-bold mb-2">
                          KES {(item.price * item.quantity).toLocaleString()}
                        </h6>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => removeItem(item.id)}
                        >
                          <i className="bi bi-trash me-1"></i>
                          Remove
                        </button>
                      </div>

                    </div>

                    <hr className="my-1" />
                  </div>
                ))}

              </div>
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">Order Summary</h5>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Subtotal</span>
                  <strong>KES {subtotal.toLocaleString()}</strong>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Estimated Delivery</span>
                  <strong>KES {deliveryFee.toLocaleString()}</strong>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <strong>Total</strong>
                  <h4 className="fw-bold text-success mb-0">
                    KES {total.toLocaleString()}
                  </h4>
                </div>

                <button
                  className="btn btn-success btn-lg w-100"
                  onClick={() => navigate('/buyer/checkout')}
                >
                  Proceed to Checkout
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>

                <div className="mt-3 text-center">
                  <small className="text-muted">
                    <i className="bi bi-shield-check text-success me-1"></i>
                    Secure checkout experience
                  </small>
                </div>

              </div>
            </div>

            {/* DELIVERY INFORMATION */}
            <div className="card border-0 shadow-sm mt-3">
              <div className="card-body p-3">
                <h6 className="fw-bold">
                  <i className="bi bi-truck text-success me-2"></i>
                  Delivery Information
                </h6>

                <p className="text-muted small mb-0">
                  Delivery fees are estimated for demonstration purposes.
                  Final delivery charges will depend on location and order size.
                </p>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;
