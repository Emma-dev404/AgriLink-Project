
import React from 'react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Fresh Tomatoes',
    category: 'Vegetables',
    price: 'KES 80',
    unit: 'per kg',
    location: 'Kiambu',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700'
  },
  {
    id: 2,
    name: 'Fresh Carrots',
    category: 'Vegetables',
    price: 'KES 60',
    unit: 'per kg',
    location: 'Nakuru',
    image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=700'
  },
  {
    id: 3,
    name: 'Green Cabbages',
    category: 'Vegetables',
    price: 'KES 45',
    unit: 'per piece',
    location: 'Nyeri',
    image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=700'
  },
  {
    id: 4,
    name: 'Fresh Potatoes',
    category: 'Tubers',
    price: 'KES 70',
    unit: 'per kg',
    location: 'Meru',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700'
  }
];

const categories = [
  { name: 'Vegetables', icon: 'bi-flower2', description: 'Fresh farm vegetables' },
  { name: 'Fruits', icon: 'bi-apple', description: 'Naturally fresh fruits' },
  { name: 'Grains & Cereals', icon: 'bi-basket2', description: 'Quality grains and cereals' },
  { name: 'Tubers', icon: 'bi-box-seam', description: 'Root and tuber crops' },
  { name: 'Farming Inputs', icon: 'bi-tools', description: 'Tools and farm supplies' }
];

