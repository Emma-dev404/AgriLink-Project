
import React, { useState } from 'react';

function AdminProducts() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Fresh Red Tomatoes',
      seller: 'Green Valley Farm',
      category: 'Vegetables',
      price: 'KES 80',
      unit: 'Kg',
      stock: 500,
      location: 'Kiambu',
      status: 'Approved'
    },
    {
      id: 2,
      name: 'Organic Fertilizer',
      seller: 'Agro Supplies Ltd',
      category: 'Farm Inputs',
      price: 'KES 850',
      unit: 'Bag',
      stock: 120,
      location: 'Nairobi',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Yellow Maize',
      seller: 'Peter Otieno',
      category: 'Grains',
      price: 'KES 75',
      unit: 'Kg',
      stock: 800,
      location: 'Uasin Gishu',
      status: 'Approved'
    },
    {
      id: 4,
      name: 'Fresh Carrots',
      seller: 'Nakuru Fresh Farm',
      category: 'Vegetables',
      price: 'KES 60',
      unit: 'Kg',
      stock: 300,
      location: 'Nakuru',
      status: 'Pending'
    },
    {
      id: 5,
      name: 'Irrigation Equipment',
      seller: 'FarmTech Kenya',
      category: 'Farm Equipment',
      price: 'KES 12000',
      unit: 'Set',
      stock: 45,
      location: 'Nairobi',
      status: 'Rejected'
    },
    {
      id: 6,
      name: 'Irish Potatoes',
      seller: 'Meru Farmers Group',
      category: 'Vegetables',
      price: 'KES 70',
      unit: 'Kg',
      stock: 650,
      location: 'Meru',
      status: 'Approved'
    }
  ]);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.seller.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const updateStatus = (id, status) => {
    setProducts((previousProducts) =>
      previousProducts.map((product) =>
        product.id === id
          ? { ...product, status }
          : product
      )
    );

    setSelectedProduct((previousProduct) =>
      previousProduct && previousProduct.id === id
        ? { ...previousProduct, status }
        : previousProduct
    );
  };

  const deleteProduct = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to remove this product?'
    );

    if (!confirmed) return;

    setProducts((previousProducts) =>
      previousProducts.filter((product) => product.id !== id)
    );

    setSelectedProduct(null);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-success-subtle text-success-emphasis';
      case 'Pending':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'Rejected':
        return 'bg-danger-subtle text-danger-emphasis';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  const approved = products.filter(
    (product) => product.status === 'Approved'
  ).length;

  const pending = products.filter(
    (product) => product.status === 'Pending'
  ).length;

  const rejected = products.filter(
    (product) => product.status === 'Rejected'
  ).length;

  return (
    <div>

      {/* PAGE HEADING */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">
            Product Management
          </h3>
          <p className="text-muted mb-0">
            Review and manage products listed on the AgriLink marketplace.
          </p>
        </div>

        <button
          className="btn btn-outline-success mt-3 mt-md-0"
          onClick={() => window.print()}
        >
          <i className="bi bi-printer me-2"></i>
          Print Report
        </button>
      </div>

      {/* STATISTICS */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-muted mb-2">Approved Products</div>
              <h3 className="fw-bold text-success mb-0">{approved}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-muted mb-2">Pending Approval</div>
              <h3 className="fw-bold text-warning mb-0">{pending}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-muted mb-2">Rejected Products</div>
              <h3 className="fw-bold text-danger mb-0">{rejected}</h3>
            </div>
          </div>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3">
          <div className="row g-3">

            <div className="col-12 col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search product or seller..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-12 col-md-4">
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Grains">Grains</option>
                <option value="Farm Inputs">Farm Inputs</option>
                <option value="Farm Equipment">Farm Equipment</option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* PRODUCTS TABLE */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Marketplace Products</h5>
            <span className="text-muted small">
              {filteredProducts.length} products found
            </span>
          </div>

          <div className="table-responsive">
            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Seller</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>

                    <td>
                      <div className="fw-semibold">{product.name}</div>
                      <small className="text-muted">{product.location}</small>
                    </td>

                    <td>{product.seller}</td>
                    <td>{product.category}</td>
                    <td className="fw-semibold">{product.price}/{product.unit}</td>
                    <td>{product.stock}</td>

                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(product.status)}`}>
                        {product.status}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex gap-2">

                        <button
                          className="btn btn-sm btn-outline-primary"
                          title="View Product"
                          onClick={() => setSelectedProduct(product)}
                        >
                          <i className="bi bi-eye"></i>
                        </button>

                        {product.status === 'Pending' && (
                          <>
                            <button
                              className="btn btn-sm btn-outline-success"
                              title="Approve"
                              onClick={() => updateStatus(product.id, 'Approved')}
                            >
                              <i className="bi bi-check-lg"></i>
                            </button>

                            <button
                              className="btn btn-sm btn-outline-danger"
                              title="Reject"
                              onClick={() => updateStatus(product.id, 'Rejected')}
                            >
                              <i className="bi bi-x-lg"></i>
                            </button>
                          </>
                        )}

                        <button
                          className="btn btn-sm btn-outline-danger"
                          title="Remove Product"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">

              <div className="modal-header">
                <h5 className="modal-title fw-bold">Product Details</h5>
                <button
                  className="btn-close"
                  onClick={() => setSelectedProduct(null)}
                ></button>
              </div>

              <div className="modal-body">

                <div className="mb-3">
                  <small className="text-muted">Product Name</small>
                  <div className="fw-semibold">{selectedProduct.name}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Seller</small>
                  <div className="fw-semibold">{selectedProduct.seller}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Category</small>
                  <div className="fw-semibold">{selectedProduct.category}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Price</small>
                  <div className="fw-semibold">
                    {selectedProduct.price}/{selectedProduct.unit}
                  </div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Available Stock</small>
                  <div className="fw-semibold">{selectedProduct.stock}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Location</small>
                  <div className="fw-semibold">{selectedProduct.location}</div>
                </div>

                <div>
                  <small className="text-muted">Approval Status</small>
                  <div>
                    <span className={`badge rounded-pill px-3 py-2 ${getStatusClass(selectedProduct.status)}`}>
                      {selectedProduct.status}
                    </span>
                  </div>
                </div>

              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedProduct(null)}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminProducts;
