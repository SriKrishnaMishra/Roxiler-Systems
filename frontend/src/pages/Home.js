import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>⭐ Store Rating Web App</h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Rate your favorite stores and help others make informed decisions
        </p>

        {!isAuthenticated ? (
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/login" className="btn btn-primary" style={{ padding: '15px 30px', fontSize: '16px' }}>
              Login
            </Link>
            <Link to="/signup" className="btn btn-success" style={{ padding: '15px 30px', fontSize: '16px' }}>
              Sign Up
            </Link>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '16px', marginBottom: '30px' }}>
              Welcome, <strong>{user?.name}</strong>!
            </p>

            {user?.role === 'ADMIN' && (
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/admin/dashboard" className="btn btn-primary">
                  Admin Dashboard
                </Link>
                <Link to="/admin/users" className="btn btn-primary">
                  Manage Users
                </Link>
                <Link to="/admin/stores" className="btn btn-primary">
                  Manage Stores
                </Link>
              </div>
            )}

            {user?.role === 'USER' && (
              <Link to="/user/stores" className="btn btn-primary" style={{ padding: '15px 30px', fontSize: '16px' }}>
                Browse Stores
              </Link>
            )}

            {user?.role === 'OWNER' && (
              <Link to="/owner/dashboard" className="btn btn-primary" style={{ padding: '15px 30px', fontSize: '16px' }}>
                My Store Dashboard
              </Link>
            )}
          </div>
        )}
      </div>

      {!isAuthenticated && (
        <div style={{ marginTop: '60px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div className="card">
            <h3>👤 For Users</h3>
            <p>Sign up, browse stores, and submit ratings to help the community.</p>
          </div>

          <div className="card">
            <h3>🏪 For Store Owners</h3>
            <p>View your store's ratings and see what customers think about your business.</p>
          </div>

          <div className="card">
            <h3>👨‍💼 For Admins</h3>
            <p>Manage users, stores, and view comprehensive platform statistics.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
