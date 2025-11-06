import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          ⭐ Store Rating App
        </Link>

        <ul className="navbar-menu">
          {!isAuthenticated ? (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/signup">Sign Up</Link>
              </li>
            </>
          ) : (
            <>
              {user?.role === 'ADMIN' && (
                <>
                  <li>
                    <Link to="/admin/dashboard">Admin Dashboard</Link>
                  </li>
                  <li>
                    <Link to="/admin/users">Manage Users</Link>
                  </li>
                  <li>
                    <Link to="/admin/stores">Manage Stores</Link>
                  </li>
                </>
              )}

              {user?.role === 'USER' && (
                <>
                  <li>
                    <Link to="/user/stores">Browse Stores</Link>
                  </li>
                </>
              )}

              {user?.role === 'OWNER' && (
                <>
                  <li>
                    <Link to="/owner/dashboard">My Store</Link>
                  </li>
                </>
              )}

              <li>
                <Link to="/change-password">Change Password</Link>
              </li>

              <li>
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  Logout ({user?.name})
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
