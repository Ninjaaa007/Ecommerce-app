import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Cart.module.css';

export default function Cart({ cart, onRemoveFromCart, onUpdateQuantity }) {

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (parseFloat(item.price) * (item.quantity || 1)), 0);
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      onRemoveFromCart(itemId);
    } else {
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  // Simple test version first
  return (
    <div className={styles.container}>
      <div className={styles.cartHeader}>
        <h1>🛒 Shopping Cart ({cart.length} items)</h1>
        <Link to="/products" className={styles.continueShoppingBtn}>
          Continue Shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className={styles.emptyCart}>
          <div className={styles.emptyCartIcon}>🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any products to your cart yet.</p>
          <Link to="/products" className={styles.continueShoppingBtn}>
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className={styles.cartContent}>
          <div className={styles.cartItems}>
            {cart.map((item, index) => (
              <div key={index} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <img src={item.image} alt={item.title} />
                </div>
                
                <div className={styles.itemDetails}>
                  <h3>{item.title}</h3>
                  <p className={styles.itemDescription}>{item.description}</p>
                  <div className={styles.itemPrice}>
                    <span className={styles.price}>{item.price} EGP</span>
                  </div>
                </div>

                <div className={styles.itemActions}>
                  <div className={styles.quantityControl}>
                    <button 
                      onClick={() => handleQuantityChange(index, (item.quantity || 1) - 1)}
                      className={styles.quantityBtn}
                    >
                      -
                    </button>
                    <span className={styles.quantity}>{item.quantity || 1}</span>
                    <button 
                      onClick={() => handleQuantityChange(index, (item.quantity || 1) + 1)}
                      className={styles.quantityBtn}
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => onRemoveFromCart(index)}
                    className={styles.removeBtn}
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cartSummary}>
            <h3>Order Summary</h3>
            <div className={styles.summaryItem}>
              <span>Subtotal ({cart.length} items):</span>
              <span>{calculateTotal().toFixed(2)} EGP</span>
            </div>
            <div className={styles.summaryItem}>
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className={styles.summaryItem}>
              <span>Tax:</span>
              <span>{(calculateTotal() * 0.14).toFixed(2)} EGP</span>
            </div>
            <div className={styles.totalItem}>
              <span>Total:</span>
              <span>{(calculateTotal() * 1.14).toFixed(2)} EGP</span>
            </div>
            
            <button className={styles.checkoutBtn}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 