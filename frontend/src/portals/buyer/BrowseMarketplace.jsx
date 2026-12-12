
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

function BrowseMarketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Fresh Red Tomatoes',
      category: 'Vegetables',
      price: 80,
      unit: 'kg',
      location: 'Kiambu',
      farmer: 'Green Valley Farm',
      quantity: 500,
      organic: true,
      icon: 'bi-basket2',
      description: 'Fresh, carefully harvested red tomatoes.',
    },
    {
      id: 2,
      name: 'Fresh Carrots',
      category: 'Vegetables',
      price: 60,
      unit: 'kg',
      location: 'Nakuru',
      farmer: 'Nakuru Fresh Farm',
      quantity: 300,
      organic: true,
      icon: 'bi-flower1',
      description: 'Fresh and nutritious farm-grown carrots.',
    },
    {
      id: 3,
      name: 'Irish Potatoes',
      category: 'Tubers',
      price: 70,
      unit: 'kg',
      location: 'Meru',
      farmer: 'Meru Agricultural Farm',
      quantity: 800,
      organic: false,
      icon: 'bi-box-seam',
      description: 'Quality Irish potatoes suitable for different meals.',
    },
    {
      id: 4,
      name: 'Fresh Cabbages',
      category: 'Vegetables',
      price: 45,
      unit: 'piece',
      location: 'Nyeri',
      farmer: 'Nyeri Green Farm',
      quantity: 200,
      organic: true,
      icon: 'bi-flower2',
      description: 'Fresh green cabbages harvested from local farms.',
    },
    {
      id: 5,
      name: 'Ripe Bananas',
      category: 'Fruits',
      price: 100,
      unit: 'bunch',
      location: 'Kisii',
      farmer: 'Kisii Fruit Growers',
      quantity: 150,
      organic: false,
      icon: 'bi-apple',
      description: 'Naturally ripened sweet bananas.',
    },
    {
      id: 6,
      name: 'Dry Maize',
      category: 'Cereals',
      price: 75,
      unit: 'kg',
      location: 'Uasin Gishu',
      farmer: 'Highland Grain Farm',
      quantity: 1000,
      organic: false,
      icon: 'bi-basket',
      description: 'Clean, quality dry maize ready for sale.',
    },
    {
      id: 7,
      name: 'Fresh Green Beans',
      category: 'Vegetables',
      price: 90,
      unit: 'kg',
      location: 'Kirinyaga',
      farmer: 'Kirinyaga Fresh Produce',
      quantity: 250,
      organic: true,
      icon: 'bi-flower1',
      description: 'Freshly harvested green beans.',
    },
    {
      id: 8,
      name: 'Sweet Watermelons',
      category: 'Fruits',
      price: 250,
      unit: 'piece',
      location: 'Makueni',
      farmer: 'Makueni Fruit Farm',
      quantity: 100,
      organic: false,
      icon: 'bi-apple',
      description: 'Juicy and refreshing farm-grown watermelons.',
    },
    {
      id: 9,
      name: 'Organic Fertilizer',
      category: 'Farm Supplies',
      price: 850,
      unit: 'bag',
      location: 'Nairobi',
      farmer: 'Agri Inputs Suppliers',
      quantity: 80,
      organic: true,
      icon: 'bi-flower3',
      description: 'Organic fertilizer for improved soil health.',
    },
  ]);

  const [favorites, setFavorites] = useState([]);

  const categories = [
    'All',
    'Vegetables',
    'Fruits',
    'Tubers',
    'Cereals',
    'Farm Supplies',
  ];

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.farmer.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, searchTerm, selectedCategory, sortBy]);

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem('buyerCart') || '[]');

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      existingCart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem('buyerCart', JSON.stringify(existingCart));

    alert(`${product.name} added to your cart!`);
  };

  return (
    <div>

      {/* HEADER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Browse Marketplace</h3>
          <p className="text-muted mb-0">
            Discover fresh produce and quality agricultural supplies.
          </p>
        </div>

        <Link to="/buyer/cart" className="btn btn-success mt-3 mt-md-0">
          <i className="bi bi-cart3 me-2"></i>
          View Cart
        </Link>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">

          <div className="row g-3">
            <div className="col-lg-6">
              <label className="form-label fw-semibold">Search Products</label>

              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search products, farmers or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="col-lg-3">
              <label className="form-label fw-semibold">Category</label>

              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-lg-3">
              <label className="form-label fw-semibold">Sort By</label>

              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Product Name</option>
              </select>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 mt-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`btn btn-sm ${
                  selectedCategory === category
                    ? 'btn-success'
                    : 'btn-outline-success'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* RESULTS SUMMARY */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">
          Available Products
        </h5>

        <span className="text-muted small">
          {filteredProducts.length} products found
        </span>
      </div>

      {/* PRODUCT GRID */}
      <div className="row g-4">
        {filteredProducts.map((product) => (
          <div className="col-12 col-sm-6 col-xl-4" key={product.id}>
            <div className="card border-0 shadow-sm h-100">

              <div
                className="bg-success-subtle text-success d-flex justify-content-center align-items-center position-relative"
                style={{ height: '170px' }}
              >
                <i className={`bi ${product.icon} display-1`}></i>

                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 shadow-sm"
                  title="Add to Favorites"
                >
                  <i
                    className={`bi ${
                      favorites.includes(product.id)
                        ? 'bi-heart-fill text-danger'
                        : 'bi-heart'
                    }`}
                  ></i>
                </button>

                {product.organic && (
                  <span className="badge bg-success position-absolute top-0 start-0 m-3">
                    <i className="bi bi-patch-check me-1"></i>
                    Organic
                  </span>
                )}
              </div>

              <div className="card-body d-flex flex-column">

                <span className="badge bg-light text-success align-self-start mb-2">
                  {product.category}
                </span>

                <h5 className="fw-bold mb-2">{product.name}</h5>

                <p className="text-muted small mb-2">
                  {product.description}
                </p>

                <p className="small text-muted mb-1">
                  <i className="bi bi-person me-2"></i>
                  {product.farmer}
                </p>

                <p className="small text-muted mb-2">
                  <i className="bi bi-geo-alt me-2"></i>
                  {product.location}
                </p>

                <p className="small text-muted mb-3">
                  <i className="bi bi-box-seam me-2"></i>
                  {product.quantity} {product.unit} available
                </p>

                <div className="d-flex justify-content-between align-items-center mt-auto mb-3">
                  <div>
                    <h5 className="text-success fw-bold mb-0">
                      KES {product.price.toLocaleString()}
                    </h5>
                    <small className="text-muted">per {product.unit}</small>
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <Link
                    to={`/buyer/marketplace/${product.id}`}
                    className="btn btn-outline-success flex-grow-1"
                  >
                    View Details
                  </Link>

                  <button
                    onClick={() => addToCart(product)}
                    className="btn btn-success"
                    title="Add to Cart"
                  >
                    <i className="bi bi-cart-plus"></i>
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {filteredProducts.length === 0 && (
        <div className="card border-0 shadow-sm mt-3">
          <div className="card-body text-center py-5">
            <i className="bi bi-search display-3 text-muted"></i>
            <h5 className="fw-bold mt-3">No Products Found</h5>
            <p className="text-muted">
              Try changing your search term or category.
            </p>

            <button
              className="btn btn-success"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSortBy('default');
              }}
            >
              Clear Filters
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default BrowseMarketplace;
