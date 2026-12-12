
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

function EditProduce() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    unit: 'Kilogram',
    quantity: '',
    location: '',
    minimumOrder: 1,
    harvestDate: '',
    organic: false,
  });

  const [image, setImage] = useState('');
  const [newImage, setNewImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const products = JSON.parse(
      localStorage.getItem('farmerProducts') || '[]'
    );

    const product = products.find(
      (item) => String(item.id) === String(id)
    );

    if (product) {
      setFormData({
        name: product.name || '',
        category: product.category || '',
        description: product.description || '',
        price: product.price || '',
        unit: product.unit || 'Kilogram',
        quantity: product.quantity ?? '',
        location: product.location || '',
        minimumOrder: product.minimumOrder || 1,
        harvestDate: product.harvestDate || '',
        organic: product.organic || false,
      });

      setImage(product.image || '');
    } else {
      setNotFound(true);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setNewImage(file);
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Product name is required.';
    if (!formData.category) newErrors.category = 'Select a category.';
    if (!formData.description.trim()) newErrors.description = 'Description is required.';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Enter a valid price.';
    if (!formData.quantity || Number(formData.quantity) <= 0) newErrors.quantity = 'Enter a valid quantity.';
    if (!formData.location.trim()) newErrors.location = 'Location is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const products = JSON.parse(
      localStorage.getItem('farmerProducts') || '[]'
    );

    const updatedProducts = products.map((product) =>
      String(product.id) === String(id)
        ? {
            ...product,
            ...formData,
            price: Number(formData.price),
            quantity: Number(formData.quantity),
            minimumOrder: Number(formData.minimumOrder || 1),
            image: newImage ? image : product.image,
            status: Number(formData.quantity) > 0
              ? 'Available'
              : 'Out of Stock',
          }
        : product
    );

    localStorage.setItem(
      'farmerProducts',
      JSON.stringify(updatedProducts)
    );

    alert('Produce updated successfully!');

    navigate('/farmer/produce');
  };

  if (notFound) {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-body text-center p-5">
          <i className="bi bi-exclamation-circle display-4 text-warning"></i>
          <h4 className="fw-bold mt-3">Product Not Found</h4>
          <p className="text-muted">
            The produce listing you're trying to edit does not exist
            in your saved listings.
          </p>
          <Link to="/farmer/produce" className="btn btn-success">
            Back to My Produce
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Edit Produce</h3>
          <p className="text-muted mb-0">
            Update your agricultural product listing.
          </p>
        </div>

        <Link to="/farmer/produce" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i>
          Back to Produce
        </Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row g-4">

          {/* PRODUCT INFORMATION */}
          <div className="col-lg-8">

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-basket text-success me-2"></i>
                  Product Information
                </h5>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <div className="invalid-feedback">{errors.name}</div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Category *</label>
                  <select
                    name="category"
                    className={`form-select ${errors.category ? 'is-invalid' : ''}`}
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Select category</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Grains">Grains</option>
                    <option value="Tubers">Tubers</option>
                    <option value="Dairy">Dairy Products</option>
                    <option value="Poultry">Poultry</option>
                    <option value="Livestock">Livestock</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="invalid-feedback">{errors.category}</div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description *</label>
                  <textarea
                    name="description"
                    rows="5"
                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                    value={formData.description}
                    onChange={handleChange}
                  ></textarea>
                  <div className="invalid-feedback">{errors.description}</div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Product Image</label>

                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={handleImageChange}
                  />

                  {image && (
                    <div className="mt-3">
                      <img
                        src={image}
                        alt="Product preview"
                        className="rounded border"
                        style={{
                          width: '180px',
                          height: '150px',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* PRICING */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-currency-exchange text-success me-2"></i>
                  Pricing and Quantity
                </h5>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Price (KES) *</label>
                    <input
                      type="number"
                      name="price"
                      min="0.01"
                      step="0.01"
                      className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                      value={formData.price}
                      onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.price}</div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Unit</label>
                    <select
                      name="unit"
                      className="form-select"
                      value={formData.unit}
                      onChange={handleChange}
                    >
                      <option value="Kilogram">Kilogram</option>
                      <option value="Bag">Bag</option>
                      <option value="Piece">Piece</option>
                      <option value="Litre">Litre</option>
                      <option value="Bunch">Bunch</option>
                      <option value="Crate">Crate</option>
                      <option value="Tray">Tray</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Available Quantity *</label>
                    <input
                      type="number"
                      name="quantity"
                      min="1"
                      className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                      value={formData.quantity}
                      onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.quantity}</div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Minimum Order</label>
                    <input
                      type="number"
                      name="minimumOrder"
                      min="1"
                      className="form-control"
                      value={formData.minimumOrder}
                      onChange={handleChange}
                    />
                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* LOCATION AND HARVEST */}
          <div className="col-lg-4">

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-3">
                  <i className="bi bi-geo-alt text-success me-2"></i>
                  Farm Location
                </h5>

                <label className="form-label fw-semibold">County / Location *</label>

                <input
                  type="text"
                  name="location"
                  className={`form-control ${errors.location ? 'is-invalid' : ''}`}
                  value={formData.location}
                  onChange={handleChange}
                />

                <div className="invalid-feedback">{errors.location}</div>

              </div>
            </div>

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-3">
                  <i className="bi bi-calendar-event text-success me-2"></i>
                  Harvest Information
                </h5>

                <label className="form-label fw-semibold">Harvest Date</label>

                <input
                  type="date"
                  name="harvestDate"
                  className="form-control"
                  value={formData.harvestDate}
                  onChange={handleChange}
                />

                <div className="form-check mt-4">
                  <input
                    type="checkbox"
                    name="organic"
                    id="organic"
                    className="form-check-input"
                    checked={formData.organic}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="organic">
                    Organically grown
                  </label>
                </div>

              </div>
            </div>

            {/* SAVE CHANGES */}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-3">Save Changes</h5>

                <p className="text-muted small">
                  Make sure all product details are accurate before saving.
                </p>

                <button type="submit" className="btn btn-success w-100 mb-2">
                  <i className="bi bi-check-circle me-2"></i>
                  Update Produce
                </button>

                <Link
                  to="/farmer/produce"
                  className="btn btn-outline-secondary w-100"
                >
                  Cancel
                </Link>

              </div>
            </div>

          </div>
        </div>
      </form>
    </div>
  );
}

export default EditProduce;
