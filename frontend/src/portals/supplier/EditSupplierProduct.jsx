
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditSupplierProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const sampleProducts = {
    1: {
      name: 'Organic Fertilizer',
      category: 'Fertilizers',
      description: 'High-quality organic fertilizer suitable for improving soil fertility and supporting healthy crop growth.',
      price: '850',
      unit: 'Bag',
      stock: '120',
      location: 'Nairobi, Kenya'
    },
    2: {
      name: 'Hybrid Maize Seeds',
      category: 'Seeds',
      description: 'High-quality hybrid maize seeds suitable for reliable crop production.',
      price: '1200',
      unit: 'Packet',
      stock: '75',
      location: 'Nakuru, Kenya'
    },
    3: {
      name: 'Drip Irrigation Kit',
      category: 'Equipment',
      description: 'Efficient drip irrigation kit designed to support water conservation.',
      price: '4500',
      unit: 'Set',
      stock: '8',
      location: 'Kiambu, Kenya'
    },
    4: {
      name: 'Garden Hand Tools',
      category: 'Tools',
      description: 'Durable hand tools for everyday gardening and farming activities.',
      price: '1500',
      unit: 'Set',
      stock: '0',
      location: 'Nairobi, Kenya'
    },
    5: {
      name: 'Organic Pesticide',
      category: 'Pesticides',
      description: 'Agricultural pest control product for crop protection.',
      price: '950',
      unit: 'Litre',
      stock: '45',
      location: 'Meru, Kenya'
    },
    6: {
      name: 'Tomato Seeds',
      category: 'Seeds',
      description: 'Quality tomato seeds suitable for commercial and home farming.',
      price: '500',
      unit: 'Packet',
      stock: '60',
      location: 'Kisii, Kenya'
    }
  };

  const product = sampleProducts[id] || sampleProducts[1];

  const [formData, setFormData] = useState({
    ...product,
    image: null
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith('image/')) {
        setMessage('Please select a valid image file.');
        return;
      }

      setFormData((prev) => ({
        ...prev,
        image: file
      }));

      setImagePreview(URL.createObjectURL(file));
      setMessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.description.trim() ||
      !formData.price ||
      !formData.unit ||
      formData.stock === '' ||
      !formData.location.trim()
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

    // Backend update will be implemented later.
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
          type="button"
          className="btn btn-link text-success text-decoration-none p-0 mb-3"
          onClick={() => navigate('/supplier/products')}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to My Products
        </button>

        <h3 className="fw-bold mb-1">
          Edit Product
        </h3>

        <p className="text-muted mb-0">
          Update your product information and inventory details.
        </p>

      </div>

      <form onSubmit={handleSubmit}>

        <div className="row g-4">

          {/* MAIN FORM */}
          <div className="col-12 col-lg-8">

            <div className="card border-0 shadow-sm">

              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-pencil-square text-success me-2"></i>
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
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />

                  </div>

                </div>

              </div>

            </div>

            {/* IMAGE UPLOAD */}
            <div className="card border-0 shadow-sm mt-4">

              <div className="card-body p-4">

                <h5 className="fw-bold mb-3">
                  <i className="bi bi-image text-success me-2"></i>
                  Update Product Image
                </h5>

                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="New product preview"
                    className="img-fluid rounded mb-3"
                    style={{
                      maxHeight: '220px',
                      objectFit: 'contain'
                    }}
                  />
                )}

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                <small className="text-muted">
                  Upload a new image if you want to replace the existing one.
                </small>

              </div>

            </div>

          </div>

          {/* SIDE INFORMATION */}
          <div className="col-12 col-lg-4">

            <div className="card border-0 shadow-sm">

              <div className="card-body p-4">

                <h5 className="fw-bold mb-3">
                  Product Management
                </h5>

                <p className="text-muted small">
                  Keep your listings accurate to help buyers make informed purchasing decisions.
                </p>

                <hr />

                <div className="mb-3">
                  <small className="text-muted d-block">
                    Product Reference
                  </small>

                  <strong>SUP-PROD-{id}</strong>
                </div>

                <div className="mb-3">
                  <small className="text-muted d-block">
                    Current Stock
                  </small>

                  <strong>{formData.stock} {formData.unit}</strong>
                </div>

                <div>
                  <small className="text-muted d-block">
                    Current Price
                  </small>

                  <strong>
                    KES {Number(formData.price).toLocaleString()}
                  </strong>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* FEEDBACK */}
        {message && (
          <div className="alert alert-info mt-4">
            {message}
          </div>
        )}

        {/* BUTTONS */}
        <div className="d-flex justify-content-end gap-3 mt-4">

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
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-check-circle me-2"></i>
                Save Changes
              </>
            )}
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditSupplierProduct;
