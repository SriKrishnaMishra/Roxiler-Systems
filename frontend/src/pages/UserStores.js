import React, { useState, useEffect } from 'react';
import { storesAPI, ratingsAPI } from '../api/api';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filters, setFilters] = useState({
    name: '',
    address: '',
  });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [ratingModal, setRatingModal] = useState({
    show: false,
    storeId: null,
    storeName: '',
    rating: 0,
  });

  useEffect(() => {
    fetchStores();
  }, [filters, sortBy, sortOrder, page]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await storesAPI.getAll({
        ...filters,
        sortBy,
        sortOrder,
        page,
        limit: 10,
      });
      setStores(response.data.stores);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
    setPage(1);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const openRatingModal = (storeId, storeName, currentRating) => {
    setRatingModal({
      show: true,
      storeId,
      storeName,
      rating: currentRating || 0,
    });
  };

  const closeRatingModal = () => {
    setRatingModal({
      show: false,
      storeId: null,
      storeName: '',
      rating: 0,
    });
  };

  const handleSubmitRating = async () => {
    if (ratingModal.rating === 0) {
      alert('Please select a rating');
      return;
    }

    try {
      await ratingsAPI.submit({
        storeId: ratingModal.storeId,
        rating: ratingModal.rating,
      });

      setSuccess('Rating submitted successfully!');
      closeRatingModal();
      fetchStores();

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit rating');
    }
  };

  if (loading && stores.length === 0) {
    return <div className="loading">Loading stores...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>Browse Stores</h2>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div style={{ marginBottom: '20px' }}>
          <h3>Search & Filter</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
            <input
              type="text"
              placeholder="Search by store name"
              name="name"
              value={filters.name}
              onChange={handleFilterChange}
            />
            <input
              type="text"
              placeholder="Search by address"
              name="address"
              value={filters.address}
              onChange={handleFilterChange}
            />
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                Store Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th>Address</th>
              <th>Average Rating</th>
              <th>Your Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store) => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.address}</td>
                <td>
                  <span className="badge badge-warning">
                    {store.averageRating} ⭐ ({store.totalRatings})
                  </span>
                </td>
                <td>
                  {store.userRating ? (
                    <span className="badge badge-success">{store.userRating} ⭐</span>
                  ) : (
                    <span style={{ color: '#999' }}>Not rated</span>
                  )}
                </td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => openRatingModal(store.id, store.name, store.userRating)}
                    style={{ padding: '5px 10px', fontSize: '12px' }}
                  >
                    {store.userRating ? 'Update Rating' : 'Rate Store'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pagination">
          {Array.from({ length: pagination.pages || 1 }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={page === p ? 'active' : ''}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Modal */}
      <div className={`modal ${ratingModal.show ? 'show' : ''}`}>
        <div className="modal-content">
          <div className="modal-header">
            <h2>Rate {ratingModal.storeName}</h2>
            <button className="modal-close" onClick={closeRatingModal}>
              ✕
            </button>
          </div>

          <div style={{ textAlign: 'center', margin: '30px 0' }}>
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={ratingModal.rating >= star ? 'active' : ''}
                  onClick={() =>
                    setRatingModal((prev) => ({
                      ...prev,
                      rating: star,
                    }))
                  }
                >
                  ★
                </span>
              ))}
            </div>
            <p style={{ marginTop: '20px', fontSize: '18px', fontWeight: 'bold' }}>
              {ratingModal.rating > 0 ? `${ratingModal.rating} out of 5 stars` : 'Select a rating'}
            </p>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={closeRatingModal}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSubmitRating}>
              Submit Rating
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserStores;
