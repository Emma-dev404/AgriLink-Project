
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddSupplierProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    unit: '',
    stock: '',
    location: '',
    image: null
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith('image/')) {
        setMessage('Please select a valid image file.');
        return;
      }

      setFormData({
        ...formData,
        image: file
      });

      setImagePreview(URL.createObjectURL(file));
      setMessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage('');

    if (
      !formData.name ||
      !formData.category ||
      !formData.description ||
      !formData.price ||
      !formData.unit ||
      !formData.stock ||
      !formData.location
    ) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (
      Number(formData.price) <= 0 ||
      Number(formData.stock) < 0
    ) {
      setMessage('Enter a valid price and stock quantity.');
      return;
    }

    setLoading(true);

    // Backend integration will be added later.
    setTimeout(() => {
      setLoading(false);
      setMessage('Product details validated successfully! Backend integration is pending.');
    }, 700);
  };

  return (
    <div>

      {/* HEADER */}
      <div className="mb-4">
        <button
          className="btn btn-link text-success text-decoration-none p-0 mb-3"
          onClick={() => navigate('/supplier/products')}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to My Products
        </button>

        <h3 className="fw-bold mb-1">Add New Product</h3>

        <p className="text-muted mb-0">
          Provide accurate information about the agricultural product you want to sell.
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="row g-4">

          {/* PRODUCT DETAILS */}
          <div className="col-12 col-lg-8">

            <div className="card border-0 shadow-sm mb-4">

              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-box-seam text-success me-2"></i>
                  Product Information
                </h5>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Product Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="e.g. Organic Fertilizer"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Product Category *
                  </label>

                  <select
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Seeds">Seeds</option>
                    <option value="Fertilizers">Fertilizers</option>
                    <option value="Equipment">Farm Equipment</option>
                    <option value="Tools">Farm Tools</option>
                    <option value="Pesticides">Pesticides</option>
                    <option value="Other">Other Agricultural Supplies</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Product Description *
                  </label>

                  <textarea
                    name="description"
                    className="form-control"
                    rows="5"
                    placeholder="Describe your product, its quality, features and benefits..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Price (KES) *
                    </label>

                    <input
                      type="number"
                      name="price"
                      className="form-control"
                      min="0.01"
                      step="0.01"
                      placeholder="Enter price"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Unit of Measurement *
                    </label>

                    <select
                      name="unit"
                      className="form-select"
                      value={formData.unit}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Unit</option>
                      <option value="Piece">Piece</option>
                      <option value="Kilogram">Kilogram</option>
                      <option value="Bag">Bag</option>
                      <option value="Packet">Packet</option>
                      <option value="Litre">Litre</option>
                      <option value="Set">Set</option>
                      <option value="Carton">Carton</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Available Stock *
                    </label>

                    <input
                      type="number"
                      name="stock"
                      className="form-control"
                      min="0"
                      placeholder="Enter quantity"
                      value={formData.stock}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Supplier Location *
                    </label>

                    <input
                      type="text"
                      name="location"
                      className="form-control"
                      placeholder="e.g. Nairobi, Kenya"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

              </div>

            </div>

            {/* PRODUCT IMAGE */}
            <div className="card border-0 shadow-sm">

              <div className="card-body p-4">

                <h5 className="fw-bold mb-3">
                  <i className="bi bi-image text-success me-2"></i>
                  Product Image
                </h5>

                <div className="border border-2 border-dashed rounded-3 p-4 text-center">

                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Product preview"
                      className="img-fluid rounded mb-3"
                      style={{
                        maxHeight: '220px',
                        objectFit: 'contain'
                      }}
                    />
                  ) : (
                    <i className="bi bi-cloud-arrow-up text-success display-3"></i>
                  )}

                  <p className="fw-semibold mb-1">
                    Upload Product Image
                  </p>

                  <p className="text-muted small">
                    Choose a clear image of your product.
                  </p>

                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleImageChange}
                  />

                </div>

              </div>

            </div>

          </div>

          {/* SIDE PANEL */}
          <div className="col-12 col-lg-4">

            <div className="card border-0 shadow-sm mb-4">

              <div className="card-body p-4">

                <h5 className="fw-bold mb-3">
                  Listing Guidelines
                </h5>

                <div className="d-flex gap-3 mb-3">
                  <i className="bi bi-check-circle-fill text-success"></i>
                  <small className="text-muted">
                    Use clear and accurate product names.
                  </small>
                </div>

                <div className="d-flex gap-3 mb-3">
                  <i className="bi bi-check-circle-fill text-success"></i>
                  <small className="text-muted">
                    Provide genuine product descriptions.
                  </small>
                </div>

                <div className="d-flex gap-3 mb-3">
                  <i className="bi bi-check-circle-fill text-success"></i>
                  <small className="text-muted">
                    Enter accurate prices and stock quantities.
                  </small>
                </div>

                <div className="d-flex gap-3">
                  <i className="bi bi-check-circle-fill text-success"></i>
                  <small className="text-muted">
                    Upload quality product photographs.
                  </small>
                </div>

              </div>

            </div>

            <div className="card border-0 shadow-sm bg-success-subtle">

              <div className="card-body p-4">

                <i className="bi bi-lightbulb fs-2 text-success"></i>

                <h6 className="fw-bold mt-2">
                  Supplier Tip
                </h6>

                <p className="text-muted small mb-0">
                  Detailed descriptions and accurate pricing help buyers make informed purchasing decisions.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* FORM FEEDBACK */}
        {message && (
          <div className="alert alert-info mt-4">
            {message}
          </div>
        )}

        {/* ACTION BUTTONS */}
        <div className="d-flex flex-wrap justify-content-end gap-3 mt-4">

          <button
            type="button"
            className="btn btn-outline-secondary px-4"
            onClick={() => navigate('/supplier/products')}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn btn-success px-4"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Validating...
              </>
            ) : (
              <>
                <i className="bi bi-plus-circle me-2"></i>
                Add Product
              </>
            )}
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddSupplierProduct;
