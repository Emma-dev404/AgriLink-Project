
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SupplierProducts() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Organic Fertilizer',
      category: 'Fertilizers',
      price: 850,
      unit: 'Bag',
      stock: 120,
      status: 'Available',
      image: 'bi-flower2'
    },
    {
      id: 2,
      name: 'Hybrid Maize Seeds',
      category: 'Seeds',
      price: 1200,
      unit: 'Packet',
      stock: 75,
      status: 'Available',
      image: 'bi-flower1'
    },
    {
      id: 3,
      name: 'Drip Irrigation Kit',
      category: 'Equipment',
      price: 4500,
      unit: 'Set',
      stock: 8,
      status: 'Low Stock',
      image: 'bi-droplet'
    },
    {
      id: 4,
      name: 'Garden Hand Tools',
      category: 'Equipment',
      price: 1500,
      unit: 'Set',
      stock: 0,
      status: 'Out of Stock',
      image: 'bi-tools'
    },
    {
      id: 5,
      name: 'Organic Pesticide',
      category: 'Fertilizers',
      price: 950,
      unit: 'Litre',
      stock: 45,
      status: 'Available',
      image: 'bi-shield-check'
    },
    {
      id: 6,
      name: 'Tomato Seeds',
      category: 'Seeds',
      price: 500,
      unit: 'Packet',
      stock: 60,
      status: 'Available',
      image: 'bi-flower3'
    }
  ]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || product.category === category;

    const matchesStatus =
      status === 'All' || product.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const deleteProduct = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to remove this product?'
    );

    if (confirmed) {
      setProducts(products.filter((product) => product.id !== id));
    }
  };

  const getStatusClass = (productStatus) => {
    switch (productStatus) {
      case 'Available':
        return 'bg-success-subtle text-success';
      case 'Low Stock':
        return 'bg-warning-subtle text-warning-emphasis';
      case 'Out of Stock':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  return (
    <div>

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

        <div>
          <h3 className="fw-bold mb-1">My Products</h3>
          <p className="text-muted mb-0">
            Manage your agricultural supplies and product listings.
          </p>
        </div>

        <button
          className="btn btn-success mt-3 mt-md-0"
          onClick={() => navigate('/supplier/products/add')}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Add New Product
        </button>

      </div>

      {/* SUMMARY CARDS */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-1">Total Products</p>
              <h3 className="fw-bold mb-0">{products.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-1">Available Products</p>
              <h3 className="fw-bold text-success mb-0">
                {products.filter(p => p.status === 'Available').length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-muted mb-1">Low / Out of Stock</p>
              <h3 className="fw-bold text-danger mb-0">
                {products.filter(p => p.status !== 'Available').length}
              </h3>
            </div>
          </div>
        </div>

      </div>

      {/* FILTERS */}
      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body">

          <div className="row g-3">

            <div className="col-12 col-md-4">
              <label className="form-label fw-semibold">
                Search Products
              </label>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by product name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label fw-semibold">
                Category
              </label>

              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Seeds">Seeds</option>
                <option value="Fertilizers">Fertilizers</option>
                <option value="Equipment">Equipment</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label fw-semibold">
                Product Status
              </label>

              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

          </div>

        </div>

      </div>

      {/* PRODUCT TABLE */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Product Inventory</h5>
            <span className="text-muted small">
              {filteredProducts.length} products found
            </span>
          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredProducts.length > 0 ? (

                  filteredProducts.map((product) => (

                    <tr key={product.id}>

                      <td>
                        <div className="d-flex align-items-center gap-3">

                          <div className="bg-success-subtle text-success rounded-3 p-3">
                            <i className={`bi ${product.image} fs-4`}></i>
                          </div>

                          <span className="fw-semibold">
                            {product.name}
                          </span>

                        </div>
                      </td>

                      <td>{product.category}</td>

                      <td className="fw-semibold">
                        KES {product.price.toLocaleString()}
                        <small className="text-muted d-block">
                          per {product.unit}
                        </small>
                      </td>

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
                            title="Edit Product"
                            onClick={() => navigate(`/supplier/products/edit/${product.id}`)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            title="Delete Product"
                            onClick={() => deleteProduct(product.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted">
                      <i className="bi bi-box-seam fs-1 d-block mb-2"></i>
                      No products found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SupplierProducts;
