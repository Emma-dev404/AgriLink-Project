
import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: 'Fresh Red Tomatoes',
      category: 'Vegetables',
      price: 80,
      unit: 'kg',
      location: 'Kiambu',
      farmer: 'Green Valley Farm',
      quantity: 500,
      minimumOrder: 5,
      organic: true,
      icon: 'bi-basket2',
      description: 'Fresh, carefully harvested red tomatoes grown by local farmers. Suitable for households, restaurants, hotels and retailers.',
      phone: '+254 712 345 678',
      email: 'greenvalley@example.com',
      harvestDate: '10 December 2026',
    },
    {
      id: 2,
      name: 'Fresh Carrots',
      category: 'Vegetables',
      price: 60,
      unit: 'kg',
      location: 'Nakuru',
      farmer: 'Nakuru Fresh Farm',
      quantity: 300,
      minimumOrder: 5,
      organic: true,
      icon: 'bi-flower1',
      description: 'Fresh and nutritious carrots harvested from productive farms in Nakuru.',
      phone: '+254 722 345 678',
      email: 'nakurufarm@example.com',
      harvestDate: '09 December 2026',
    },
    {
      id: 3,
      name: 'Irish Potatoes',
      category: 'Tubers',
      price: 70,
      unit: 'kg',
      location: 'Meru',
      farmer: 'Meru Agricultural Farm',
      quantity: 800,
      minimumOrder: 10,
      organic: false,
      icon: 'bi-box-seam',
      description: 'Quality Irish potatoes suitable for restaurants, retailers and household consumption.',
      phone: '+254 733 345 678',
      email: 'merufarm@example.com',
      harvestDate: '08 December 2026',
    },
    {
      id: 4,
      name: 'Fresh Cabbages',
      category: 'Vegetables',
      price: 45,
      unit: 'piece',
      location: 'Nyeri',
      farmer: 'Nyeri Green Farm',
      quantity: 200,
      minimumOrder: 5,
      organic: true,
      icon: 'bi-flower2',
      description: 'Fresh green cabbages harvested from local farms in Nyeri.',
      phone: '+254 711 345 678',
      email: 'nyerifarm@example.com',
      harvestDate: '06 December 2026',
    },
    {
      id: 5,
      name: 'Ripe Bananas',
      category: 'Fruits',
      price: 100,
      unit: 'bunch',
      location: 'Kisii',
      farmer: 'Kisii Fruit Growers',
      quantity: 150,
      minimumOrder: 2,
      organic: false,
      icon: 'bi-apple',
      description: 'Naturally ripened sweet bananas from Kisii farmers.',
      phone: '+254 714 345 678',
      email: 'kisiifarm@example.com',
      harvestDate: '07 December 2026',
    },
    {
      id: 6,
      name: 'Dry Maize',
      category: 'Cereals',
      price: 75,
      unit: 'kg',
      location: 'Uasin Gishu',
      farmer: 'Highland Grain Farm',
      quantity: 1000,
      minimumOrder: 20,
      organic: false,
      icon: 'bi-basket',
      description: 'Clean, quality dry maize ready for sale to households, traders and wholesalers.',
      phone: '+254 715 345 678',
      email: 'highlandfarm@example.com',
      harvestDate: '05 December 2026',
    },
    {
      id: 7,
      name: 'Fresh Green Beans',
      category: 'Vegetables',
      price: 90,
      unit: 'kg',
      location: 'Kirinyaga',
      farmer: 'Kirinyaga Fresh Produce',
      quantity: 250,
      minimumOrder: 5,
      organic: true,
      icon: 'bi-flower1',
      description: 'Freshly harvested green beans suitable for retail and wholesale buyers.',
      phone: '+254 716 345 678',
      email: 'kirinyaga@example.com',
      harvestDate: '04 December 2026',
    },
    {
      id: 8,
      name: 'Sweet Watermelons',
      category: 'Fruits',
      price: 250,
      unit: 'piece',
      location: 'Makueni',
      farmer: 'Makueni Fruit Farm',
      quantity: 100,
      minimumOrder: 2,
      organic: false,
      icon: 'bi-apple',
      description: 'Juicy and refreshing watermelons grown by Makueni farmers.',
      phone: '+254 717 345 678',
      email: 'makueni@example.com',
      harvestDate: '03 December 2026',
    },
    {
      id: 9,
      name: 'Organic Fertilizer',
      category: 'Farm Supplies',
      price: 850,
      unit: 'bag',
      location: 'Nairobi',
      farmer: 'Agri Inputs Suppliers',
      quantity: 80,
      minimumOrder: 1,
      organic: true,
      icon: 'bi-flower3',
      description: 'Organic fertilizer suitable for improving soil health and supporting crop growth.',
      phone: '+254 718 345 678',
      email: 'agriinputs@example.com',
      harvestDate: '01 December 2026',
    },
  ];

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  const [quantity, setQuantity] = useState(
    product ? product.minimumOrder : 1
  );

  const [message, setMessage] = useState('');

  if (!product) {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-body text-center py-5">
          <i className="bi bi-exclamation-circle display-3 text-warning"></i>
          <h4 className="fw-bold mt-3">Product Not Found</h4>
          <p className="text-muted">
            The product you are looking for does not exist.
          </p>
          <Link to="/buyer/marketplace" className="btn btn-success">
            Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = product.price * quantity;

  const addToCart = () => {
    if (quantity < product.minimumOrder) {
      setMessage(`Minimum order is ${product.minimumOrder} ${product.unit}.`);
      return;
    }

    if (quantity > product.quantity) {
      setMessage('Requested quantity exceeds available stock.');
      return;
    }

    const existingCart = JSON.parse(
      localStorage.getItem('buyerCart') || '[]'
    );

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      if (existingProduct.quantity + quantity > product.quantity) {
        setMessage('Your cart quantity exceeds available stock.');
        return;
      }

      existingProduct.quantity += quantity;
    } else {
      existingCart.push({
        ...product,
        quantity,
      });
    }

    localStorage.setItem('buyerCart', JSON.stringify(existingCart));

    setMessage('Product successfully added to your cart!');
  };

  return (
    <div>

      {/* BREADCRUMB */}
      <div className="mb-4">
        <Link
          to="/buyer/marketplace"
          className="text-success text-decoration-none"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Marketplace
        </Link>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <div className="row g-4">

            {/* PRODUCT IMAGE AREA */}
            <div className="col-lg-5">
              <div
                className="bg-success-subtle rounded-4 d-flex justify-content-center align-items-center position-relative"
                style={{ minHeight: '350px' }}
              >
                <i className={`bi ${product.icon} text-success`} style={{ fontSize: '120px' }}></i>

                {product.organic && (
                  <span className="badge bg-success position-absolute top-0 start-0 m-3 p-2">
                    <i className="bi bi-patch-check me-1"></i>
                    Organic Product
                  </span>
                )}
              </div>
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="col-lg-7">
              <span className="badge bg-light text-success mb-2">
                {product.category}
              </span>

              <h2 className="fw-bold mb-2">{product.name}</h2>

              <p className="text-muted">
                <i className="bi bi-geo-alt me-2"></i>
                {product.location}, Kenya
              </p>

              <h3 className="text-success fw-bold">
                KES {product.price.toLocaleString()}
                <small className="fs-6 text-muted"> / {product.unit}</small>
              </h3>

              <p className="text-muted mt-3">
                {product.description}
              </p>

              <hr />

              <div className="row g-3 mb-3">
                <div className="col-6">
                  <small className="text-muted d-block">Available Stock</small>
                  <strong>{product.quantity} {product.unit}</strong>
                </div>

                <div className="col-6">
                  <small className="text-muted d-block">Minimum Order</small>
                  <strong>{product.minimumOrder} {product.unit}</strong>
                </div>

                <div className="col-6">
                  <small className="text-muted d-block">Farmer</small>
                  <strong>{product.farmer}</strong>
                </div>

                <div className="col-6">
                  <small className="text-muted d-block">Harvest Date</small>
                  <strong>{product.harvestDate}</strong>
                </div>
              </div>

              <hr />

              {/* QUANTITY SELECTOR */}
              <label className="form-label fw-semibold">
                Select Quantity ({product.unit})
              </label>

              <div className="d-flex align-items-center gap-3 mb-3">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setQuantity((previous) =>
                    Math.max(product.minimumOrder, previous - 1)
                  )}
                >
                  <i className="bi bi-dash-lg"></i>
                </button>

                <input
                  type="number"
                  min={product.minimumOrder}
                  max={product.quantity}
                  className="form-control text-center"
                  style={{ maxWidth: '120px' }}
                  value={quantity}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    setQuantity(value);
                    setMessage('');
                  }}
                />

                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setQuantity((previous) =>
                    Math.min(product.quantity, previous + 1)
                  )}
                >
                  <i className="bi bi-plus-lg"></i>
                </button>
              </div>

              <div className="bg-light rounded-3 p-3 mb-3">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Estimated Total</span>
                  <h4 className="fw-bold text-success mb-0">
                    KES {totalPrice.toLocaleString()}
                  </h4>
                </div>
              </div>

              {message && (
                <div className="alert alert-info py-2">
                  {message}
                </div>
              )}

              <button
                className="btn btn-success btn-lg w-100"
                onClick={addToCart}
              >
                <i className="bi bi-cart-plus me-2"></i>
                Add to Cart
              </button>

            </div>
          </div>
        </div>
      </div>

      {/* FARMER INFORMATION */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-3">Farmer Information</h5>

          <div className="d-flex align-items-center gap-3 mb-3">
            <div className="bg-success-subtle text-success rounded-circle p-3">
              <i className="bi bi-person-fill fs-3"></i>
            </div>

            <div>
              <h6 className="fw-bold mb-1">{product.farmer}</h6>
              <small className="text-muted">
                Local Agricultural Supplier · {product.location}
              </small>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-md-6">
              <p className="mb-1 text-muted small">Contact Number</p>
              <p className="fw-semibold">
                <i className="bi bi-telephone me-2 text-success"></i>
                {product.phone}
              </p>
            </div>

            <div className="col-md-6">
              <p className="mb-1 text-muted small">Email Address</p>
              <p className="fw-semibold">
                <i className="bi bi-envelope me-2 text-success"></i>
                {product.email}
              </p>
            </div>
          </div>

          <Link to="/buyer/messages" className="btn btn-outline-success">
            <i className="bi bi-chat-dots me-2"></i>
            Message Farmer
          </Link>
        </div>
      </div>

    </div>
  );
}

export default ProductDetails;
