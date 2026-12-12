
import React from 'react';
import { Link } from 'react-router-dom';

const values = [
  {
    icon: 'bi-shield-check',
    title: 'Trust & Transparency',
    description: 'We encourage transparent product information, fair trading practices and reliable connections between agricultural businesses.'
  },
  {
    icon: 'bi-people',
    title: 'Community',
    description: 'We believe in building stronger agricultural communities by connecting farmers, buyers and suppliers.'
  },
  {
    icon: 'bi-lightbulb',
    title: 'Innovation',
    description: 'We use digital technology to simplify agricultural trading and create more accessible market opportunities.'
  },
  {
    icon: 'bi-graph-up-arrow',
    title: 'Growth',
    description: 'We support agricultural businesses in reaching more customers, improving visibility and expanding their opportunities.'
  }
];

const audiences = [
  {
    icon: 'bi-flower1',
    title: 'Farmers',
    description: 'We help farmers showcase their produce, reach more buyers and manage their sales through a digital marketplace.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700'
  },
  {
    icon: 'bi-shop',
    title: 'Buyers',
    description: 'We make it easier for wholesalers, retailers, hotels and other businesses to discover products and source agricultural supplies.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700'
  },
  {
    icon: 'bi-box-seam',
    title: 'Agricultural Suppliers',
    description: 'We provide suppliers with an opportunity to market farming inputs, equipment and other agricultural products.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700'
  }
];

const benefits = [
  {
    icon: 'bi-shop',
    title: 'A Unified Marketplace',
    description: 'Discover agricultural produce and farming inputs in one place.'
  },
  {
    icon: 'bi-credit-card',
    title: 'Convenient Payments',
    description: 'Support integrated online payment options for transactions.'
  },
  {
    icon: 'bi-truck',
    title: 'Flexible Deliveries',
    description: 'Choose seller-arranged or platform-coordinated delivery.'
  },
  {
    icon: 'bi-chat-dots',
    title: 'Better Communication',
    description: 'Connect with farmers, buyers and agricultural suppliers.'
  }
];

