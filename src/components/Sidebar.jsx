import styles from './Sidebar.module.css';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar({ onCategoryFilter, onSearch, isOpen, onToggle }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Products', icon: '🛍️' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
    { id: 'home', name: 'Home & Garden', icon: '🏠' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
    { id: 'books', name: 'Books', icon: '📚' },
    { id: 'beauty', name: 'Beauty', icon: '💄' },
    { id: 'toys', name: 'Toys & Games', icon: '🎮' }
  ];

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    if (onCategoryFilter) {
      onCategoryFilter(categoryId);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`${styles.backdrop} ${isOpen ? styles.open : ''}`}
        onClick={onToggle}
      />
      
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : styles.hidden}`}>
        {/* Header */}
        <div className={styles.sidebarHeader}>
          <div className={styles.userProfile}>
            <div className={styles.userAvatar}>👤</div>
            <div className={styles.userInfo}>
              <h3>Welcome Back!</h3>
              <p>Guest User</p>
            </div>
          </div>
          <button 
            className={`${styles.toggleBtn} ${styles.close}`}
            onClick={onToggle} 
            aria-label="Close Sidebar"
          >
            ✖
          </button>
        </div>

        {/* Search Bar */}
        <div className={styles.searchContainer}>
          <div className={styles.searchInputWrapper}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleSearch}
              className={styles.searchInput}
            />
          </div>
        </div>

        {/* Navigation Links */}
        <nav className={styles.sidebarNav}>
          <div className={styles.navSection}>
            <h4 className={styles.navTitle}>Main Menu</h4>
            <ul className={styles.sidebarLinks}>
              <li>
                <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>
                  <span className={styles.linkIcon}>🏠</span>
                  <span className={styles.linkText}>Home</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className={({ isActive }) => isActive ? styles.active : ''}>
                  <span className={styles.linkIcon}>🛍️</span>
                  <span className={styles.linkText}>Products</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => isActive ? styles.active : ''}>
                  <span className={styles.linkIcon}>ℹ️</span>
                  <span className={styles.linkText}>About</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) => isActive ? styles.active : ''}>
                  <span className={styles.linkIcon}>📞</span>
                  <span className={styles.linkText}>Contact</span>
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Categories Section */}
          <div className={styles.navSection}>
            <h4 className={styles.navTitle}>Categories</h4>
            <ul className={styles.categoriesList}>
              {categories.map((category) => (
                <li key={category.id} className={styles.categoryItem}>
                  <button
                    className={`${styles.categoryBtn} ${selectedCategory === category.id ? styles.selected : ''}`}
                    onClick={() => handleCategoryClick(category.id)}
                  >
                    <span className={styles.categoryIcon}>{category.icon}</span>
                    <span className={styles.categoryName}>{category.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </aside>

      {/* Open Sidebar Button */}
      <button 
        className={`${styles.toggleBtn} ${styles.open}`}
        onClick={onToggle} 
        aria-label="Open Sidebar"
        style={{ display: isOpen ? 'none' : 'flex' }}
      >
        ☰
      </button>
    </>
  );
}
