
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function MyProduce() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Fresh Red Tomatoes',
      category: 'Vegetables',
      price: 80,
      unit: 'kg',
      quantity: 500,
      location: 'Kiambu',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400',
    },
    {
      id: 2,
      name: 'Fresh Carrots',
      category: 'Vegetables',
      price: 60,
      unit: 'kg',
      quantity: 300,
      location: 'Nakuru',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400',
    },
    {
      id: 3,
      name: 'Irish Potatoes',
      category: 'Tubers',
      price: 70,
      unit: 'kg',
      quantity: 800,
      location: 'Meru',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400',
    },
    {
      id: 4,
      name: 'Green Cabbages',
      category: 'Vegetables',
      price: 45,
      unit: 'piece',
      quantity: 0,
      location: 'Nyeri',
      status: 'Out of Stock',
      image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400',
    },
    {
      id: 5,
      name: 'Fresh Bananas',
      category: 'Fruits',
      price: 100,
      unit: 'bunch',
      quantity: 150,
      location: 'Kisii',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
    },
    {
      id: 6,
      name: 'Dry Maize',
      category: 'Grains',
      price: 75,
      unit: 'kg',
      quantity: 0,
      location: 'Uasin Gishu',
      status: 'Out of Stock',
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400',
    },
  ]);

  const categories = ['All', 'Vegetables', 'Fruits', 'Tubers', 'Grains'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this produce listing?'
    );

    if (confirmDelete) {
      setProducts(products.filter((product) => product.id !== id));
    }
  };

  const availableCount = products.filter(
    (product) => product.status === 'Available'
  ).length;

  const outOfStockCount = products.filter(
    (product) => product.status === 'Out of Stock'
  ).length;

  return (
    <div>

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">My Produce</h3>
          <p className="text-muted mb-0">
            Manage your agricultural products and listings.
          </p>
        </div>

        <Link
          to="/farmer/produce/add"
          className="btn btn-success mt-3 mt-md-0"
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add New Produce
        </Link>
      </div>

      {/* STATISTICS */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted mb-1">Total Listings</p>
                  <h3 className="fw-bold">{products.length}</h3>
                </div>
                <i className="bi bi-basket fs-2 text-success"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted mb-1">Available</p>
                  <h3 className="fw-bold text-success">{availableCount}</h3>
                </div>
                <i className="bi bi-check-circle fs-2 text-success"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted mb-1">Out of Stock</p>
                  <h3 className="fw-bold text-danger">{outOfStockCount}</h3>
                </div>
                <i className="bi bi-exclamation-circle fs-2 text-danger"></i>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-md-7">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search produce or location..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-5">
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === 'All' ? 'All Categories' : item}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* PRODUCT TABLE */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-3 p-md-4">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Produce Listings</h5>
            <span className="text-muted small">
              {filteredProducts.length} products found
            </span>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">

              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>

                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          width="50"
                          height="50"
                          className="rounded object-fit-cover"
                        />

                        <span className="fw-semibold">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td>{product.category}</td>

                    <td className="fw-semibold">
                      KES {product.price}/{product.unit}
                    </td>

                    <td>{product.quantity}</td>

                    <td>
                      <i className="bi bi-geo-alt text-success me-1"></i>
                      {product.location}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          product.status === 'Available'
                            ? 'bg-success-subtle text-success'
                            : 'bg-danger-subtle text-danger'
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex gap-2">

                        <Link
                          to={`/farmer/produce/edit/${product.id}`}
                          className="btn btn-sm btn-outline-primary"
                          title="Edit"
                        >
                          <i className="bi bi-pencil"></i>
                        </Link>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => deleteProduct(product.id)}
                          title="Delete"
                        >
                          <i className="bi bi-trash"></i>
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center py-5">
                      <i className="bi bi-basket fs-1 text-muted"></i>
                      <p className="text-muted mt-2 mb-0">
                        No produce listings found.
                      </p>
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

export default MyProduce;
