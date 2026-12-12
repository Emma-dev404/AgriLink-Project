
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: 'What is AgriLink?',
    answer:
      'AgriLink is an agricultural marketplace designed to connect farmers, buyers, cooperatives and agricultural suppliers through one digital platform.',
  },
  {
    question: 'How can I sell my agricultural products?',
    answer:
      'You can create an account, register as a seller and use the seller portal to publish your agricultural products and manage your listings.',
  },
  {
    question: 'Can I purchase farming inputs through AgriLink?',
    answer:
      'Yes. The marketplace is designed to support both agricultural produce and farming inputs such as fertilizers, seeds and farm tools.',
  },
  {
    question: 'Does AgriLink support delivery?',
    answer:
      'AgriLink is designed to support both seller-arranged delivery and platform-coordinated delivery, depending on the order arrangement.',
  },
  {
    question: 'How can I get help with an order?',
    answer:
      'You can contact the AgriLink support team through this page. Include your inquiry details so the team can understand your concern.',
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    inquiryType: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demonstration only. Connect this form to the Django REST API later.
    setSubmitted(true);

    setFormData({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      inquiryType: 'General Inquiry',
      message: '',
    });
  };

  return (
    <div style={{ backgroundColor: '#f8faf7', color: '#173b27' }}>

      {/* HERO SECTION */}
      <section
        className="py-5"
        style={{
          background: 'linear-gradient(120deg, #edf6ed, #ffffff)',
        }}
      >
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <span
                className="badge rounded-pill px-3 py-2 mb-4"
                style={{ backgroundColor: '#dceedd', color: '#176b42' }}
              >
                <i className="bi bi-chat-dots-fill me-2"></i>
                GET IN TOUCH
              </span>

              <h1
                className="display-3 fw-bold mb-4"
                style={{ lineHeight: 1.1, letterSpacing: '-2px' }}
              >
                We'd love to
                <span style={{ color: '#238451' }}> hear from you.</span>
              </h1>

              <p className="fs-5 text-secondary mb-4" style={{ lineHeight: 1.8 }}>
                Have a question, need assistance or want to explore
                opportunities with AgriLink? Our team would love to hear
                what you have to say.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a
                  href="#contact-form"
                  className="btn btn-lg rounded-pill px-4 text-white"
                  style={{ backgroundColor: '#176b42' }}
                >
                  Send a Message
                  <i className="bi bi-arrow-down ms-2"></i>
                </a>

                <a
                  href="#contact-faq"
                  className="btn btn-lg btn-outline-success rounded-pill px-4"
                >
                  View FAQs
                </a>
              </div>

              <div className="d-flex align-items-center gap-3 mt-4">
                <i className="bi bi-heart-fill text-success"></i>
                <span className="text-secondary small">
                  Building stronger agricultural connections, together.
                </span>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200"
                  alt="Farmer working in a green agricultural field"
                  className="img-fluid rounded-5 shadow"
                  style={{
                    width: '100%',
                    height: '440px',
                    objectFit: 'cover',
                  }}
                />

                <div
                  className="position-absolute bottom-0 start-0 m-3 m-md-4 bg-white rounded-4 shadow p-3 p-md-4"
                  style={{ maxWidth: '270px' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: '#eaf5ec',
                        color: '#176b42',
                      }}
                    >
                      <i className="bi bi-headset fs-4"></i>
                    </div>

                    <div>
                      <h6 className="fw-bold mb-1">We're Listening</h6>
                      <small className="text-secondary">
                        Your feedback matters to us.
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT OPTIONS */}
      <section className="py-5">
        <div className="container py-lg-4">

          <div className="text-center mb-5">
            <span className="text-success fw-bold small text-uppercase">
              CONTACT INFORMATION
            </span>
            <h2 className="display-6 fw-bold mt-3">
              How can we help you?
            </h2>
            <p className="text-secondary fs-5">
              Choose the most convenient way to reach us.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="bg-white rounded-4 border shadow-sm p-4 h-100">
                <div
                  className="rounded-4 d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '58px',
                    height: '58px',
                    backgroundColor: '#eaf5ec',
                    color: '#176b42',
                  }}
                >
                  <i className="bi bi-envelope fs-3"></i>
                </div>

                <h5 className="fw-bold">Email Us</h5>
                <p className="text-secondary">
                  Send us your questions, feedback and inquiries.
                </p>

                <a
                  href="mailto:support@agrilink.co.ke"
                  className="fw-semibold text-decoration-none"
                  style={{ color: '#176b42' }}
                >
                  support@agrilink.co.ke
                  <i className="bi bi-arrow-up-right ms-2"></i>
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-4 border shadow-sm p-4 h-100">
                <div
                  className="rounded-4 d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '58px',
                    height: '58px',
                    backgroundColor: '#eaf5ec',
                    color: '#176b42',
                  }}
                >
                  <i className="bi bi-telephone fs-3"></i>
                </div>

                <h5 className="fw-bold">Call Our Team</h5>
                <p className="text-secondary">
                  Speak to our support team when telephone support becomes available.
                </p>

                <span className="text-secondary small">
                  Contact number to be configured
                </span>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-4 border shadow-sm p-4 h-100">
                <div
                  className="rounded-4 d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '58px',
                    height: '58px',
                    backgroundColor: '#eaf5ec',
                    color: '#176b42',
                  }}
                >
                  <i className="bi bi-headset fs-3"></i>
                </div>

                <h5 className="fw-bold">Customer Support</h5>
                <p className="text-secondary">
                  Need help navigating the marketplace or managing an inquiry?
                </p>

                <a
                  href="#contact-form"
                  className="fw-semibold text-decoration-none"
                  style={{ color: '#176b42' }}
                >
                  Submit an inquiry
                  <i className="bi bi-arrow-right ms-2"></i>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT FORM AND SIDE PANEL */}
      <section className="py-5" id="contact-form">
        <div className="container py-lg-4">

          <div className="row g-4 align-items-stretch">

            {/* FORM */}
            <div className="col-lg-7">
              <div className="bg-white rounded-4 border shadow-sm p-4 p-lg-5 h-100">

                <span className="text-success fw-bold small text-uppercase">
                  SEND AN INQUIRY
                </span>

                <h2 className="fw-bold mt-3 mb-2">
                  Let's start a conversation.
                </h2>

                <p className="text-secondary mb-4">
                  Complete the form below and tell us how we can help.
                </p>

                {submitted && (
                  <div className="alert alert-success d-flex gap-3 align-items-start" role="status">
                    <i className="bi bi-check-circle-fill fs-4"></i>
                    <div>
                      <strong>Form completed successfully!</strong>
                      <p className="mb-0 small">
                        This is a frontend demonstration. Your message has
                        not yet been sent to the AgriLink support team.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">

                    <div className="col-md-6">
                      <label htmlFor="fullName" className="form-label fw-semibold small">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        className="form-control form-control-lg"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label fw-semibold small">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control form-control-lg"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone" className="form-label fw-semibold small">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-control form-control-lg"
                        placeholder="e.g. 07XX XXX XXX"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="inquiryType" className="form-label fw-semibold small">
                        Inquiry Type *
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        className="form-select form-select-lg"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        required
                      >
                        <option>General Inquiry</option>
                        <option>Buyer Support</option>
                        <option>Seller Support</option>
                        <option>Product Listings</option>
                        <option>Orders and Payments</option>
                        <option>Delivery Assistance</option>
                        <option>Technical Support</option>
                        <option>Partnerships</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label htmlFor="subject" className="form-label fw-semibold small">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className="form-control form-control-lg"
                        placeholder="What is your message about?"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label fw-semibold small">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-control"
                        rows="6"
                        placeholder="Tell us more about your inquiry..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <div
                        className="rounded-3 p-3 small"
                        style={{ backgroundColor: '#edf6ed', color: '#42644d' }}
                      >
                        <i className="bi bi-shield-lock-fill me-2"></i>
                        Your contact information should be handled securely
                        and used to respond to your inquiry.
                      </div>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-lg w-100 rounded-3 text-white"
                        style={{ backgroundColor: '#176b42' }}
                      >
                        Send Message
                        <i className="bi bi-send-fill ms-2"></i>
                      </button>
                    </div>

                  </div>
                </form>

              </div>
            </div>

            {/* SIDE INFORMATION */}
            <div className="col-lg-5">
              <div
                className="rounded-4 p-4 p-lg-5 h-100 text-white"
                style={{
                  background: 'linear-gradient(145deg, #103d29, #176b42)',
                }}
              >
                <span className="small fw-semibold text-uppercase"
                  style={{ color: '#b9dfc0' }}>
                  CONNECT WITH AGRILINK
                </span>

                <h2 className="fw-bold mt-3 mb-3">
                  Better connections begin with a conversation.
                </h2>

                <p className="mb-5" style={{ color: '#dcebe0', lineHeight: 1.8 }}>
                  We are building a marketplace that brings agricultural
                  communities closer and makes it easier to discover
                  opportunities.
                </p>

                <div className="d-flex gap-3 mb-4">
                  <i className="bi bi-people-fill fs-3" style={{ color: '#b9dfc0' }}></i>
                  <div>
                    <h6 className="fw-bold mb-1">Farmers and Cooperatives</h6>
                    <p className="small mb-0" style={{ color: '#dcebe0' }}>
                      Get support with showcasing your products and connecting with buyers.
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3 mb-4">
                  <i className="bi bi-basket-fill fs-3" style={{ color: '#b9dfc0' }}></i>
                  <div>
                    <h6 className="fw-bold mb-1">Buyers and Businesses</h6>
                    <p className="small mb-0" style={{ color: '#dcebe0' }}>
                      Find help discovering agricultural produce and available suppliers.
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3 mb-4">
                  <i className="bi bi-box-seam-fill fs-3" style={{ color: '#b9dfc0' }}></i>
                  <div>
                    <h6 className="fw-bold mb-1">Agricultural Suppliers</h6>
                    <p className="small mb-0" style={{ color: '#dcebe0' }}>
                      Learn how to showcase farming inputs and connect with buyers.
                    </p>
                  </div>
                </div>

                <div
                  className="rounded-4 p-3 mt-5"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                >
                  <i className="bi bi-lightbulb-fill fs-4 mb-2 d-block"
                    style={{ color: '#b9dfc0' }}></i>
                  <p className="small mb-0" style={{ color: '#e5f2e7' }}>
                    Have an idea that could improve agricultural trade?
                    We'd love to hear about it.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-5" id="contact-faq">
        <div className="container py-lg-4">

          <div className="text-center mb-5">
            <span className="text-success fw-bold small text-uppercase">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="display-6 fw-bold mt-3">
              Got questions? We've got answers.
            </h2>
            <p className="text-secondary fs-5">
              Learn more about using the AgriLink marketplace.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-9">

              <div className="accordion" id="contactAccordion">
                {faqs.map((faq, index) => (
                  <div className="accordion-item border-0 rounded-3 shadow-sm mb-3 overflow-hidden"
                    key={index}>

                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button fw-semibold ${index !== 0 ? 'collapsed' : ''}`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#faq${index}`}
                        aria-expanded={index === 0 ? 'true' : 'false'}
                        aria-controls={`faq${index}`}
                      >
                        {faq.question}
                      </button>
                    </h2>

                    <div
                      id={`faq${index}`}
                      className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                      data-bs-parent="#contactAccordion"
                    >
                      <div className="accordion-body text-secondary"
                        style={{ lineHeight: 1.8 }}>
                        {faq.answer}
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-5">
        <div className="container pb-lg-4">
          <div
            className="rounded-5 text-center text-white px-4 py-5 px-lg-5"
            style={{
              background: 'linear-gradient(120deg, #103d29, #176b42)',
            }}
          >
            <span className="badge rounded-pill px-3 py-2 mb-3"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
              JOIN OUR COMMUNITY
            </span>

            <h2 className="display-5 fw-bold mb-3">
              Let's grow opportunities together.
            </h2>

            <p className="fs-5 mx-auto mb-4"
              style={{ color: '#dcebe0', maxWidth: '650px' }}>
              Become part of a connected agricultural marketplace
              and discover new opportunities with AgriLink.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link
                to="/register"
                className="btn btn-light btn-lg rounded-pill px-4 fw-semibold"
                style={{ color: '#176b42' }}
              >
                Join AgriLink
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>

              <Link
                to="/marketplace"
                className="btn btn-outline-light btn-lg rounded-pill px-4"
              >
                Explore Marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
