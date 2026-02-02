import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        {/* Main Content Area */}
        <div className="row g-4 mb-4">
          {/* Column 1: HydCars Brand */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className={styles.brandSection}>
              <div className={styles.brandHeader}>
                <div className={styles.logoIcon}>
                  <i className="bi bi-car-front-fill"></i>
                </div>
                <div>
                  <h4 className={styles.brandName}>HydCars</h4>
                  <p className={styles.tagline}>Hyderabad Travel Service</p>
                </div>
              </div>
              <p className={styles.description}>
                Best car travel service in Hyderabad for outstation and local trips. Trusted by thousands of happy customers.
              </p>
              <div className={styles.rating}>
                <div className={styles.stars}>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star"></i>
                </div>
                <span className={styles.ratingText}>4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className={styles.sectionHeading}>Quick Links</h5>
            <ul className={styles.linkList}>
              <li>
                <a href="#home" className={styles.footerLink}>Home</a>
              </li>
              <li>
                <a href="#cars" className={styles.footerLink}>Our Cars</a>
              </li>
              <li>
                <a href="#routes" className={styles.footerLink}>Routes</a>
              </li>
              <li>
                <a href="#driver" className={styles.footerLink}>About Driver</a>
              </li>
              <li>
                <a href="#contact" className={styles.footerLink}>Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className={styles.sectionHeading}>Service Areas</h5>
            <ul className={styles.linkList}>
              <li>
                <a href="#routes" className={styles.footerLink}>
                  <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                  Hyderabad
                </a>
              </li>
              <li>
                <a href="#routes" className={styles.footerLink}>
                  <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                  Karimnagar
                </a>
              </li>
              <li>
                <a href="#routes" className={styles.footerLink}>
                  <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                  Warangal
                </a>
              </li>
              <li>
                <a href="#routes" className={styles.footerLink}>
                  <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                  Vijayawada
                </a>
              </li>
              <li>
                <a href="#routes" className={styles.footerLink}>
                  <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                  Nizamabad
                </a>
              </li>
              <li>
                <a href="#routes" className={styles.footerLink}>
                  <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                  Khammam
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className={styles.sectionHeading}>Contact Us</h5>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <div className={`${styles.contactIcon} ${styles.callIcon}`}>
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div className={styles.contactInfo}>
                  <span className={styles.contactLabel}>Call Us</span>
                  <a href="tel:+919876543210" className={styles.contactValue}>+91 98765 43210</a>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={`${styles.contactIcon} ${styles.whatsappIcon}`}>
                  <i className="bi bi-whatsapp"></i>
                </div>
                <div className={styles.contactInfo}>
                  <span className={styles.contactLabel}>WhatsApp</span>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className={styles.contactValue}>+91 98765 43210</a>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={`${styles.contactIcon} ${styles.clockIcon}`}>
                  <i className="bi bi-clock-fill"></i>
                </div>
                <div className={styles.contactInfo}>
                  <span className={styles.contactLabel}>Availability</span>
                  <span className={styles.contactValue}>24/7 Service</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className="row align-items-center">
            <div className="col-12 col-md-6">
              <p className={styles.copyright}>
                © {currentYear} HydCars Travel Service. All rights reserved.
              </p>
            </div>
            <div className="col-12 col-md-6">
              <div className={styles.securityBadges}>
                <div className={styles.badge}>
                  <i className="bi bi-shield-check"></i>
                  <span>Safe & Secure</span>
                </div>
                <div className={styles.badge}>
                  <i className="bi bi-star"></i>
                  <span>Trusted Service</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
