import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../api/api';

const OwnerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getOwnerStats();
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
          <h2>My Store Dashboard</h2>
        </div>

        {stats && (
          <>
            <div style={{ marginBottom: '30px' }}>
              <h3>Store Information</h3>
              <table className="table">
                <tbody>
                  <tr>
                    <td><strong>Store Name</strong></td>
                    <td>{stats.store.name}</td>
                  </tr>
                  <tr>
                    <td><strong>Email</strong></td>
                    <td>{stats.store.email}</td>
                  </tr>
                  <tr>
                    <td><strong>Address</strong></td>
                    <td>{stats.store.address}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="dashboard-grid">
              <div className="stat-card">
                <h3>Average Rating</h3>
                <div className="value">{stats.averageRating} ⭐</div>
              </div>

              <div className="stat-card">
                <h3>Total Ratings</h3>
                <div className="value">{stats.totalRatings}</div>
              </div>
            </div>

            <div style={{ marginTop: '30px' }}>
              <h3>Rating Distribution</h3>
              <table className="table">
                <tbody>
                  <tr>
                    <td>5 Stars</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '200px',
                          height: '20px',
                          backgroundColor: '#e0e0e0',
                          borderRadius: '4px',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            width: `${stats.totalRatings > 0 ? (stats.ratingDistribution[5] / stats.totalRatings) * 100 : 0}%`,
                            height: '100%',
                            backgroundColor: '#28a745',
                          }} />
                        </div>
                        <span>{stats.ratingDistribution[5]}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>4 Stars</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '200px',
                          height: '20px',
                          backgroundColor: '#e0e0e0',
                          borderRadius: '4px',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            width: `${stats.totalRatings > 0 ? (stats.ratingDistribution[4] / stats.totalRatings) * 100 : 0}%`,
                            height: '100%',
                            backgroundColor: '#17a2b8',
                          }} />
                        </div>
                        <span>{stats.ratingDistribution[4]}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>3 Stars</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '200px',
                          height: '20px',
                          backgroundColor: '#e0e0e0',
                          borderRadius: '4px',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            width: `${stats.totalRatings > 0 ? (stats.ratingDistribution[3] / stats.totalRatings) * 100 : 0}%`,
                            height: '100%',
                            backgroundColor: '#ffc107',
                          }} />
                        </div>
                        <span>{stats.ratingDistribution[3]}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>2 Stars</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '200px',
                          height: '20px',
                          backgroundColor: '#e0e0e0',
                          borderRadius: '4px',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            width: `${stats.totalRatings > 0 ? (stats.ratingDistribution[2] / stats.totalRatings) * 100 : 0}%`,
                            height: '100%',
                            backgroundColor: '#fd7e14',
                          }} />
                        </div>
                        <span>{stats.ratingDistribution[2]}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>1 Star</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '200px',
                          height: '20px',
                          backgroundColor: '#e0e0e0',
                          borderRadius: '4px',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            width: `${stats.totalRatings > 0 ? (stats.ratingDistribution[1] / stats.totalRatings) * 100 : 0}%`,
                            height: '100%',
                            backgroundColor: '#dc3545',
                          }} />
                        </div>
                        <span>{stats.ratingDistribution[1]}</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '30px' }}>
              <h3>User Ratings</h3>
              {stats.ratings.length > 0 ? (
                <table className="table">
                  <thead>
                    <tr>
                      <th>User Name</th>
                      <th>Email</th>
                      <th>Rating</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.ratings.map((rating) => (
                      <tr key={rating.id}>
                        <td>{rating.user.name}</td>
                        <td>{rating.user.email}</td>
                        <td>
                          <span className="badge badge-warning">
                            {rating.rating} ⭐
                          </span>
                        </td>
                        <td>{new Date(rating.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>
                  No ratings yet
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
