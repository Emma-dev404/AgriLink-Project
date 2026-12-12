
import React, { useState } from 'react';

function FarmProfile() {
  const [farm, setFarm] = useState({
    farmName: 'Green Valley Farm',
    ownerName: 'John Kamau',
    location: 'Kiambu County, Kenya',
    phone: '+254 712 345 678',
    email: 'greenvalley@example.com',
    farmSize: '5 Acres',
    farmingType: 'Mixed Farming',
    established: '2018',
    description: 'Green Valley Farm is dedicated to producing fresh, quality agricultural products using responsible and sustainable farming practices.',
    crops: 'Tomatoes, Carrots, Cabbages, Potatoes',
    farmingPractices: 'Sustainable Farming',
    organic: true
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFarm(previous => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }));

    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo only: profile changes remain in React state.
    setSaved(true);
  };

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Farm Profile</h3>
        <p className="text-muted mb-0">
          Manage your farm information and showcase your agricultural business.
        </p>
      </div>

      {/* FARM BANNER */}
      <div className="card border-0 shadow-sm overflow-hidden mb-4">
        <div
          className="bg-success text-white p-4 p-md-5"
          style={{
            backgroundImage: 'linear-gradient(120deg, #198754, #146c43)',
            minHeight: '180px'
          }}
        >
          <div className="d-flex flex-wrap align-items-center gap-4">
            <div
              className="rounded-circle bg-white text-success d-flex align-items-center justify-content-center shadow"
              style={{ width: '90px', height: '90px' }}
            >
              <i className="bi bi-flower1 display-4"></i>
            </div>

            <div>
              <h2 className="fw-bold mb-1">{farm.farmName}</h2>
              <p className="mb-2">
                <i className="bi bi-geo-alt me-2"></i>
                {farm.location}
              </p>
              <span className="badge bg-white text-success px-3 py-2">
                Farmer Account
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">

        {/* FARM INFORMATION */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-1">Farm Information</h5>
              <small className="text-muted">
                Update the details buyers see about your farm.
              </small>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Farm Name
                    </label>
                    <input
                      type="text"
                      name="farmName"
                      className="form-control"
                      value={farm.farmName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Farm Owner
                    </label>
                    <input
                      type="text"
                      name="ownerName"
                      className="form-control"
                      value={farm.ownerName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Farm Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      className="form-control"
                      value={farm.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Farm Size
                    </label>
                    <input
                      type="text"
                      name="farmSize"
                      className="form-control"
                      value={farm.farmSize}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      value={farm.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={farm.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Farming Type
                    </label>
                    <select
                      name="farmingType"
                      className="form-select"
                      value={farm.farmingType}
                      onChange={handleChange}
                    >
                      <option>Mixed Farming</option>
                      <option>Crop Farming</option>
                      <option>Livestock Farming</option>
                      <option>Horticulture</option>
                      <option>Poultry Farming</option>
                      <option>Organic Farming</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Year Established
                    </label>
                    <input
                      type="number"
                      name="established"
                      className="form-control"
                      min="1900"
                      max="2100"
                      value={farm.established}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Main Produce
                    </label>
                    <input
                      type="text"
                      name="crops"
                      className="form-control"
                      value={farm.crops}
                      onChange={handleChange}
                      placeholder="E.g. Tomatoes, maize, carrots"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Farming Practices
                    </label>
                    <select
                      name="farmingPractices"
                      className="form-select"
                      value={farm.farmingPractices}
                      onChange={handleChange}
                    >
                      <option>Sustainable Farming</option>
                      <option>Conventional Farming</option>
                      <option>Organic Farming</option>
                      <option>Integrated Farming</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      About Your Farm
                    </label>
                    <textarea
                      name="description"
                      className="form-control"
                      rows="4"
                      value={farm.description}
                      onChange={handleChange}
                      placeholder="Tell buyers about your farm..."
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="organic"
                        name="organic"
                        checked={farm.organic}
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="organic">
                        My farm follows organic farming practices.
                      </label>
                    </div>
                  </div>

                </div>

                {saved && (
                  <div className="alert alert-success mt-4 mb-0">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Farm profile updated successfully in this demonstration.
                  </div>
                )}

                <div className="d-flex justify-content-end mt-4">
                  <button type="submit" className="btn btn-success px-4">
                    <i className="bi bi-check-circle me-2"></i>
                    Save Farm Profile
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>

        {/* FARM OVERVIEW */}
        <div className="col-lg-4">

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Farm Overview</h5>

              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="bg-success-subtle text-success rounded p-3">
                  <i className="bi bi-calendar-check fs-4"></i>
                </div>
                <div>
                  <small className="text-muted">Established</small>
                  <h6 className="fw-bold mb-0">{farm.established}</h6>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="bg-primary-subtle text-primary rounded p-3">
                  <i className="bi bi-rulers fs-4"></i>
                </div>
                <div>
                  <small className="text-muted">Farm Size</small>
                  <h6 className="fw-bold mb-0">{farm.farmSize}</h6>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="bg-warning-subtle text-warning rounded p-3">
                  <i className="bi bi-flower2 fs-4"></i>
                </div>
                <div>
                  <small className="text-muted">Farming Type</small>
                  <h6 className="fw-bold mb-0">{farm.farmingType}</h6>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div className="bg-info-subtle text-info rounded p-3">
                  <i className="bi bi-leaf fs-4"></i>
                </div>
                <div>
                  <small className="text-muted">Organic Practices</small>
                  <h6 className="fw-bold mb-0">
                    {farm.organic ? 'Yes' : 'Not specified'}
                  </h6>
                </div>
              </div>

            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <i className="bi bi-lightbulb text-warning fs-2"></i>
              <h6 className="fw-bold mt-3">Grow Buyer Confidence</h6>
              <p className="text-muted small mb-0">
                Keep your farm information accurate and up to date.
                A detailed profile helps buyers understand your business
                and the produce you offer.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default FarmProfile;
