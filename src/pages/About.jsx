import styles from './About.module.css'

export default function About() {
  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.aboutHero}>
        <div className={styles.aboutHeroContent}>
          <h1>About Ninja Shop</h1>
          <p>Your trusted partner for quality products and exceptional shopping experience</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.missionSection}>
        <div className={styles.container}>
          <div className={styles.missionContent}>
            <div className={styles.missionText}>
              <h2>Our Mission</h2>
              <p>
                We are dedicated to bringing you the best products at competitive prices. 
                Our mission is to provide quality and value to our customers while creating 
                a seamless shopping experience that exceeds expectations.
              </p>
              <p>
                With years of experience in e-commerce, we understand what customers want: 
                quality products, fast delivery, excellent customer service, and competitive pricing. 
                That's exactly what we deliver.
              </p>
            </div>
            <div className={styles.missionImage}>
              <div className={styles.missionGraphic}>🎯</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <h2>Our Core Values</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>🤝</div>
              <h3>Trust</h3>
              <p>Building lasting relationships through transparency and reliability</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>⭐</div>
              <h3>Quality</h3>
              <p>Curating only the finest products that meet our high standards</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>💡</div>
              <h3>Innovation</h3>
              <p>Continuously improving our platform and services</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>❤️</div>
              <h3>Customer First</h3>
              <p>Your satisfaction is our top priority</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.teamSection}>
        <div className={styles.container}>
          <h2>Meet Our Team</h2>
          <p className={styles.teamIntro}>
            We're a passionate team of individuals dedicated to bringing you the best shopping experience.
          </p>
          <div className={styles.teamGrid}>
            <div className={styles.teamMember}>
              <div className={styles.memberAvatar}>👨‍💼</div>
              <h3>Ahmed Hassan</h3>
              <p className={styles.memberRole}>CEO & Founder</p>
              <p className={styles.memberBio}>Visionary leader with 10+ years in e-commerce</p>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberAvatar}>👩‍💻</div>
              <h3>Sarah Ahmed</h3>
              <p className={styles.memberRole}>CTO</p>
              <p className={styles.memberBio}>Tech enthusiast driving digital innovation</p>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberAvatar}>👨‍🎨</div>
              <h3>Omar Ali</h3>
              <p className={styles.memberRole}>Head of Design</p>
              <p className={styles.memberBio}>Creating beautiful user experiences</p>
            </div>
            <div className={styles.teamMember}>
              <div className={styles.memberAvatar}>👩‍💼</div>
              <h3>Fatima Zahra</h3>
              <p className={styles.memberRole}>Customer Success</p>
              <p className={styles.memberBio}>Ensuring customer satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.aboutStats}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>5+</div>
              <div className={styles.statLabel}>Years Experience</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>50K+</div>
              <div className={styles.statLabel}>Happy Customers</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>1000+</div>
              <div className={styles.statLabel}>Products</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className={styles.contactCta}>
        <div className={styles.container}>
          <h2>Get in Touch</h2>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          <div className={styles.ctaButtons}>
            <button className={`${styles.ctaBtn} ${styles.primary}`}>Contact Us</button>
            <button className={`${styles.ctaBtn} ${styles.secondary}`}>Learn More</button>
          </div>
        </div>
      </section>
    </div>
  );
}