const steps = [
  {
    icon: 'bi-person-plus',
    title: 'Create an Account',
    text: 'Register as a farmer, buyer, wholesaler or agricultural supplier.'
  },
  {
    icon: 'bi-search',
    title: 'Explore Products',
    text: 'Discover fresh agricultural produce and quality farming inputs.'
  },
  {
    icon: 'bi-cart-check',
    title: 'Place an Order',
    text: 'Choose your products, quantities and preferred arrangements.'
  },
  {
    icon: 'bi-truck',
    title: 'Arrange Delivery',
    text: 'Coordinate delivery with the seller or available delivery services.'
  }
];

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="py-5"
        style={{
          background: 'linear-gradient(120deg, #f0f8f1 0%, #ffffff 65%, #e5f3e8 100%)'
        }}
      >
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span
                className="badge rounded-pill px-3 py-2 mb-4"
                style={{
                  backgroundColor: '#dcefe1',
                  color: '#176b42'
                }}
              >
                <i className="bi bi-stars me-2"></i>
                YOUR AGRICULTURAL MARKETPLACE
              </span>

              <h1
                className="display-3 fw-bold mb-4"
                style={{
                  color: '#103d29',
                  lineHeight: '1.12',
                  letterSpacing: '-1.5px'
                }}
              >
                From Farm to Market,
                <span style={{ color: '#219653' }}>
                  {' '}Without Limits.
                </span>
              </h1>

              <p
                className="fs-5 lh-lg mb-4"
                style={{ color: '#647568', maxWidth: '550px' }}
              >
                Discover fresh agricultural produce, connect with farmers
                and trusted suppliers, and access the products your business
                needs — all in one convenient marketplace.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">

                <Link
                  to="/marketplace"
                  className="btn btn-lg text-white fw-semibold px-4 py-3 shadow-sm"
                  style={{
                    backgroundColor: '#176b42',
                    borderRadius: '10px'
                  }}
                >
                  Explore Marketplace
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

                <Link
                  to="/register"
                  className="btn btn-lg fw-semibold px-4 py-3"
                  style={{
                    color: '#176b42',
                    border: '1px solid #176b42',
                    borderRadius: '10px'
                  }}
                >
                  Become a Seller
                </Link>

              </div>

              {/* TRUST HIGHLIGHTS */}
              <div className="row g-3 pt-3 border-top">

                <div className="col-4">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-shop fs-3" style={{ color: '#219653' }}></i>
                    <div>
                      <div className="fw-bold" style={{ color: '#103d29' }}>Farmers</div>
                      <small className="text-secondary">Reach buyers</small>
                    </div>
                  </div>
                </div>

                <div className="col-4">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-basket fs-3" style={{ color: '#219653' }}></i>
                    <div>
                      <div className="fw-bold" style={{ color: '#103d29' }}>Buyers</div>
                      <small className="text-secondary">Source products</small>
                    </div>
                  </div>
                </div>

                <div className="col-4">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-box-seam fs-3" style={{ color: '#219653' }}></i>
                    <div>
                      <div className="fw-bold" style={{ color: '#103d29' }}>Suppliers</div>
                      <small className="text-secondary">Grow businesses</small>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* HERO IMAGE */}
            <div className="col-lg-6">

              <div className="position-relative">

                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                  alt="Green agricultural farmland"
                  className="img-fluid w-100 shadow-lg"
                  style={{
                    height: '490px',
                    objectFit: 'cover',
                    borderRadius: '24px'
                  }}
                />

                {/* Floating information card */}
                <div
                  className="position-absolute bottom-0 start-0 bg-white shadow-lg p-3 m-3 rounded-4"
                  style={{ maxWidth: '280px' }}
                >
                  <div className="d-flex align-items-center gap-3">

                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: '#e4f4e8',
                        color: '#176b42'
                      }}
                    >
                      <i className="bi bi-leaf-fill fs-3"></i>
                    </div>

                    <div>
                      <div className="fw-bold" style={{ color: '#103d29' }}>
                        Farm to Market
                      </div>
                      <small className="text-secondary">
                        Connecting agricultural communities
                      </small>
                    </div>

                  </div>
                </div>

                <div
                  className="position-absolute top-0 end-0 bg-white rounded-4 shadow p-3 m-3"
                >
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-geo-alt-fill" style={{ color: '#219653' }}></i>
                    <span className="fw-semibold small" style={{ color: '#103d29' }}>
                      Across Kenya
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-5">
        <div className="container py-3">

          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">

            <div>
              <span
                className="small fw-bold"
                style={{ color: '#219653', letterSpacing: '2px' }}
              >
                EXPLORE OUR MARKETPLACE
              </span>

              <h2 className="fw-bold mt-2 mb-2" style={{ color: '#103d29' }}>
                Shop by Category
              </h2>

              <p className="text-secondary mb-0">
                Everything agriculture, conveniently in one place.
              </p>
            </div>

            <Link
              to="/marketplace"
              className="text-decoration-none fw-semibold"
              style={{ color: '#176b42' }}
            >
              Explore all products
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

          </div>

          <div className="row g-3">

            {categories.map(category => (
              <div className="col-6 col-md-4 col-lg" key={category.name}>

                <Link
                  to={`/marketplace?category=${encodeURIComponent(category.name)}`}
                  className="card h-100 text-decoration-none border-0 shadow-sm text-center p-3"
                  style={{ borderRadius: '16px' }}
                >

                  <div
                    className="rounded-4 d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: '65px',
                      height: '65px',
                      backgroundColor: '#eaf5ec',
                      color: '#176b42'
                    }}
                  >
                    <i className={`bi ${category.icon} fs-2`}></i>
                  </div>

                  <h6 className="fw-bold mb-2" style={{ color: '#103d29' }}>
                    {category.name}
                  </h6>

                  <small className="text-secondary">
                    {category.description}
                  </small>

                  <div className="mt-3 small fw-semibold" style={{ color: '#219653' }}>
                    Explore <i className="bi bi-arrow-up-right"></i>
                  </div>

                </Link>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-5" style={{ backgroundColor: '#f6faf6' }}>
        <div className="container py-3">

          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">

            <div>
              <span
                className="small fw-bold"
                style={{ color: '#219653', letterSpacing: '2px' }}
              >
                FRESH FROM THE FARM
              </span>

              <h2 className="fw-bold mt-2 mb-2" style={{ color: '#103d29' }}>
                Featured Products
              </h2>

              <p className="text-secondary mb-0">
                Discover products from agricultural sellers.
              </p>
            </div>

            <Link
              to="/marketplace"
              className="text-decoration-none fw-semibold"
              style={{ color: '#176b42' }}
            >
              View Marketplace
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

          </div>

          <div className="row g-4">

            {products.map(product => (
              <div className="col-sm-6 col-lg-3" key={product.id}>

                <div
                  className="card h-100 border-0 shadow-sm overflow-hidden"
                  style={{ borderRadius: '16px' }}
                >

                  <div className="position-relative">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="card-img-top"
                      style={{
                        height: '215px',
                        objectFit: 'cover'
                      }}
                    />

                    <span
                      className="badge position-absolute top-0 start-0 m-3 px-3 py-2"
                      style={{
                        backgroundColor: '#e5f4e9',
                        color: '#176b42'
                      }}
                    >
                      <i className="bi bi-leaf-fill me-1"></i>
                      Fresh Produce
                    </span>

                  </div>

                  <div className="card-body p-3 d-flex flex-column">

                    <small className="fw-semibold mb-2" style={{ color: '#219653' }}>
                      {product.category}
                    </small>

                    <h5 className="fw-bold mb-2" style={{ color: '#103d29' }}>
                      {product.name}
                    </h5>

                    <p className="text-secondary small mb-3">
                      <i className="bi bi-geo-alt-fill me-1" style={{ color: '#219653' }}></i>
                      {product.location}, Kenya
                    </p>

                    <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">

                      <div>
                        <div className="fw-bold fs-5" style={{ color: '#176b42' }}>
                          {product.price}
                        </div>
                        <small className="text-secondary">
                          {product.unit}
                        </small>
                      </div>

                      <Link
                        to={`/product/${product.id}`}
                        className="btn rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: '42px',
                          height: '42px',
                          backgroundColor: '#176b42',
                          color: '#ffffff'
                        }}
                        aria-label={`View ${product.name}`}
                      >
                        <i className="bi bi-arrow-up-right fs-5"></i>
                      </Link>

                    </div>
                  </div>

                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* WHY AGRILINK */}
      <section className="py-5">
        <div className="container py-4">

          <div className="row align-items-center g-5">

            <div className="col-lg-5">

              <span
                className="small fw-bold"
                style={{ color: '#219653', letterSpacing: '2px' }}
              >
                WHY CHOOSE AGRILINK?
              </span>

              <h2 className="fw-bold display-6 mt-3 mb-3" style={{ color: '#103d29' }}>
                Bringing Agricultural Opportunities Closer.
              </h2>

              <p className="text-secondary lh-lg mb-4">
                Agricultural trading should be accessible, convenient and
                transparent. AgriLink brings farmers, buyers and suppliers
                together through a shared digital marketplace.
              </p>

              <Link
                to="/about"
                className="btn px-4 py-3 text-white fw-semibold"
                style={{
                  backgroundColor: '#176b42',
                  borderRadius: '9px'
                }}
              >
                Discover AgriLink
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>

            </div>

            <div className="col-lg-7">

              <div className="row g-3">

                {[
                  {
                    icon: 'bi-people',
                    title: 'Direct Connections',
                    text: 'Bring agricultural producers and buyers closer together.'
                  },
                  {
                    icon: 'bi-shop',
                    title: 'Multiple Market Categories',
                    text: 'Explore fresh produce and farming supplies in one place.'
                  },
                  {
                    icon: 'bi-truck',
                    title: 'Flexible Delivery',
                    text: 'Support seller-arranged and platform-coordinated delivery.'
                  },
                  {
                    icon: 'bi-credit-card',
                    title: 'Convenient Payments',
                    text: 'Designed to support integrated payment options.'
                  }
                ].map(item => (
                  <div className="col-md-6" key={item.title}>

                    <div
                      className="h-100 p-4 rounded-4 border bg-white shadow-sm"
                    >

                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center mb-3"
                        style={{
                          width: '50px',
                          height: '50px',
                          backgroundColor: '#eaf5ec',
                          color: '#176b42'
                        }}
                      >
                        <i className={`bi ${item.icon} fs-3`}></i>
                      </div>

                      <h5 className="fw-bold" style={{ color: '#103d29' }}>
                        {item.title}
                      </h5>

                      <p className="text-secondary small mb-0 lh-lg">
                        {item.text}
                      </p>

                    </div>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-5" style={{ backgroundColor: '#f6faf6' }}>
        <div className="container py-4">

          <div className="text-center mb-5">

            <span
              className="small fw-bold"
              style={{ color: '#219653', letterSpacing: '2px' }}
            >
              SIMPLE & CONVENIENT
            </span>

            <h2 className="fw-bold mt-2" style={{ color: '#103d29' }}>
              How AgriLink Works
            </h2>

            <p className="text-secondary">
              Four simple steps to get started with agricultural trading.
            </p>

          </div>

          <div className="row g-4">

            {steps.map((step, index) => (
              <div className="col-sm-6 col-lg-3" key={step.title}>

                <div className="card border-0 shadow-sm h-100 p-4 text-center" style={{ borderRadius: '16px' }}>

                  <div
                    className="position-relative rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                    style={{
                      width: '75px',
                      height: '75px',
                      backgroundColor: '#e5f4e9',
                      color: '#176b42'
                    }}
                  >
                    <i className={`bi ${step.icon} fs-2`}></i>

                    <span
                      className="position-absolute top-0 end-0 badge rounded-pill"
                      style={{
                        backgroundColor: '#176b42',
                        color: 'white'
                      }}
                    >
                      {index + 1}
                    </span>

                  </div>

                  <small className="fw-bold mb-2" style={{ color: '#219653' }}>
                    STEP 0{index + 1}
                  </small>

                  <h5 className="fw-bold mb-3" style={{ color: '#103d29' }}>
                    {step.title}
                  </h5>

                  <p className="text-secondary small lh-lg mb-0">
                    {step.text}
                  </p>

                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-5">
        <div className="container py-3">

          <div
            className="text-center text-white p-4 p-md-5 shadow"
            style={{
              background: 'linear-gradient(120deg, #103d29, #176b42)',
              borderRadius: '24px'
            }}
          >

            <div className="mb-3">
              <i className="bi bi-flower1 display-4" style={{ color: '#9ee6b3' }}></i>
            </div>

            <span
              className="small fw-bold"
              style={{ color: '#a8e7ba', letterSpacing: '2px' }}
            >
              GROW WITH AGRILINK
            </span>

            <h2 className="display-6 fw-bold mt-3 mb-3">
              Your Next Agricultural Opportunity Starts Here.
            </h2>

            <p className="mx-auto mb-4 lh-lg" style={{ maxWidth: '650px', color: '#d5e8db' }}>
              Whether you grow produce, source agricultural products or
              supply farming inputs, AgriLink brings opportunities closer
              to your business.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3">

              <Link
                to="/register"
                className="btn btn-lg px-4 py-3 fw-semibold"
                style={{
                  backgroundColor: '#ffffff',
                  color: '#176b42',
                  borderRadius: '9px'
                }}
              >
                Join AgriLink Today
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>

              <Link
                to="/marketplace"
                className="btn btn-lg px-4 py-3 fw-semibold text-white"
                style={{
                  border: '1px solid #ffffff',
                  borderRadius: '9px'
                }}
              >
                Browse Marketplace
              </Link>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
