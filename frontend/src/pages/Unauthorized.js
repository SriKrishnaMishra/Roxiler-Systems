import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
      <div className="card">
        <h1 style={{ fontSize: '48px', color: '#dc3545', marginBottom: '20px' }}>403</h1>
        <h2>Access Denied</h2>
        <p style={{ color: '#666', marginBottom: '30px' }}>
          You don't have permission to access this page.
        </p>
        <Link to="/" className="btn btn-primary">
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
