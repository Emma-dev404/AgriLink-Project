
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const sampleProducts = [
  {
    id: 1,
    name: 'Fresh Red Tomatoes',
    category: 'Vegetables',
    price: 80,
    unit: 'kg',
    location: 'Kiambu',
    farmer: 'Green Valley Farm',
    icon: 'bi bi-apple',
    color: 'danger',
    stock: 500,
  },
  {
    id: 2,
    name: 'Fresh Carrots',
    category: 'Vegetables',
    price: 60,
    unit: 'kg',
    location: 'Nakuru',
    farmer: 'Sunrise Fresh Farm',
    icon: 'bi bi-flower1',
    color: 'warning',
    stock: 300,
  },
  {
    id: 3,
    name: 'Irish Potatoes',
    category: 'Tubers',
    price: 70,
    unit: 'kg',
    location: 'Meru',
    farmer: 'Highland Farmers',
    icon: 'bi bi-basket2',
    color: 'secondary',
    stock: 800,
  },
  {
    id: 4,
    name: 'Fresh Cabbages',
    category: 'Vegetables',
    price: 45,
    unit: 'piece',
    location: 'Nyeri',
    farmer: 'Mountain Fresh Produce',
    icon: 'bi bi-flower2',
    color: 'success',
    stock: 200,
  },
  {
    id: 5,
    name: 'Sweet Bananas',
    category: 'Fruits',
    price: 100,
    unit: 'bunch',
    location: 'Kisii',
    farmer: 'Kisii Organic Farm',
    icon: 'bi bi-emoji-smile',
    color: 'warning',
    stock: 150,
  },
  {
    id: 6,
    name: 'Dry Maize',
    category: 'Grains',
    price: 75,
    unit: 'kg',
    location: 'Uasin Gishu',
    farmer: 'Eldoret Grain Suppliers',
    icon: 'bi bi-box-seam',
    color: 'warning',
    stock: 1000,
  },
  {
    id: 7,
    name: 'Fresh Green Beans',
    category: 'Vegetables',
    price: 90,
    unit: 'kg',
    location: 'Kirinyaga',
    farmer: 'Kirinyaga Green Farms',
    icon: 'bi bi-leaf',
    color: 'success',
    stock: 250,
  },
  {
    id: 8,
    name: 'Fresh Watermelon',
    category: 'Fruits',
    price: 250,
    unit: 'piece',
    location: 'Makueni',
    farmer: 'Makueni Fruit Farm',
    icon: 'bi bi-circle',
    color: 'danger',
    stock: 100,
  },
];

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('buyerFavorites');

    if (saved !== null) {
      return JSON.parse(saved);
    }

    // Initial demonstration favorites
    const initialFavorites = [1, 2, 3];
    localStorage.setItem('buyerFavorites', JSON.stringify(initialFavorites));

    return initialFavorites;
  });

  const favoriteProducts = sampleProducts.filter(product =>
    favorites.includes(product.id)
  );

  const removeFavorite = id => {
    const updatedFavorites = favorites.filter(item => item !== id);

    setFavorites(updatedFavorites);
    localStorage.setItem('buyerFavorites', JSON.stringify(updatedFavorites));
  };

  const addToCart = product => {
    const cart = JSON.parse(localStorage.getItem('buyerCart') || '[]');

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity = Number(existingProduct.quantity || 0) + 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem('buyerCart', JSON.stringify(cart));

    alert(`${product.name} added to your cart!`);
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4">

      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-1">My Favorites</h3>
          <p className="text-muted mb-0">
            Keep track of products you love and want to purchase later.
          </p>
        </div>

        <Link to="/buyer/marketplace" className="btn btn-success">
          <i className="bi bi-shop me-2"></i>
          Browse Marketplace
        </Link>
      </div>

      {/* Summary */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body d-flex align-items-center gap-3">
          <div
            className="bg-danger-subtle text-danger rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: '55px', height: '55px' }}
          >
            <i className="bi bi-heart-fill fs-3"></i>
          </div>

          <div>
            <h4 className="fw-bold mb-0">{favoriteProducts.length}</h4>
            <p className="text-muted mb-0">Saved Products</p>
          </div>
        </div>
      </div>

      {/* Favorites */}
      {favoriteProducts.length > 0 ? (
        <div className="row g-4">

          {favoriteProducts.map(product => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
              <div className="card border-0 shadow-sm h-100">

                <div
                  className={`bg-${product.color}-subtle d-flex justify-content-center align-items-center position-relative`}
                  style={{ height: '170px' }}
                >
                  <i className={`${product.icon} display-1 text-${product.color}`}></i>

                  <button
                    type="button"
                    className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 shadow-sm"
                    onClick={() => removeFavorite(product.id)}
                    title="Remove from favorites"
                  >
                    <i className="bi bi-heart-fill text-danger"></i>
                  </button>
                </div>

                <div className="card-body">
                  <span className="badge bg-success-subtle text-success mb-2">
                    {product.category}
                  </span>

                  <h5 className="fw-bold">{product.name}</h5>

                  <p className="text-muted small mb-2">
                    <i className="bi bi-person me-1"></i>
                    {product.farmer}
                  </p>

                  <p className="text-muted small">
                    <i className="bi bi-geo-alt me-1"></i>
                    {product.location}
                  </p>

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold text-success mb-0">
                      KES {product.price.toLocaleString()}
                    </h5>
                    <small className="text-muted">/{product.unit}</small>
                  </div>

                  <small className="text-muted d-block mb-3">
                    {product.stock} {product.unit} available
                  </small>

                  <div className="d-flex gap-2">
                    <Link
                      to={`/buyer/marketplace/${product.id}`}
                      className="btn btn-outline-success flex-grow-1"
                    >
                      View
                    </Link>

                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={() => addToCart(product)}
                      title="Add to cart"
                    >
                      <i className="bi bi-cart-plus"></i>
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>
      ) : (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <i className="bi bi-heart display-1 text-muted"></i>

            <h4 className="fw-bold mt-3">No Favorites Yet</h4>

            <p className="text-muted">
              You haven't saved any products. Explore the marketplace and
              add products to your favorites.
            </p>

            <Link to="/buyer/marketplace" className="btn btn-success mt-2">
              <i className="bi bi-shop me-2"></i>
              Explore Marketplace
            </Link>
          </div>
        </div>
      )}

      <div className="alert alert-info border-0 mt-4">
        <i className="bi bi-info-circle me-2"></i>
        Favorite selections are saved in your browser. We'll connect them
        to your AgriLink account later.
      </div>

    </div>
  );
}

export default Favorites;
