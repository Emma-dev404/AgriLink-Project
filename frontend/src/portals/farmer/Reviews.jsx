
import React, { useMemo, useState } from 'react';

function Reviews() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const reviews = [
    {
      id: 1,
      buyer: 'Green Basket Supermarket',
      product: 'Fresh Red Tomatoes',
      rating: 5,
      date: '10 Dec 2026',
      comment: 'Excellent quality tomatoes! The produce was fresh, well packed and delivered on time.'
    },
    {
      id: 2,
      buyer: 'Fresh Mart Retailers',
      product: 'Fresh Carrots',
      rating: 4,
      date: '08 Dec 2026',
      comment: 'Good quality carrots and reasonable prices. We look forward to ordering again.'
    },
    {
      id: 3,
      buyer: 'Sunrise Hotels',
      product: 'Fresh Cabbages',
      rating: 5,
      date: '05 Dec 2026',
      comment: 'Very fresh cabbages. Great communication and reliable service.'
    },
    {
      id: 4,
      buyer: 'County Fresh Produce',
      product: 'Fresh Bananas',
      rating: 3,
      date: '02 Dec 2026',
      comment: 'The bananas were good, although the delivery took slightly longer than expected.'
    },
    {
      id: 5,
      buyer: 'Nakuru Fresh Stores',
      product: 'Irish Potatoes',
      rating: 5,
      date: '28 Nov 2026',
      comment: 'Amazing potatoes! Consistent quality and excellent customer service.'
    },
    {
      id: 6,
      buyer: 'Uasin Gishu Grain Traders',
      product: 'Dry Maize',
      rating: 4,
      date: '20 Nov 2026',
      comment: 'Good quality maize. We were satisfied with the order.'
    }
  ];

  const averageRating =
    reviews.reduce((total, review) => total + review.rating, 0) /
    reviews.length;

  const filteredReviews = useMemo(() => {
    return reviews.filter(review => {
      const matchesSearch =
        review.buyer.toLowerCase().includes(search.toLowerCase()) ||
        review.product.toLowerCase().includes(search.toLowerCase()) ||
        review.comment.toLowerCase().includes(search.toLowerCase());

      const matchesRating =
        filter === 'All' || review.rating === Number(filter);

      return matchesSearch && matchesRating;
    });
  }, [search, filter]);

  const ratingCount = rating =>
    reviews.filter(review => review.rating === rating).length;

  const ratingPercentage = rating =>
    (ratingCount(rating) / reviews.length) * 100;

  const renderStars = rating => (
    <span className="text-warning">
      {[1, 2, 3, 4, 5].map(star => (
        <i
          key={star}
          className={`bi ${star <= rating ? 'bi-star-fill' : 'bi-star'}`}
        ></i>
      ))}
    </span>
  );

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Customer Reviews</h3>
        <p className="text-muted mb-0">
          See what buyers say about your farm and produce.
        </p>
      </div>

      {/* SUMMARY */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">Average Rating</p>

              <div className="d-flex align-items-center gap-2">
                <h2 className="fw-bold mb-0">
                  {averageRating.toFixed(1)}
                </h2>
                {renderStars(Math.round(averageRating))}
              </div>

              <small className="text-muted">
                Based on {reviews.length} sample reviews
              </small>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">Total Reviews</p>
              <h2 className="fw-bold">{reviews.length}</h2>
              <small className="text-muted">
                Feedback from buyers
              </small>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">5-Star Reviews</p>
              <h2 className="fw-bold text-success">
                {ratingCount(5)}
              </h2>
              <small className="text-muted">
                Buyers who rated your produce excellent
              </small>
            </div>
          </div>
        </div>

      </div>

      {/* RATING BREAKDOWN */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-4">Rating Breakdown</h5>

          {[5, 4, 3, 2, 1].map(rating => (
            <div
              key={rating}
              className="row align-items-center mb-3"
            >
              <div className="col-3 col-md-2">
                <small className="fw-semibold">
                  {rating} <i className="bi bi-star-fill text-warning"></i>
                </small>
              </div>

              <div className="col-7 col-md-8">
                <div className="progress" style={{ height: '10px' }}>
                  <div
                    className="progress-bar bg-success"
                    style={{ width: `${ratingPercentage(rating)}%` }}
                  ></div>
                </div>
              </div>

              <div className="col-2 text-end">
                <small className="text-muted">
                  {ratingCount(rating)}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FILTERS */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3">
          <div className="row g-3">

            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by buyer, product or review..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >
                <option value="All">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* REVIEW LIST */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 p-4">
          <h5 className="fw-bold mb-1">Buyer Feedback</h5>
          <small className="text-muted">
            {filteredReviews.length} review(s) found
          </small>
        </div>

        <div className="card-body p-4">

          {filteredReviews.length > 0 ? (
            filteredReviews.map(review => (
              <div key={review.id} className="pb-4 mb-4 border-bottom">

                <div className="d-flex flex-wrap justify-content-between gap-2">

                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center fw-bold"
                      style={{ width: '45px', height: '45px' }}
                    >
                      {review.buyer.charAt(0)}
                    </div>

                    <div>
                      <h6 className="fw-bold mb-1">
                        {review.buyer}
                      </h6>
                      <small className="text-muted">
                        {review.date}
                      </small>
                    </div>
                  </div>

                  <div className="text-end">
                    {renderStars(review.rating)}
                    <small className="d-block text-muted">
                      {review.rating}/5
                    </small>
                  </div>

                </div>

                <div className="mt-3">
                  <small className="text-success fw-semibold">
                    <i className="bi bi-basket me-1"></i>
                    {review.product}
                  </small>

                  <p className="text-muted mt-2 mb-0">
                    {review.comment}
                  </p>
                </div>

              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <i className="bi bi-chat-square-text display-4 text-muted"></i>
              <h5 className="fw-bold mt-3">No Reviews Found</h5>
              <p className="text-muted mb-0">
                Try changing your search or rating filter.
              </p>
            </div>
          )}

        </div>
      </div>

      <p className="text-muted small mt-3">
        <i className="bi bi-info-circle me-1"></i>
        Reviews shown here are sample demonstration data.
      </p>

    </div>
  );
}

export default Reviews;
