import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './AddProduct.module.css';

export default function AddProduct() {
    const [form, setForm] = useState({
        name: '',
        description: '',
        price: '',
        image: '',
        category: '',
        brand: '',
        stock: '',
        discount: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            await axios.post('http://127.0.0.1:8000/api/products/', form);
            alert("Product added successfully!");
            navigate('/products');
        } catch (error) {
            console.error('Error adding product:', error);
            setError(error.response?.data?.message || 'Failed to add product. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <h2>➕ Add New Product</h2>
            
            {error && (
                <div className={styles.errorMessage}>
                    <span>⚠️</span>
                    {error}
                </div>
            )}
            
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="name">Product Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter product name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                <div className={styles.formGroup}>
                    <label htmlFor="description">Description *</label>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="Enter product description"
                        value={form.description}
                        onChange={handleChange}
                        required
                        rows="4"
                    />
                </div>
                
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="price">Price (EGP) *</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            placeholder="0.00"
                            value={form.price}
                            onChange={handleChange}
                            required
                            min="0"
                            step="0.01"
                        />
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label htmlFor="stock">Stock *</label>
                        <input
                            type="number"
                            id="stock"
                            name="stock"
                            placeholder="0"
                            value={form.stock}
                            onChange={handleChange}
                            required
                            min="0"
                        />
                    </div>
                </div>
                
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="category">Category *</label>
                        <select
                            id="category"
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select category</option>
                            <option value="electronics">Electronics</option>
                            <option value="clothing">Clothing</option>
                            <option value="home">Home & Garden</option>
                            <option value="sports">Sports</option>
                            <option value="books">Books</option>
                            <option value="beauty">Beauty</option>
                            <option value="toys">Toys & Games</option>
                        </select>
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label htmlFor="brand">Brand</label>
                        <input
                            type="text"
                            id="brand"
                            name="brand"
                            placeholder="Enter brand name"
                            value={form.brand}
                            onChange={handleChange}
                        />
                    </div>
                </div>
                
                <div className={styles.formGroup}>
                    <label htmlFor="image">Image URL</label>
                    <input
                        type="url"
                        id="image"
                        name="image"
                        placeholder="https://example.com/image.jpg"
                        value={form.image}
                        onChange={handleChange}
                    />
                </div>
                
                <div className={styles.formGroup}>
                    <label htmlFor="discount">Discount (%)</label>
                    <input
                        type="number"
                        id="discount"
                        name="discount"
                        placeholder="0"
                        value={form.discount}
                        onChange={handleChange}
                        min="0"
                        max="100"
                    />
                </div>
                
                <button type="submit" className={styles.submitBtn} disabled={loading}>
                    <span>{loading ? '⏳' : '➕'}</span>
                    {loading ? 'Adding Product...' : 'Add Product'}
                </button>
            </form>
        </div>
    );
}
