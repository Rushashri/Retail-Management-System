import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sidebar">
      <div className="sidebar-brand">
        <h1>Retail Management</h1>
      </div>
      <div className="sidebar-nav">
        <ul>
          <li>
            <Link
              to="/dashboard"
              className={location.pathname === '/dashboard' || location.pathname === '/' ? 'active' : ''}
            >
              📊 Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className={location.pathname === '/products' ? 'active' : ''}
            >
              🛍️ Products
            </Link>
          </li>
          <li>
            <Link
              to="/inventory"
              className={location.pathname === '/inventory' ? 'active' : ''}
            >
              📦 Inventory
            </Link>
          </li>
          <li>
            <Link
              to="/cart"
              className={location.pathname === '/cart' ? 'active' : ''}
            >
              🛒 Cart
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;