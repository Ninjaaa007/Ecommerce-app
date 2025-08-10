import styles from './Card.module.css'
import { useState } from 'react'

export default function Card({ title, description, price, image, thumbnail, onAddToCart, rating, discount }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const handleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    setShowQuickView(!showQuickView);
  };

  const originalPrice = discount ? parseFloat(price) * (1 + discount / 100) : null;
  const discountedPrice = discount ? parseFloat(price) : parseFloat(price);

  return (
    <div className={styles.card}>
      {/* Card Header with Image */}
      <div className={styles.cardImageContainer}>
        <img src={image || thumbnail} alt={title} className={styles.cardImage} />
        
        {/* Discount Badge */}
        {discount && (
          <div className={styles.discountBadge}>
            -{discount}%
          </div>
        )}
        
        {/* Action Buttons */}
        <div className={styles.cardActions}>
          <button 
            className={`${styles.actionBtn} ${styles.wishlistBtn} ${isWishlisted ? styles.active : ''}`}
            onClick={handleWishlist}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {isWishlisted ? '❤️' : '🤍'}
          </button>
          <button 
            className={styles.actionBtn}
            onClick={handleQuickView}
            aria-label="Quick view"
          >
            👁️
          </button>
        </div>

        {/* Quick View Overlay */}
        {showQuickView && (
          <div className={styles.quickViewOverlay} onClick={() => setShowQuickView(false)}>
            <div className={styles.quickViewContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.quickViewImage}>
                <img src={image || thumbnail} alt={title} />
              </div>
              <div className={styles.quickViewDetails}>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className={styles.quickViewPrice}>
                  {discount && (
                    <span className={styles.originalPrice}>{originalPrice?.toFixed(2)} EGP</span>
                  )}
                  <span className={styles.currentPrice}>{discountedPrice.toFixed(2)} EGP</span>
                </div>
                <button 
                  className={styles.quickViewAddBtn}
                  onClick={() => {
                    onAddToCart();
                    setShowQuickView(false);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>{title}</h3>
          {rating && (
            <div className={styles.rating}>
              <span className={styles.stars}>
                {'⭐'.repeat(Math.floor(rating))}
                {rating % 1 > 0 && '⭐'}
              </span>
              <span className={styles.ratingText}>({rating})</span>
            </div>
          )}
        </div>
        
        <p className={styles.cardDescription}>{description}</p>
        
        <div className={styles.cardPriceSection}>
          <div className={styles.priceContainer}>
            {discount && (
              <span className={styles.originalPrice}>{originalPrice?.toFixed(2)} EGP</span>
            )}
            <span className={styles.currentPrice}>{discountedPrice.toFixed(2)} EGP</span>
          </div>
          
          <button 
            className={styles.addToCartBtn} 
            onClick={onAddToCart}
            aria-label="Add to cart"
          >
            <span className={styles.btnIcon}>🛒</span>
            <span className={styles.btnText}>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
