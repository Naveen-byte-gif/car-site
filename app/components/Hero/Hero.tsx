import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.heroOverlay}></div>
      <div className="container">
        <div className="row">
          <div className={`col-lg-10 col-xl-9 mx-auto text-center ${styles.heroContent}`}>
            {/* Trust Indicator */}
            <div className={styles.trustIndicator}>
              <div className={styles.stars}>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
              </div>
              <span>Trusted by 1000+ Happy Customers</span>
            </div>

            {/* Main Heading */}
            <h1 className={styles.heroTitle}>
              Reliable Car Rental Service
            </h1>
            <h2 className={styles.heroSubtitle}>
              Hyderabad to Karimnagar
            </h2>

            {/* Key Benefits */}
            <p className={styles.heroBenefits}>
              Comfortable • Safe • On-Time Travel with Experienced Drivers
            </p>

            {/* Description */}
            <p className={styles.heroText}>
              Affordable and trusted Hyderabad to Karimnagar car rental service for families, office trips, and group travel. Book your ride today!
            </p>

            {/* CTA Buttons */}
            <div className={styles.ctaContainer}>
              <a
                href="tel:+91XXXXXXXX"
                className={styles.btnCallHero}
              >
                <i className={`bi bi-telephone-fill ${styles.btnIcon}`}></i>
                Call Now for Instant Booking
              </a>
              <a
                href="https://wa.me/91XXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnWhatsappHero}
              >
                <i className={`bi bi-whatsapp ${styles.btnIcon}`}></i>
                WhatsApp for Price
              </a>
            </div>

            {/* Service Highlights */}
            <div className={styles.trustBadges}>
              <div className={styles.badgeItem}>
                <i className={`bi bi-check-circle-fill ${styles.badgeIcon}`}></i>
                <span>10+ Years Experience</span>
              </div>
              <div className={styles.badgeItem}>
                <i className={`bi bi-car-front-fill ${styles.badgeIcon}`}></i>
                <span>Clean Vehicles</span>
              </div>
              <div className={styles.badgeItem}>
                <i className={`bi bi-headset ${styles.badgeIcon}`}></i>
                <span>24/7 Support</span>
              </div>
            </div>

            {/* Additional Info */}
            <p className={styles.availableText}>
              Available for Outstation & Local Trips
            </p>

          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <i className="bi bi-chevron-down"></i>
      </div>
    </section>
  );
}
