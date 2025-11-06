import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../api/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getAdminStats();
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>Admin Dashboard</h2>
        </div>

        {stats && (
          <>
            <div className="dashboard-grid">
              <div className="stat-card">
                <h3>Total Users</h3>
                <div className="value">{stats.totalUsers}</div>
              </div>

              <div className="stat-card">
                <h3>Total Stores</h3>
                <div className="value">{stats.totalStores}</div>
              </div>

              <div className="stat-card">
                <h3>Total Ratings</h3>
                <div className="value">{stats.totalRatings}</div>
              </div>

              <div className="stat-card">
                <h3>Average Rating</h3>
                <div className="value">{stats.averageRating}</div>
              </div>
            </div>

            <div style={{ marginTop: '40px' }}>
              <h3>User Breakdown</h3>
              <table className="table">
                <tbody>
                  <tr>
                    <td>Administrators</td>
                    <td>{stats.userBreakdown.admins}</td>
                  </tr>
                  <tr>
                    <td>Normal Users</td>
                    <td>{stats.userBreakdown.users}</td>
                  </tr>
                  <tr>
                    <td>Store Owners</td>
                    <td>{stats.userBreakdown.owners}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
