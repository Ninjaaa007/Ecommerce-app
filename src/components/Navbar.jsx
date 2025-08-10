import styles from './Navbar.module.css';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ cartCount, onToggleSidebar, onSearch }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCartPreview, setShowCartPreview] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarLeft}>
        <button 
          className={styles.mobileMenuToggle}
          onClick={onToggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <Link to="/" className={styles.logoLink}>
          <h1 className={styles.logo}>
            <span className={styles.logoIcon}>🧢</span>
            <span className={styles.logoText}>Ninja Shop</span>
          </h1>
        </Link>
      </div>

      <div className={`${styles.navbarCenter} ${isOpen ? styles.open : ''}`}>
        <ul className={styles.navLinks}>
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>
              <span className={styles.navIcon}>🏠</span>
              <span className={styles.navText}>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className={({ isActive }) => isActive ? styles.active : ''}>
              <span className={styles.navIcon}>🛍️</span>
              <span className={styles.navText}>Products</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? styles.active : ''}>
              <span className={styles.navIcon}>ℹ️</span>
              <span className={styles.navText}>About</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? styles.active : ''}>
              <span className={styles.navIcon}>📞</span>
              <span className={styles.navText}>Contact</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({ isActive }) => isActive ? styles.active : ''}>
              <span className={styles.navIcon}>🛒</span>
              <span className={styles.navText}>Cart ({cartCount})</span>
            </NavLink>
          </li>
        </ul>
      </div>

      <div className={styles.navbarRight}>
        {/* Search Bar */}
        <div className={styles.searchBar}>
          <input 
            type="text" 
            placeholder="Search products..." 
            className={styles.searchInput}
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
          <button className={styles.searchBtn}>🔍</button>
        </div>

        {/* Notifications */}
        <div className={styles.notificationContainer}>
          <button className={styles.notificationBtn} aria-label="Notifications">
            🔔
            <span className={styles.notificationBadge}>3</span>
          </button>
        </div>

        {/* Cart */}
        <div 
          className={styles.cartContainer} 
          aria-label="Cart"
          onMouseEnter={() => setShowCartPreview(true)}
          onMouseLeave={() => setShowCartPreview(false)}
        >
          <Link to="/cart" className={styles.cartBtn}>
            <span className={styles.cartIcon}>🛒</span>
            <span className={styles.cartCount}>{cartCount}</span>
          </Link>
          
          {/* Cart Preview */}
          {showCartPreview && cartCount > 0 && (
            <div className={styles.cartPreview}>
              <div className={styles.cartPreviewHeader}>
                <h4>Shopping Cart ({cartCount} items)</h4>
              </div>
              <div className={styles.cartPreviewContent}>
                <p>Your cart items will appear here</p>
              </div>
              <div className={styles.cartPreviewFooter}>
                <Link to="/cart" className={styles.viewCartBtn}>View Cart</Link>
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className={styles.userMenuContainer}>
          <button 
            className={styles.userMenuBtn}
            onClick={() => setShowUserMenu(!showUserMenu)}
            aria-label="User Menu"
          >
            👤
          </button>
          
          {showUserMenu && (
            <div className={styles.userMenu}>
              <div className={styles.userMenuHeader}>
                <h4>Guest User</h4>
              </div>
              <ul className={styles.userMenuLinks}>
                <li><a href="#profile">👤 Profile</a></li>
                <li><a href="#orders">📋 Orders</a></li>
                <li><a href="#wishlist">⭐ Wishlist</a></li>
                <li><a href="#settings">⚙️ Settings</a></li>
                <li><a href="#logout">🚪 Sign Out</a></li>
              </ul>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileMenuToggle} 
          onClick={() => setIsOpen(!isOpen)} 
          aria-label="Menu Toggle"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
