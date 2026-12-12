
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api';

const categoryIcons = {
  Vegetables: 'bi-flower1',
  Fruits: 'bi-apple',
  'Grains & Cereals': 'bi-basket',
  Tubers: 'bi-egg',
  Fertilizers: 'bi-moisture',
  'Farm Tools': 'bi-tools',
};

const defaultCategories = [
  { name: 'All Categories', icon: 'bi-grid' },
  { name: 'Vegetables', icon: 'bi-flower1' },
  { name: 'Fruits', icon: 'bi-apple' },
  { name: 'Grains & Cereals', icon: 'bi-basket' },
  { name: 'Tubers', icon: 'bi-egg' },
  { name: 'Fertilizers', icon: 'bi-moisture' },
  { name: 'Farm Tools', icon: 'bi-tools' },
];

function Marketplace() {
  const [searchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All Categories';
  const initialType = searchParams.get('type') || 'All';

  const [search, setSearch] = useState('');

  const [category, setCategory] = useState(
    defaultCategories.some((item) => item.name === initialCategory)
      ? initialCategory
      : 'All Categories'
  );

  const [productType, setProductType] = useState(
    ['Produce', 'Farming Input'].includes(initialType)
      ? initialType
      : 'All'
  );

  const [products, setProducts] = useState([]);
  const [categoryOptions, setCategoryOptions] = useState(defaultCategories);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadMarketplace = async () => {
      setLoading(true);
      setApiError('');

      try {
        const [productsResponse, categoriesResponse] =
          await Promise.all([
            fetch(`${API_URL}/products/`),
            fetch(`${API_URL}/categories/`),
          ]);

        if (!productsResponse.ok) {
          throw new Error(
            `Products request failed (${productsResponse.status}).`
          );
        }

        const productsPayload = await productsResponse.json();

        const categoriesPayload = categoriesResponse.ok
          ? await categoriesResponse.json()
          : [];

        const productRows = Array.isArray(productsPayload)
          ? productsPayload
          : productsPayload.results || [];

        const categoryRows = Array.isArray(categoriesPayload)
          ? categoriesPayload
          : categoriesPayload.results || [];

        const mappedProducts = productRows.map((item) => {
          const imageUrl = item.image
            ? item.image.startsWith('http')
              ? item.image
              : `http://127.0.0.1:8000${item.image}`
            : 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700';

          return {
            id: item.id,
            name: item.name || 'Unnamed product',
            category: item.category_name || 'Other',

            type:
              String(item.category_type || '').toLowerCase() === 'input'
                ? 'Farming Input'
                : 'Produce',

            price: Number(item.price || 0),
            unit: item.unit || 'unit',
            location: item.location || 'Location not specified',
            seller: item.seller_name || 'AgriLink Seller',
            image: imageUrl,
            description:
              item.description || 'No product description provided.',
            quantityAvailable: Number(item.quantity_available || 0),
            isAvailable: item.is_available,
          };
        });

        if (!isMounted) return;

        setProducts(mappedProducts);

        setCategoryOptions([
          { name: 'All Categories', icon: 'bi-grid' },
          ...categoryRows.map((item) => ({
            name: item.name,
            icon: categoryIcons[item.name] || 'bi-tag',
          })),
        ]);
      } catch (error) {
        if (isMounted) {
          setApiError(
            error.message || 'Unable to load marketplace products.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadMarketplace();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === 'All Categories' ||
        product.category === category;

      const matchesType =
        productType === 'All' ||
        product.type === productType;

      const searchableFields = [
        product.name,
        product.category,
        product.description,
        product.location,
        product.seller,
      ];

      const matchesSearch =
        !query ||
        searchableFields.some((value) =>
          String(value).toLowerCase().includes(query)
        );

      return (
        matchesCategory &&
        matchesType &&
        matchesSearch
      );
    });
  }, [products, search, category, productType]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All Categories');
    setProductType('All');
  };

  return (
    <main
      className="py-5"
      style={{
        backgroundColor: '#f8faf7',
        color: '#173b27',
        minHeight: '70vh',
      }}
    >
      <div className="container">

        {/* PAGE HEADER */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <span className="text-success fw-semibold small">
              THE AGRILINK MARKETPLACE
            </span>

            <h1 className="fw-bold mb-2 mt-2">
              Explore Products
            </h1>

            <p className="text-secondary mb-0">
              Find fresh produce and quality agricultural supplies.
            </p>
          </div>

          <Link
            to="/register"
            className="btn text-white rounded-pill px-4"
            style={{ backgroundColor: '#176b42' }}
          >
            Become a Seller
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="bg-white border rounded-4 shadow-sm p-3 p-md-4 mb-4">
          <div className="row g-3">

            <div className="col-lg-7">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search text-success"></i>
                </span>

                <input
                  type="search"
                  className="form-control shadow-none"
                  placeholder="Search products, sellers or locations..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />
              </div>
            </div>

            <div className="col-lg-3">
              <select
                className="form-select"
                value={productType}
                onChange={(event) =>
                  setProductType(event.target.value)
                }
              >
                <option value="All">All Product Types</option>
                <option value="Produce">Fresh Produce</option>
                <option value="Farming Input">Farming Inputs</option>
              </select>
            </div>

            <div className="col-lg-2">
              <button
                type="button"
                className="btn btn-outline-success w-100"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>

          </div>
        </div>

        {/* CATEGORIES */}
        <div className="mb-4">
          <h5 className="fw-bold mb-3">Browse Categories</h5>

          <div className="d-flex flex-wrap gap-2">
            {categoryOptions.map((item) => (
              <button
                className={`btn rounded-pill px-3 ${
                  category === item.name
                    ? 'btn-success'
                    : 'btn-outline-success'
                }`}
                key={item.name}
                type="button"
                onClick={() => setCategory(item.name)}
              >
                <i
                  className={`bi ${item.icon} me-2`}
                  aria-hidden="true"
                />
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCT LISTINGS */}
        <section>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">
              Marketplace Listings
            </h4>

            {!loading && (
              <span className="badge bg-success rounded-pill px-3 py-2">
                {filteredProducts.length} Products
              </span>
            )}
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div
                className="spinner-border text-success"
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>

              <p className="text-secondary mt-3">
                Loading marketplace products...
              </p>
            </div>
          ) : apiError ? (
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-circle me-2"></i>
              {apiError}

              <p className="mb-0 mt-2 small">
                Check that your Django server is running and
                that the products API is accessible.
              </p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white border rounded-4 text-center py-5 px-3">
              <i
                className="bi bi-basket3 display-3 text-success"
              ></i>

              <h4 className="fw-bold mt-3">
                No Products Found
              </h4>

              <p className="text-secondary">
                There are currently no products matching your search.
                Try changing your filters.
              </p>

              <button
                type="button"
                className="btn btn-success rounded-pill px-4"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div
                  className="col-sm-6 col-lg-4"
                  key={product.id}
                >
                  <article className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                    <div className="position-relative">
                      <img
                        className="card-img-top"
                        src={product.image}
                        alt={product.name}
                        style={{
                          height: '220px',
                          objectFit: 'cover',
                        }}
                      />

                      <span
                        className="badge position-absolute bottom-0 end-0 m-3 rounded-pill px-3 py-2"
                        style={{
                          backgroundColor: '#eaf5ec',
                          color: '#176b42',
                        }}
                      >
                        {product.type}
                      </span>
                    </div>

                    <div className="card-body d-flex flex-column p-4">

                      <span className="text-success small fw-semibold">
                        {product.category}
                      </span>

                      <h5 className="fw-bold mt-2">
                        {product.name}
                      </h5>

                      <p className="text-secondary small">
                        {product.description}
                      </p>

                      <div className="mb-3">
                        <span className="fs-4 fw-bold text-success">
                          KES {product.price.toLocaleString()}
                        </span>

                        <span className="text-secondary small">
                          {' '}/ {product.unit}
                        </span>
                      </div>

                      <div className="border-top pt-3 mt-auto mb-3">
                        <p className="small mb-1">
                          <i className="bi bi-shop text-success me-2"></i>
                          {product.seller}
                        </p>

                        <p className="small text-secondary mb-1">
                          <i className="bi bi-geo-alt-fill text-success me-2"></i>
                          {product.location}
                        </p>

                        <p className="small text-secondary mb-0">
                          <i className="bi bi-box-seam text-success me-2"></i>
                          Available: {product.quantityAvailable} {product.unit}
                        </p>
                      </div>

                      <Link
                        className="btn btn-success w-100 rounded-3"
                        to={`/product/${product.id}`}
                      >
                        View Product
                        <i className="bi bi-arrow-right ms-2"></i>
                      </Link>

                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}

        </section>

        {/* SELLER CTA */}
        <section className="mt-5">
          <div
            className="rounded-4 p-4 p-lg-5 text-white"
            style={{
              background: 'linear-gradient(120deg, #103d29, #176b42)',
            }}
          >
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <h2 className="fw-bold">
                  Have Products to Sell?
                </h2>

                <p className="mb-0">
                  Join AgriLink and connect your agricultural
                  business with buyers across Kenya.
                </p>
              </div>

              <div className="col-lg-4 text-lg-end">
                <Link
                  to="/register"
                  className="btn btn-light btn-lg rounded-pill px-4"
                  style={{ color: '#176b42' }}
                >
                  Start Selling
                  <i className="bi bi-arrow-up-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}

export default Marketplace;
