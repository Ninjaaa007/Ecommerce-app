import styles from './AllProducts.module.css';
import Card from '../components/Card';
import viteLogo from '../assets/react.svg';
import { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function AllProducts({ onAddToCart, cart, searchTerm, selectedCategory }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortBy, setSortBy] = useState('default');
    const [viewMode, setViewMode] = useState('grid');
    const [itemsPerPage] = useState(12);

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/products/');
            const apiProducts = response.data.map(product => ({
                id: product.id,
                title: product.name,
                description: product.description || '',
                price: product.price,
                image: product.image || viteLogo,
                category: product.category || 'electronics',
                rating: Math.floor(Math.random() * 2) + 4,
                discount: product.discount || 0,
                stock: product.stock || 0,
                brand: product.brand || 'Generic'
            }));
            setProducts(apiProducts);
        } catch (err) {
            console.error("Error fetching products:", err);
            setError("Failed to load products. Please try again later.");
            setProducts([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleAddToCart = useCallback((product) => {
        console.log('Adding to cart:', product);
        onAddToCart(product);
    }, [onAddToCart]);

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products.filter(product => {
            const matchesSearch = !searchTerm || 
                product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.brand.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = selectedCategory === 'all' || 
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
                break;
            case 'price-high':
                filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                filtered.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'discount':
                filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
                break;
            default:
                break;
        }

        return filtered;
    }, [products, searchTerm, selectedCategory, sortBy]);

    const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProducts = filteredAndSortedProducts.slice(startIndex, startIndex + itemsPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedCategory, sortBy]);

    if (loading) {
        return (
            <div className={styles.container}>
                <div className={styles.loadingSection}>
                    <div className={styles.loadingSpinner}></div>
                    <p>Loading amazing products...</p>
                </div>
            </div>
        );
    }

    if (error && products.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.errorSection}>
                    <div className={styles.errorIcon}>⚠️</div>
                    <h3>Oops! Something went wrong</h3>
                    <p>{error}</p>
                    <button onClick={fetchProducts} className={styles.retryBtn}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.productsHeader}>
                <div className={styles.headerLeft}>
                    <h2>🛒 Shopping Cart ({cart.length} items)</h2>
                    <div className={styles.resultsInfo}>
                        <span className={styles.resultsCount}>
                            Showing {filteredAndSortedProducts.length} of {products.length} products
                        </span>
                        {(searchTerm || selectedCategory !== 'all') && (
                            <div className={styles.activeFilters}>
                                {searchTerm && <span className={styles.filterTag}>Search: "{searchTerm}"</span>}
                                {selectedCategory !== 'all' && <span className={styles.filterTag}>Category: {selectedCategory}</span>}
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.headerControls}>
                    <div className={styles.viewModeToggle}>
                        <button 
                            className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
                            onClick={() => setViewMode('grid')}
                            aria-label="Grid view"
                        >
                            ⊞
                        </button>
                        <button 
                            className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
                            onClick={() => setViewMode('list')}
                            aria-label="List view"
                        >
                            ☰
                        </button>
                    </div>

                    <div className={styles.sortContainer}>
                        <label htmlFor="sort-select">Sort by:</label>
                        <select 
                            id="sort-select"
                            value={sortBy} 
                            onChange={(e) => setSortBy(e.target.value)}
                            className={styles.sortSelect}
                        >
                            <option value="default">Default</option>
                            <option value="name">Name A-Z</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                            <option value="discount">Biggest Discount</option>
                        </select>
                    </div>
                </div>
            </div>

            {paginatedProducts.length > 0 ? (
                <div className={`${styles.productsDisplay} ${styles[viewMode]}`}>
                    {paginatedProducts.map((product) => (
                        <Card
                            key={product.id}
                            {...product}
                            onAddToCart={() => handleAddToCart(product)}
                        />
                    ))}
                </div>
            ) : (
                <div className={styles.noProducts}>
                    <div className={styles.noProductsIcon}>🔍</div>
                    <h3>No products found</h3>
                    <p>Try adjusting your search criteria or browse all categories</p>
                    <button 
                        onClick={() => {
                            setSearchTerm('');
                            setSelectedCategory('all');
                            setSortBy('default');
                        }}
                        className={styles.clearFiltersBtn}
                    >
                        Clear All Filters
                    </button>
                </div>
            )}

            {totalPages > 1 && (
                <div className={styles.pagination}>
                    <button 
                        className={styles.paginationBtn}
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                    >
                        ← Previous
                    </button>
                    
                    <div className={styles.pageNumbers}>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                className={`${styles.pageBtn} ${currentPage === page ? styles.active : ''}`}
                                onClick={() => setCurrentPage(page)}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                    
                    <button 
                        className={styles.paginationBtn}
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                    >
                        Next →
                    </button>
                </div>
            )}

            {/* Add Product Button */}
            <div className={styles.addProductContainer}>
                <Link to="/add-product" className={styles.addProductBtn}>
                    <span className={styles.addProductIcon}>➕</span>
                    <span className={styles.addProductText}>Add New Product</span>
                </Link>
            </div>

            {cart.length > 0 && (
                <div className={styles.cartPreviewSection}>
                    <h3>🛍️ Your Cart ({cart.length} items)</h3>
                    <div className={styles.cartItems}>
                        {cart.slice(0, 3).map((item, index) => (
                            <div key={index} className={styles.cartItem}>
                                <span className={styles.cartItemName}>{item.title}</span>
                                <span className={styles.cartItemPrice}>{item.price} EGP</span>
                            </div>
                        ))}
                        {cart.length > 3 && (
                            <div className={styles.cartItemMore}>
                                +{cart.length - 3} more items
                            </div>
                        )}
                    </div>
                    <div className={styles.cartTotal}>
                        Total: {cart.reduce((sum, item) => sum + parseFloat(item.price), 0).toFixed(2)} EGP
                    </div>
                </div>
            )}
        </div>
    );
}
