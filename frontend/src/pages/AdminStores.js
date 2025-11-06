import React, { useState, useEffect, useCallback } from 'react';
import { storesAPI, usersAPI } from '../api/api';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    name: '',
    address: '',
  });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    ownerId: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const fetchStores = useCallback(async () => {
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
  }, [filters, sortBy, sortOrder, page]);

  const fetchOwners = useCallback(async () => {
    try {
      const response = await usersAPI.getAll({
        role: 'STORE_OWNER',
        limit: 1000,
      });
      setOwners(response.data.users);
    } catch (err) {
      setError('Failed to fetch store owners');
      console.error('Failed to fetch owners:', err);
    }
  }, []);

  useEffect(() => {
    fetchStores();
    fetchOwners();
  }, [fetchStores, fetchOwners]);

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

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const errors = {};

    if (formData.name.length < 20 || formData.name.length > 60) {
      errors.name = 'Store name must be between 20 and 60 characters';
    }

    if (formData.address.length > 400) {
      errors.address = 'Address must not exceed 400 characters';
    }

    if (!formData.ownerId) {
      errors.ownerId = 'Owner is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddStore = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await storesAPI.create(formData);
      setShowAddForm(false);
      setFormData({
        name: '',
        email: '',
        address: '',
        ownerId: '',
      });
      fetchStores();
    } catch (err) {
      setFormErrors({
        submit: err.response?.data?.error || 'Failed to add store',
      });
    }
  };

  const handleDeleteStore = async (id) => {
    if (window.confirm('Are you sure you want to delete this store?')) {
      try {
        await storesAPI.delete(id);
        fetchStores();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete store');
      }
    }
  };

  if (loading && stores.length === 0) {
    return <div className="loading">Loading stores...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>Manage Stores</h2>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div style={{ marginBottom: '20px' }}>
          <button
            className="btn btn-success"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : '+ Add New Store'}
          </button>
        </div>

        {showAddForm && (
          <div className="card" style={{ marginBottom: '20px', backgroundColor: '#f9f9f9' }}>
            <h3>Add New Store</h3>
            {formErrors.submit && <div className="alert alert-error">{formErrors.submit}</div>}

            <form onSubmit={handleAddStore}>
              <div className="form-group">
                <label htmlFor="name">Store Name (20-60 characters)</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />
                {formErrors.name && <div className="error">{formErrors.name}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Store Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address (Max 400 characters)</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleFormChange}
                  required
                />
                {formErrors.address && <div className="error">{formErrors.address}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="ownerId">Store Owner</label>
                <select
                  id="ownerId"
                  name="ownerId"
                  value={formData.ownerId}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select an owner</option>
                  {owners.map((owner) => (
                    <option key={owner.id} value={owner.id}>
                      {owner.name} ({owner.email})
                    </option>
                  ))}
                </select>
                {formErrors.ownerId && <div className="error">{formErrors.ownerId}</div>}
              </div>

              <button type="submit" className="btn btn-primary">
                Add Store
              </button>
            </form>
          </div>
        )}

        <div style={{ marginBottom: '20px' }}>
          <h3>Filters</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
            <input
              type="text"
              placeholder="Filter by name"
              name="name"
              value={filters.name}
              onChange={handleFilterChange}
            />
            <input
              type="text"
              placeholder="Filter by address"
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
                Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th>Email</th>
              <th>Address</th>
              <th>Average Rating</th>
              <th>Total Ratings</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store) => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.email}</td>
                <td>{store.address}</td>
                <td>
                  <span className="badge badge-warning">
                    {store.averageRating} ⭐
                  </span>
                </td>
                <td>{store.totalRatings}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteStore(store.id)}
                    style={{ padding: '5px 10px', fontSize: '12px' }}
                  >
                    Delete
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
    </div>
  );
};

export default AdminStores;
