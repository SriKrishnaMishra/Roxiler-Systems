import React, { useState, useEffect } from 'react';
import { usersAPI } from '../api/api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    address: '',
    role: '',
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
    password: '',
    role: 'USER',
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchUsers();
  }, [filters, sortBy, sortOrder, page]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await usersAPI.getAll({
        ...filters,
        sortBy,
        sortOrder,
        page,
        limit: 10,
      });
      setUsers(response.data.users);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch users');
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
      errors.name = 'Name must be between 20 and 60 characters';
    }

    if (formData.address.length > 400) {
      errors.address = 'Address must not exceed 400 characters';
    }

    if (formData.password.length < 8 || formData.password.length > 16) {
      errors.password = 'Password must be between 8 and 16 characters';
    }

    if (!/[A-Z]/.test(formData.password)) {
      errors.password = 'Password must contain at least one uppercase letter';
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      errors.password = 'Password must contain at least one special character';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddUser = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await usersAPI.create(formData);
      setShowAddForm(false);
      setFormData({
        name: '',
        email: '',
        address: '',
        password: '',
        role: 'USER',
      });
      fetchUsers();
    } catch (err) {
      setFormErrors({
        submit: err.response?.data?.error || 'Failed to add user',
      });
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await usersAPI.delete(id);
        fetchUsers();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete user');
      }
    }
  };

  if (loading && users.length === 0) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>Manage Users</h2>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div style={{ marginBottom: '20px' }}>
          <button
            className="btn btn-success"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : '+ Add New User'}
          </button>
        </div>

        {showAddForm && (
          <div className="card" style={{ marginBottom: '20px', backgroundColor: '#f9f9f9' }}>
            <h3>Add New User</h3>
            {formErrors.submit && <div className="alert alert-error">{formErrors.submit}</div>}

            <form onSubmit={handleAddUser}>
              <div className="form-group">
                <label htmlFor="name">Name (20-60 characters)</label>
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
                <label htmlFor="email">Email</label>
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
                <label htmlFor="password">Password (8-16 chars, 1 uppercase, 1 special)</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleFormChange}
                  required
                />
                {formErrors.password && <div className="error">{formErrors.password}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleFormChange}
                >
                  <option value="USER">Normal User</option>
                  <option value="ADMIN">Admin</option>
                  <option value="OWNER">Store Owner</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary">
                Add User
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
              type="email"
              placeholder="Filter by email"
              name="email"
              value={filters.email}
              onChange={handleFilterChange}
            />
            <input
              type="text"
              placeholder="Filter by address"
              name="address"
              value={filters.address}
              onChange={handleFilterChange}
            />
            <select name="role" value={filters.role} onChange={handleFilterChange}>
              <option value="">All Roles</option>
              <option value="ADMIN">Admin</option>
              <option value="USER">Normal User</option>
              <option value="OWNER">Store Owner</option>
            </select>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('email')} style={{ cursor: 'pointer' }}>
                Email {sortBy === 'email' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th>Address</th>
              <th onClick={() => handleSort('role')} style={{ cursor: 'pointer' }}>
                Role {sortBy === 'role' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td>
                  <span className={`badge badge-${user.role === 'ADMIN' ? 'danger' : user.role === 'OWNER' ? 'warning' : 'info'}`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteUser(user.id)}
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

export default AdminUsers;
