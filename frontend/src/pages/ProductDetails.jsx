
import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Fresh Red Tomatoes',
    category: 'Vegetables',
    type: 'Produce',
    price: 80,
    unit: 'kg',
    location: 'Kiambu, Kenya',
    seller: 'Green Valley Farm',
    sellerType: 'Farmer',
    quantity: 500,
    minimumOrder: 5,
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=1000',
    description: 'Freshly harvested red tomatoes sourced directly from local farms. These tomatoes are suitable for households, retailers, restaurants and bulk buyers.',
    features: [
      'Freshly harvested',
      'Locally sourced',
      'Available for bulk orders',
      'Suitable for retail and commercial buyers'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  },
  {
    id: 2,
    name: 'Fresh Carrots',
    category: 'Vegetables',
    type: 'Produce',
    price: 60,
    unit: 'kg',
    location: 'Nakuru, Kenya',
    seller: 'Harvest Fresh',
    sellerType: 'Farmer',
    quantity: 300,
    minimumOrder: 5,
    image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=1000',
    description: 'Fresh, naturally grown carrots suitable for homes, grocery stores, restaurants and other food businesses.',
    features: [
      'Fresh farm produce',
      'Locally sourced',
      'Bulk purchasing available',
      'Suitable for retail and wholesale'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  },
  {
    id: 3,
    name: 'Green Cabbages',
    category: 'Vegetables',
    type: 'Produce',
    price: 45,
    unit: 'piece',
    location: 'Nyeri, Kenya',
    seller: 'Highland Farmers',
    sellerType: 'Cooperative',
    quantity: 250,
    minimumOrder: 5,
    image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=1000',
    description: 'Quality green cabbages supplied by local growers. Suitable for grocery stores, market vendors, restaurants and households.',
    features: [
      'Locally grown',
      'Available in multiple quantities',
      'Suitable for wholesale and retail',
      'Supplied by a farmer cooperative'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  },
  {
    id: 4,
    name: 'Irish Potatoes',
    category: 'Tubers',
    type: 'Produce',
    price: 70,
    unit: 'kg',
    location: 'Meru, Kenya',
    seller: 'Meru Agro Farm',
    sellerType: 'Farmer',
    quantity: 600,
    minimumOrder: 10,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=1000',
    description: 'Quality Irish potatoes harvested from local farms. Available for households, food businesses and bulk buyers.',
    features: [
      'Farm-fresh produce',
      'Bulk quantities available',
      'Locally sourced',
      'Suitable for different food businesses'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  },
  {
    id: 5,
    name: 'Sweet Yellow Bananas',
    category: 'Fruits',
    type: 'Produce',
    price: 100,
    unit: 'bunch',
    location: 'Kisii, Kenya',
    seller: 'Sunrise Growers',
    sellerType: 'Farmer',
    quantity: 100,
    minimumOrder: 1,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=1000',
    description: 'Sweet and naturally ripened bananas from local growers. Suitable for fruit vendors, retailers and households.',
    features: [
      'Locally grown',
      'Naturally ripened',
      'Available for retail and bulk buyers',
      'Fresh farm supply'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  },
  {
    id: 6,
    name: 'Dry Maize',
    category: 'Grains & Cereals',
    type: 'Produce',
    price: 75,
    unit: 'kg',
    location: 'Uasin Gishu, Kenya',
    seller: 'North Rift Co-op',
    sellerType: 'Cooperative',
    quantity: 1000,
    minimumOrder: 20,
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=1000',
    description: 'Well-dried maize available for households, grain retailers, millers and other commercial buyers.',
    features: [
      'Locally sourced grain',
      'Large quantities available',
      'Suitable for milling and food businesses',
      'Supplied by a farmer cooperative'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  },
  {
    id: 7,
    name: 'Organic Fertilizer',
    category: 'Fertilizers',
    type: 'Farming Input',
    price: 850,
    unit: 'bag',
    location: 'Nairobi, Kenya',
    seller: 'Agro Supplies Kenya',
    sellerType: 'Agricultural Supplier',
    quantity: 150,
    minimumOrder: 1,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000',
    description: 'An organic soil enrichment product for farmers looking to support soil health and their crop production activities.',
    features: [
      'Organic farming input',
      'Available in bag quantities',
      'Suitable for farm use',
      'Supplied by an agricultural supplier'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  },
  {
    id: 8,
    name: 'Garden Hand Tools Set',
    category: 'Farm Tools',
    type: 'Farming Input',
    price: 1200,
    unit: 'set',
    location: 'Nairobi, Kenya',
    seller: 'Farm Essentials',
    sellerType: 'Agricultural Supplier',
    quantity: 50,
    minimumOrder: 1,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000',
    description: 'A practical collection of gardening and farm tools for everyday agricultural activities.',
    features: [
      'Useful for everyday farm work',
      'Available as a complete set',
      'Suitable for small-scale farming',
      'Supplied by an agricultural supplier'
    ],
    delivery: 'Seller-arranged or buyer collection',
    payment: 'Payment options to be confirmed during checkout'
  }
];

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  const [quantity, setQuantity] = useState(
    product ? product.minimumOrder : 1
  );

  const [notice, setNotice] = useState('');
  const [noticeType, setNoticeType] = useState('info');

  if (!product) {
    return (
      <div
        className="d-flex align-items-center justify-content-center text-center px-3 py-5"
        style={{
          minHeight: '70vh',
          backgroundColor: '#f5f9f5'
        }}
      >
        <div>
          <div
            className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
            style={{
              width: '90px',
              height: '90px',
              backgroundColor: '#e2f2e7',
              color: '#176b42'
            }}
          >
            <i className="bi bi-box-seam fs-1"></i>
          </div>

          <h2 className="fw-bold mb-3" style={{ color: '#103d29' }}>
            Product Not Found
          </h2>

          <p className="text-secondary mb-4">
            Sorry, this listing may have been removed or the product ID is invalid.
          </p>

          <Link
            to="/marketplace"
            className="btn text-white rounded-pill px-4 py-3"
            style={{ backgroundColor: '#176b42' }}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Return to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = product.price * (Number(quantity) || 0);

  const handleQuantityChange = (value) => {
    if (value === '') {
      setQuantity('');
      setNotice('');
      return;
    }

    const parsedValue = Number(value);

    if (Number.isInteger(parsedValue) && parsedValue >= 1) {
      setQuantity(Math.min(parsedValue, product.quantity));
      setNotice('');
    }
  };

  const handleOrderRequest = () => {
    if (quantity === '' || Number(quantity) < product.minimumOrder) {
      setNoticeType('warning');
      setNotice(
        `Minimum order quantity is ${product.minimumOrder} ${product.unit}.`
      );
      return;
    }

    if (Number(quantity) > product.quantity) {
      setNoticeType('danger');
      setNotice('The requested quantity exceeds the available stock.');
      return;
    }

    setNoticeType('success');
    setNotice(
      `Demo request prepared: ${quantity} ${product.unit} of ${product.name}. Connect the ordering system to submit a real order.`
    );
  };

  return (
    <div style={{ backgroundColor: '#f8faf7', minHeight: '100vh' }}>

      {/* BREADCRUMB */}
      <div className="container py-3">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0 small">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-secondary">
                Home
              </Link>
            </li>

            <li className="breadcrumb-item">
              <Link
                to="/marketplace"
                className="text-decoration-none text-secondary"
              >
                Marketplace
              </Link>
            </li>

            <li className="breadcrumb-item active" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>

      {/* MAIN PRODUCT SECTION */}
      <section className="container pb-5">

        <div className="row g-4 g-xl-5">

          {/* PRODUCT IMAGE */}
          <div className="col-lg-6">

            <div
              className="position-relative overflow-hidden rounded-4 bg-white"
              style={{
                minHeight: '380px',
                height: '100%',
                maxHeight: '560px',
                boxShadow: '0 10px 35px rgba(16,61,41,0.07)'
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-100 h-100 position-absolute top-0 start-0"
                style={{
                  objectFit: 'cover',
                  minHeight: '380px',
                  maxHeight: '560px'
                }}
              />

              <span
                className="badge rounded-pill position-absolute top-0 start-0 m-4 px-3 py-2"
                style={{
                  backgroundColor: '#ffffff',
                  color: '#176b42',
                  fontSize: '0.85rem'
                }}
              >
                <i className="bi bi-tag-fill me-2"></i>
                {product.category}
              </span>

              <span
                className="badge rounded-pill position-absolute top-0 end-0 m-4 px-3 py-2"
                style={{
                  backgroundColor: '#176b42',
                  color: '#ffffff'
                }}
              >
                {product.type}
              </span>

              <div
                className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                style={{
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.55))'
                }}
              >
                <small>
                  <i className="bi bi-camera me-2"></i>
                  Product image for illustration
                </small>
              </div>
            </div>

            {/* IMAGE INFORMATION */}
            <div className="d-flex align-items-center gap-2 mt-3 text-secondary small">
              <i className="bi bi-info-circle"></i>
              <span>Product images are for illustration purposes.</span>
            </div>

          </div>

          {/* PRODUCT INFORMATION */}
          <div className="col-lg-6">

            <div className="bg-white rounded-4 p-4 p-xl-5 h-100"
              style={{
                boxShadow: '0 10px 35px rgba(16,61,41,0.06)',
                border: '1px solid #edf1eb'
              }}
            >

              {/* PRODUCT CATEGORY */}
              <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
                <span
                  className="badge rounded-pill px-3 py-2"
                  style={{
                    backgroundColor: '#e7f4e9',
                    color: '#176b42'
                  }}
                >
                  {product.category}
                </span>

                <span className="text-secondary small">
                  <i className="bi bi-geo-alt-fill me-1 text-success"></i>
                  {product.location}
                </span>
              </div>

              {/* PRODUCT NAME */}
              <h1
                className="fw-bold mb-3"
                style={{
                  color: '#103d29',
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  lineHeight: '1.2'
                }}
              >
                {product.name}
              </h1>

              {/* PRICE */}
              <div className="mb-3">
                <span
                  className="fw-bold"
                  style={{
                    color: '#176b42',
                    fontSize: '2rem'
                  }}
                >
                  KES {product.price.toLocaleString()}
                </span>

                <span className="text-secondary">
                  {' '}/ {product.unit}
                </span>
              </div>

              {/* STOCK STATUS */}
              <div
                className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-4"
                style={{
                  backgroundColor: '#edf7ee',
                  color: '#176b42'
                }}
              >
                <span
                  className="rounded-circle"
                  style={{
                    width: '8px',
                    height: '8px',
                    backgroundColor: '#26945b'
                  }}
                ></span>

                <small className="fw-semibold">
                  {product.quantity.toLocaleString()} {product.unit} available
                </small>
              </div>

              <hr className="my-4" />

              {/* DESCRIPTION */}
              <h5 className="fw-bold mb-3" style={{ color: '#173b27' }}>
                Product Description
              </h5>

              <p
                className="text-secondary mb-4"
                style={{ lineHeight: '1.9' }}
              >
                {product.description}
              </p>

              {/* FEATURES */}
              <h5 className="fw-bold mb-3" style={{ color: '#173b27' }}>
                Product Highlights
              </h5>

              <div className="row g-3 mb-4">
                {product.features.map((feature, index) => (
                  <div className="col-sm-6" key={index}>
                    <div className="d-flex align-items-start gap-2">
                      <i
                        className="bi bi-check-circle-fill mt-1"
                        style={{ color: '#26945b' }}
                      ></i>

                      <span className="small text-secondary">
                        {feature}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <hr className="my-4" />

              {/* ORDER BOX */}
              <div
                className="rounded-4 p-3 p-md-4"
                style={{
                  backgroundColor: '#f3f8f3',
                  border: '1px solid #e1ede2'
                }}
              >

                <h5 className="fw-bold mb-3" style={{ color: '#103d29' }}>
                  <i className="bi bi-cart3 me-2"></i>
                  Order Summary
                </h5>

                {/* QUANTITY */}
                <label
                  htmlFor="productQuantity"
                  className="form-label fw-semibold small"
                >
                  Select Quantity ({product.unit})
                </label>

                <div className="d-flex align-items-center gap-2 mb-2">

                  <button
                    type="button"
                    className="btn btn-outline-success rounded-3"
                    style={{ width: '44px', height: '44px' }}
                    onClick={() =>
                      setQuantity((current) =>
                        Math.max(
                          product.minimumOrder,
                          (Number(current) || product.minimumOrder) - 1
                        )
                      )
                    }
                    disabled={
                      quantity === '' ||
                      Number(quantity) <= product.minimumOrder
                    }
                  >
                    <i className="bi bi-dash-lg"></i>
                  </button>

                  <input
                    id="productQuantity"
                    type="number"
                    className="form-control text-center fw-bold"
                    style={{ maxWidth: '110px', height: '44px' }}
                    min={product.minimumOrder}
                    max={product.quantity}
                    step="1"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(e.target.value)}
                  />

                  <button
                    type="button"
                    className="btn btn-outline-success rounded-3"
                    style={{ width: '44px', height: '44px' }}
                    onClick={() =>
                      setQuantity((current) =>
                        Math.min(
                          product.quantity,
                          (Number(current) || product.minimumOrder) + 1
                        )
                      )
                    }
                    disabled={Number(quantity) >= product.quantity}
                  >
                    <i className="bi bi-plus-lg"></i>
                  </button>

                </div>

                <small className="text-secondary">
                  Minimum order: {product.minimumOrder} {product.unit}
                </small>

                <hr className="my-3" />

                {/* ESTIMATED TOTAL */}
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="text-secondary">
                    Estimated Total
                  </span>

                  <strong
                    className="fs-4"
                    style={{ color: '#176b42' }}
                  >
                    KES {totalPrice.toLocaleString()}
                  </strong>
                </div>

                {/* ORDER BUTTON */}
                <button
                  type="button"
                  className="btn btn-lg w-100 text-white fw-semibold rounded-3 py-3"
                  style={{
                    backgroundColor: '#176b42',
                    border: 'none'
                  }}
                  onClick={handleOrderRequest}
                >
                  Request to Order
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>

                {/* NOTICE */}
                {notice && (
                  <div
                    className={`alert alert-${noticeType} rounded-3 mt-3 mb-0 small`}
                    role="status"
                  >
                    <i className="bi bi-info-circle me-2"></i>
                    {notice}
                  </div>
                )}

                <p className="text-secondary text-center mt-3 mb-0"
                  style={{ fontSize: '0.75rem', lineHeight: '1.6' }}
                >
                  <i className="bi bi-shield-check me-1"></i>
                  This is a demonstration. No order or payment has been submitted.
                </p>

              </div>

            </div>
          </div>

        </div>

        {/* SELLER AND DELIVERY INFORMATION */}
        <div className="row g-4 mt-4">

          {/* SELLER CARD */}
          <div className="col-lg-6">
            <div
              className="bg-white rounded-4 p-4 p-md-5 h-100"
              style={{
                border: '1px solid #e9efe8',
                boxShadow: '0 8px 30px rgba(16,61,41,0.04)'
              }}
            >

              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center"
                  style={{
                    width: '52px',
                    height: '52px',
                    backgroundColor: '#e5f3e8',
                    color: '#176b42'
                  }}
                >
                  <i className="bi bi-shop fs-4"></i>
                </div>

                <div>
                  <small className="text-success fw-semibold">
                    PRODUCT SUPPLIER
                  </small>

                  <h4 className="fw-bold mb-0" style={{ color: '#103d29' }}>
                    Seller Information
                  </h4>
                </div>
              </div>

              <div className="d-flex flex-column gap-3">

                <div className="d-flex justify-content-between border-bottom pb-3">
                  <span className="text-secondary small">Seller Name</span>
                  <strong className="text-end">{product.seller}</strong>
                </div>

                <div className="d-flex justify-content-between border-bottom pb-3">
                  <span className="text-secondary small">Seller Type</span>
                  <strong className="text-end">{product.sellerType}</strong>
                </div>

                <div className="d-flex justify-content-between">
                  <span className="text-secondary small">Location</span>
                  <strong className="text-end">{product.location}</strong>
                </div>

              </div>

              <div
                className="rounded-3 p-3 mt-4 small"
                style={{
                  backgroundColor: '#f2f8f2',
                  color: '#41634b',
                  lineHeight: '1.7'
                }}
              >
                <i className="bi bi-shield-check me-2"></i>
                Seller verification details will be displayed when connected
                to the AgriLink account system.
              </div>

            </div>
          </div>

          {/* DELIVERY CARD */}
          <div className="col-lg-6">
            <div
              className="bg-white rounded-4 p-4 p-md-5 h-100"
              style={{
                border: '1px solid #e9efe8',
                boxShadow: '0 8px 30px rgba(16,61,41,0.04)'
              }}
            >

              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center"
                  style={{
                    width: '52px',
                    height: '52px',
                    backgroundColor: '#e5f3e8',
                    color: '#176b42'
                  }}
                >
                  <i className="bi bi-truck fs-4"></i>
                </div>

                <div>
                  <small className="text-success fw-semibold">
                    ORDER FULFILMENT
                  </small>

                  <h4 className="fw-bold mb-0" style={{ color: '#103d29' }}>
                    Delivery Information
                  </h4>
                </div>
              </div>

              <div className="d-flex flex-column gap-4">

                <div className="d-flex gap-3">
                  <i className="bi bi-box-seam fs-4 text-success"></i>

                  <div>
                    <strong className="d-block mb-1">
                      Delivery Arrangement
                    </strong>

                    <p className="text-secondary small mb-0">
                      {product.delivery}
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <i className="bi bi-credit-card fs-4 text-success"></i>

                  <div>
                    <strong className="d-block mb-1">
                      Payment Information
                    </strong>

                    <p className="text-secondary small mb-0">
                      {product.payment}
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <i className="bi bi-info-circle fs-4 text-success"></i>

                  <div>
                    <strong className="d-block mb-1">
                      Important Information
                    </strong>

                    <p className="text-secondary small mb-0">
                      Final delivery charges, availability and payment details
                      should be confirmed before checkout.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* BACK TO MARKETPLACE */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-5 pt-4 border-top">

          <Link
            to="/marketplace"
            className="text-decoration-none fw-semibold"
            style={{ color: '#176b42' }}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back to Marketplace
          </Link>

          <span className="text-secondary small">
            <i className="bi bi-flower1 me-1"></i>
            Growing opportunities together with AgriLink.
          </span>

        </div>

      </section>
    </div>
  );
}

export default ProductDetails;