function About() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="py-5"
        style={{
          background: 'linear-gradient(120deg, #f0f8f1, #ffffff 65%, #e5f3e8)'
        }}
      >
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span
                className="badge rounded-pill px-3 py-2 mb-4"
                style={{ backgroundColor: '#dcefe1', color: '#176b42' }}
              >
                <i className="bi bi-leaf-fill me-2"></i>
                GET TO KNOW AGRILINK
              </span>

              <h1
                className="display-3 fw-bold mb-4"
                style={{
                  color: '#103d29',
                  lineHeight: '1.15',
                  letterSpacing: '-1.5px'
                }}
              >
                Bringing Agriculture
                <span style={{ color: '#219653' }}>
                  {' '}Closer to Opportunity.
                </span>
              </h1>

              <p className="fs-5 lh-lg mb-4" style={{ color: '#647568' }}>
                We are building a smarter agricultural marketplace
                that connects farmers, buyers and agricultural
                suppliers, making it easier to trade, grow and succeed.
              </p>

              <div className="d-flex flex-wrap gap-3">

                <Link
                  to="/marketplace"
                  className="btn btn-lg text-white fw-semibold px-4 py-3"
                  style={{ backgroundColor: '#176b42', borderRadius: '10px' }}
                >
                  Explore Marketplace
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

                <Link
                  to="/contact"
                  className="btn btn-lg fw-semibold px-4 py-3"
                  style={{
                    color: '#176b42',
                    border: '1px solid #176b42',
                    borderRadius: '10px'
                  }}
                >
                  Get in Touch
                </Link>

              </div>
            </div>

            <div className="col-lg-6">

              <div className="position-relative">

                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                  alt="Beautiful agricultural farmland"
                  className="img-fluid w-100 shadow-lg"
                  style={{
                    height: '450px',
                    objectFit: 'cover',
                    borderRadius: '24px'
                  }}
                />

                <div
                  className="position-absolute bottom-0 start-0 bg-white shadow-lg rounded-4 p-3 m-3"
                  style={{ maxWidth: '290px' }}
                >
                  <div className="d-flex align-items-center gap-3">

                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: '50px',
                        height: '50px',
                        backgroundColor: '#e5f4e9',
                        color: '#176b42'
                      }}
                    >
                      <i className="bi bi-flower1 fs-2"></i>
                    </div>

                    <div>
                      <h6 className="fw-bold mb-1" style={{ color: '#103d29' }}>
                        Growing Together
                      </h6>
                      <small className="text-secondary">
                        Connecting agricultural communities
                      </small>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-5">
        <div className="container py-4">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="position-relative">

                <img
                  src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1000"
                  alt="Farmer working in an agricultural field"
                  className="img-fluid w-100 shadow"
                  style={{
                    height: '430px',
                    objectFit: 'cover',
                    borderRadius: '20px'
                  }}
                />

                <div
                  className="position-absolute bottom-0 start-0 m-3 p-3 rounded-3 text-white fw-semibold shadow"
                  style={{ backgroundColor: '#176b42' }}
                >
                  <i className="bi bi-heart-fill me-2"></i>
                  Built around agriculture
                </div>

              </div>
            </div>

            <div className="col-lg-6">

              <span className="small fw-bold" style={{ color: '#219653', letterSpacing: '2px' }}>
                WHO WE ARE
              </span>

              <h2 className="display-6 fw-bold mt-3 mb-4" style={{ color: '#103d29' }}>
                More Than a Marketplace.
                <span style={{ color: '#219653' }}> A Connection That Matters.</span>
              </h2>

              <p className="text-secondary lh-lg">
                AgriLink is a digital agricultural marketplace designed
                to bring together the people and businesses that make
                agriculture possible.
              </p>

              <p className="text-secondary lh-lg">
                Our platform creates a shared space where farmers can
                advertise agricultural produce, buyers can discover
                products and suppliers can reach customers looking
                for farming inputs.
              </p>

              <p className="text-secondary lh-lg mb-4">
                By bringing these participants together, AgriLink aims
                to simplify agricultural trade and create better
                opportunities throughout the agricultural supply chain.
              </p>

              <Link
                to="/marketplace"
                className="text-decoration-none fw-bold"
                style={{ color: '#176b42' }}
              >
                Discover our marketplace
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-5" style={{ backgroundColor: '#f4f9f5' }}>
        <div className="container py-4">

          <div className="row justify-content-center text-center">

            <div className="col-lg-9">

              <div
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                style={{
                  width: '70px',
                  height: '70px',
                  backgroundColor: '#dcefe1',
                  color: '#176b42'
                }}
              >
                <i className="bi bi-book-half fs-2"></i>
              </div>

              <span className="small fw-bold" style={{ color: '#219653', letterSpacing: '2px' }}>
                OUR STORY
              </span>

              <h2 className="display-6 fw-bold mt-3 mb-4" style={{ color: '#103d29' }}>
                Creating Better Connections
                <span style={{ color: '#219653' }}> Across Agriculture.</span>
              </h2>

              <p className="text-secondary lh-lg fs-5">
                Agricultural trade involves farmers, traders,
                wholesalers, retailers and agricultural suppliers.
                However, finding reliable business connections
                and coordinating transactions can be challenging.
              </p>

              <p className="text-secondary lh-lg">
                AgriLink was conceptualized to address this gap
                through a centralized digital platform. Our goal
                is to make agricultural products easier to discover,
                agricultural businesses easier to reach and
                transactions easier to coordinate.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGE AND SOLUTION */}
      <section className="py-5">
        <div className="container py-4">

          <div className="text-center mb-5">

            <span className="small fw-bold" style={{ color: '#219653', letterSpacing: '2px' }}>
              WHY AGRILINK
            </span>

            <h2 className="display-6 fw-bold mt-3" style={{ color: '#103d29' }}>
              Addressing Agricultural Trading Challenges
            </h2>

            <p className="text-secondary">
              Making agricultural trade more accessible, connected and convenient.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-lg-6">

              <div
                className="h-100 p-4 p-lg-5 rounded-4 border shadow-sm"
                style={{ backgroundColor: '#fffafa' }}
              >

                <div
                  className="rounded-3 d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '55px',
                    height: '55px',
                    backgroundColor: '#fce8e8',
                    color: '#c0392b'
                  }}
                >
                  <i className="bi bi-exclamation-circle fs-3"></i>
                </div>

                <h4 className="fw-bold mb-4" style={{ color: '#103d29' }}>
                  The Challenge
                </h4>

                <ul className="list-unstyled d-flex flex-column gap-3 mb-0">

                  {[
                    'Limited access to wider agricultural markets.',
                    'Difficulty identifying reliable buyers and sellers.',
                    'Limited visibility of available produce and prices.',
                    'Challenges coordinating orders and deliveries.',
                    'Difficulty reaching customers for farming inputs.'
                  ].map(item => (
                    <li className="d-flex gap-3" key={item}>
                      <i className="bi bi-x-circle-fill text-danger mt-1"></i>
                      <span className="text-secondary">{item}</span>
                    </li>
                  ))}

                </ul>
              </div>
            </div>

            <div className="col-lg-6">

              <div
                className="h-100 p-4 p-lg-5 rounded-4 shadow-sm"
                style={{
                  backgroundColor: '#eff8f0',
                  border: '1px solid #d8ebdc'
                }}
              >

                <div
                  className="rounded-3 d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '55px',
                    height: '55px',
                    backgroundColor: '#d8efdd',
                    color: '#176b42'
                  }}
                >
                  <i className="bi bi-check2-circle fs-3"></i>
                </div>

                <h4 className="fw-bold mb-4" style={{ color: '#103d29' }}>
                  The AgriLink Solution
                </h4>

                <ul className="list-unstyled d-flex flex-column gap-3 mb-0">

                  {[
                    'A centralized agricultural marketplace.',
                    'Direct connections between buyers and sellers.',
                    'Product listings with prices and availability.',
                    'Integrated ordering and payment functionality.',
                    'Flexible delivery coordination.'
                  ].map(item => (
                    <li className="d-flex gap-3" key={item}>
                      <i className="bi bi-check-circle-fill mt-1" style={{ color: '#219653' }}></i>
                      <span className="text-secondary">{item}</span>
                    </li>
                  ))}

                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="py-5" style={{ backgroundColor: '#103d29' }}>
        <div className="container py-4">

          <div className="text-center mb-5">
            <span className="small fw-bold" style={{ color: '#9ee6b3', letterSpacing: '2px' }}>
              OUR PURPOSE AND DIRECTION
            </span>

            <h2 className="text-white fw-bold mt-3">
              Mission & Vision
            </h2>
          </div>

          <div className="row g-4">

            <div className="col-md-6">

              <div
                className="h-100 p-4 p-lg-5 rounded-4"
                style={{ backgroundColor: '#1a5035' }}
              >

                <div
                  className="rounded-3 d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#2a7048',
                    color: '#ffffff'
                  }}
                >
                  <i className="bi bi-bullseye fs-2"></i>
                </div>

                <span className="small fw-bold" style={{ color: '#9ee6b3', letterSpacing: '2px' }}>
                  OUR MISSION
                </span>

                <h3 className="text-white fw-bold mt-3 mb-3">
                  Making Agricultural Trade More Accessible.
                </h3>

                <p className="mb-0 lh-lg" style={{ color: '#d1e5d6' }}>
                  To connect farmers, buyers and agricultural suppliers
                  through an accessible digital marketplace that
                  simplifies product discovery, transactions and
                  supply chain coordination.
                </p>

              </div>
            </div>

            <div className="col-md-6">

              <div
                className="h-100 p-4 p-lg-5 rounded-4"
                style={{ backgroundColor: '#1a5035' }}
              >

                <div
                  className="rounded-3 d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#2a7048',
                    color: '#ffffff'
                  }}
                >
                  <i className="bi bi-eye fs-2"></i>
                </div>

                <span className="small fw-bold" style={{ color: '#9ee6b3', letterSpacing: '2px' }}>
                  OUR VISION
                </span>

                <h3 className="text-white fw-bold mt-3 mb-3">
                  A More Connected Agricultural Future.
                </h3>

                <p className="mb-0 lh-lg" style={{ color: '#d1e5d6' }}>
                  To become a trusted digital marketplace that promotes
                  inclusive agricultural trade and creates better
                  business opportunities across the agricultural
                  value chain.
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-5">
        <div className="container py-4">

          <div className="text-center mb-5">

            <span className="small fw-bold" style={{ color: '#219653', letterSpacing: '2px' }}>
              WHAT WE BELIEVE IN
            </span>

            <h2 className="display-6 fw-bold mt-3" style={{ color: '#103d29' }}>
              Our Core Values
            </h2>

            <p className="text-secondary">
              The principles that guide our approach to agricultural trade.
            </p>

          </div>

          <div className="row g-4">

            {values.map(value => (
              <div className="col-sm-6 col-lg-3" key={value.title}>

                <div
                  className="card border-0 shadow-sm h-100 p-4"
                  style={{ borderRadius: '16px' }}
                >

                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center mb-4"
                    style={{
                      width: '58px',
                      height: '58px',
                      backgroundColor: '#eaf5ec',
                      color: '#176b42'
                    }}
                  >
                    <i className={`bi ${value.icon} fs-2`}></i>
                  </div>

                  <h5 className="fw-bold mb-3" style={{ color: '#103d29' }}>
                    {value.title}
                  </h5>

                  <p className="text-secondary small lh-lg mb-0">
                    {value.description}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="py-5" style={{ backgroundColor: '#f5f9f5' }}>
        <div className="container py-4">

          <div className="text-center mb-5">

            <span className="small fw-bold" style={{ color: '#219653', letterSpacing: '2px' }}>
              OUR COMMUNITY
            </span>

            <h2 className="display-6 fw-bold mt-3" style={{ color: '#103d29' }}>
              Who We Serve
            </h2>

            <p className="text-secondary">
              A marketplace designed for everyone in agriculture.
            </p>

          </div>

          <div className="row g-4">

            {audiences.map(audience => (
              <div className="col-md-6 col-lg-4" key={audience.title}>

                <div
                  className="card h-100 border-0 shadow-sm overflow-hidden"
                  style={{ borderRadius: '18px' }}
                >

                  <img
                    src={audience.image}
                    alt={audience.title}
                    className="card-img-top"
                    style={{
                      height: '225px',
                      objectFit: 'cover'
                    }}
                  />

                  <div className="card-body p-4">

                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: '52px',
                        height: '52px',
                        backgroundColor: '#eaf5ec',
                        color: '#176b42'
                      }}
                    >
                      <i className={`bi ${audience.icon} fs-3`}></i>
                    </div>

                    <h5 className="fw-bold mb-3" style={{ color: '#103d29' }}>
                      {audience.title}
                    </h5>

                    <p className="text-secondary lh-lg small">
                      {audience.description}
                    </p>

                    <Link
                      to="/register"
                      className="text-decoration-none fw-bold"
                      style={{ color: '#176b42' }}
                    >
                      Join AgriLink
                      <i className="bi bi-arrow-right ms-2"></i>
                    </Link>

                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* AGRILINK ADVANTAGE */}
      <section className="py-5">
        <div className="container py-4">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span className="small fw-bold" style={{ color: '#219653', letterSpacing: '2px' }}>
                THE AGRILINK ADVANTAGE
              </span>

              <h2 className="display-6 fw-bold mt-3 mb-3" style={{ color: '#103d29' }}>
                One Platform.
                <span style={{ color: '#219653' }}> Multiple Opportunities.</span>
              </h2>

              <p className="text-secondary lh-lg mb-4">
                AgriLink brings essential agricultural trading activities
                together, helping businesses manage their marketplace
                experience in one place.
              </p>

              <div className="d-flex flex-column gap-4">

                {benefits.map(benefit => (
                  <div className="d-flex gap-3 align-items-start" key={benefit.title}>

                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: '50px',
                        height: '50px',
                        backgroundColor: '#eaf5ec',
                        color: '#176b42'
                      }}
                    >
                      <i className={`bi ${benefit.icon} fs-4`}></i>
                    </div>

                    <div>
                      <h6 className="fw-bold mb-1" style={{ color: '#103d29' }}>
                        {benefit.title}
                      </h6>

                      <p className="text-secondary small mb-0">
                        {benefit.description}
                      </p>
                    </div>

                  </div>
                ))}

              </div>
            </div>

            <div className="col-lg-6">

              <img
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200"
                alt="Fresh agricultural produce"
                className="img-fluid w-100 shadow-lg"
                style={{
                  height: '480px',
                  objectFit: 'cover',
                  borderRadius: '22px'
                }}
              />

            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-5">
        <div className="container py-3">

          <div
            className="text-center text-white p-4 p-md-5 shadow"
            style={{
              background: 'linear-gradient(120deg, #103d29, #176b42)',
              borderRadius: '24px'
            }}
          >

            <i className="bi bi-flower1 display-4 mb-3 d-inline-block" style={{ color: '#9ee6b3' }}></i>

            <span
              className="d-block small fw-bold"
              style={{ color: '#a8e7ba', letterSpacing: '2px' }}
            >
              BE PART OF THE CHANGE
            </span>

            <h2 className="display-6 fw-bold mt-3 mb-3">
              Let's Grow Agriculture Together.
            </h2>

            <p className="mx-auto mb-4 lh-lg" style={{ maxWidth: '650px', color: '#d5e8db' }}>
              Join a digital agricultural marketplace that brings
              farmers, buyers and suppliers closer to new opportunities.
            </p>

            <div className="d-flex justify-content-center flex-wrap gap-3">

              <Link
                to="/register"
                className="btn btn-lg px-4 py-3 fw-semibold"
                style={{
                  backgroundColor: '#ffffff',
                  color: '#176b42',
                  borderRadius: '9px'
                }}
              >
                Create an Account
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
                Explore Marketplace
              </Link>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default About;
