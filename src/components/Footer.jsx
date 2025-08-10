import styles from './Footer.module.css';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Company Info Section */}
        <div className={styles.footerSection}>
          <div className={styles.companyInfo}>
            <h3 className={styles.footerLogo}>
              <span className={styles.logoIcon}>🧢</span>
              <span className={styles.logoText}>Ninja Shop</span>
            </h3>
            <p className={styles.companyDescription}>
              Your one-stop destination for premium ninja gear and accessories. 
              Quality products for the modern warrior.
            </p>
            <div className={styles.socialLinks}>
              <a href="#facebook" className={styles.socialLink} aria-label="Facebook">
                📘
              </a>
              <a href="#twitter" className={styles.socialLink} aria-label="Twitter">
                🐦
              </a>
              <a href="#instagram" className={styles.socialLink} aria-label="Instagram">
                📷
              </a>
              <a href="#youtube" className={styles.socialLink} aria-label="YouTube">
                📺
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className={styles.footerSection}>
          <h4 className={styles.footerTitle}>Quick Links</h4>
          <ul className={styles.footerLinks}>
            <li>
              <Link to="/" className={styles.footerLink}>
                <span className={styles.linkIcon}>🏠</span>
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className={styles.footerLink}>
                <span className={styles.linkIcon}>🛍️</span>
                Products
              </Link>
            </li>
            <li>
              <Link to="/about" className={styles.footerLink}>
                <span className={styles.linkIcon}>ℹ️</span>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className={styles.footerLink}>
                <span className={styles.linkIcon}>📞</span>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Service Section */}
        <div className={styles.footerSection}>
          <h4 className={styles.footerTitle}>Customer Service</h4>
          <ul className={styles.footerLinks}>
            <li>
              <a href="#help" className={styles.footerLink}>
                <span className={styles.linkIcon}>❓</span>
                Help Center
              </a>
            </li>
            <li>
              <a href="#shipping" className={styles.footerLink}>
                <span className={styles.linkIcon}>🚚</span>
                Shipping Info
              </a>
            </li>
            <li>
              <a href="#returns" className={styles.footerLink}>
                <span className={styles.linkIcon}>↩️</span>
                Returns & Exchanges
              </a>
            </li>
            <li>
              <a href="#size-guide" className={styles.footerLink}>
                <span className={styles.linkIcon}>📏</span>
                Size Guide
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info Section */}
        <div className={styles.footerSection}>
          <h4 className={styles.footerTitle}>Contact Info</h4>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📍</span>
              <span>123 Ninja Street, Shadow City, SC 12345</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📧</span>
              <span>info@ninjashop.com</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📞</span>
              <span>+1 (555) 123-4567</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>🕒</span>
              <span>Mon-Fri: 9AM-6PM EST</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <div className={styles.footerBottomContent}>
          <p className={styles.copyright}>
            © {currentYear} Ninja Shop. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <a href="#privacy" className={styles.legalLink}>Privacy Policy</a>
            <a href="#terms" className={styles.legalLink}>Terms of Service</a>
            <a href="#cookies" className={styles.legalLink}>Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
} 