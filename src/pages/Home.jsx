import styles from './Home.module.css'

export default function Home() {
  return (
    <div className={styles.homePage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Welcome to <span className={styles.highlight}>Ninja Shop</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover amazing products with unbeatable prices. Shop smart, live better.
          </p>
          <div className={styles.heroActions}>
            <button className={`${styles.ctaBtn} ${styles.primary}`}>Shop Now</button>
            <button className={`${styles.ctaBtn} ${styles.secondary}`}>Learn More</button>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.heroGraphic}>🛍️</div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <h2 className={styles.sectionTitle}>Why Choose Ninja Shop?</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your orders delivered within 24 hours</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>💰</div>
            <h3>Best Prices</h3>
            <p>Competitive prices with regular discounts</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🛡️</div>
            <h3>Secure Shopping</h3>
            <p>100% secure payment and data protection</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🎯</div>
            <h3>Quality Products</h3>
            <p>Curated selection of premium products</p>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className={styles.categoriesSection}>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
        <div className={styles.categoriesGrid}>
          <div className={styles.categoryCard}>
            <div className={styles.categoryIcon}>📱</div>
            <h3>Electronics</h3>
            <p>Latest gadgets and tech</p>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryIcon}>👕</div>
            <h3>Fashion</h3>
            <p>Trendy clothing and accessories</p>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryIcon}>🏠</div>
            <h3>Home & Garden</h3>
            <p>Everything for your home</p>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryIcon}>⚽</div>
            <h3>Sports</h3>
            <p>Equipment and activewear</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>10K+</div>
            <div className={styles.statLabel}>Happy Customers</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>500+</div>
            <div className={styles.statLabel}>Products</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>24h</div>
            <div className={styles.statLabel}>Delivery Time</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>99%</div>
            <div className={styles.statLabel}>Satisfaction Rate</div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletterSection}>
        <div className={styles.newsletterContent}>
          <h2 className={styles.newsletterTitle}>Stay Updated</h2>
          <p className={styles.newsletterSubtitle}>Get the latest deals and product updates delivered to your inbox</p>
          <div className={styles.newsletterForm}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className={styles.newsletterInput}
            />
            <button className={styles.newsletterBtn}>Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}
