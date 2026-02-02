import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        {/* Main CTA Content */}
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaHeading}>Ready to Book Your Ride?</h2>
          <p className={styles.ctaDescription}>
            Call us now for instant booking or send a WhatsApp message for quick response.
          </p>
          
          {/* Action Buttons */}
          <div className={`row g-3 ${styles.buttonRow}`}>
            <div className="col-12 col-sm-6">
              <a href="tel:+919876543210" className={styles.callButton}>
                <i className="bi bi-telephone-fill me-2"></i>
                +91 98765 43210
              </a>
            </div>
            <div className="col-12 col-sm-6">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
              >
                <i className="bi bi-whatsapp me-2"></i>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Dark Bar */}
      <div className={styles.bottomBar}></div>
    </section>
  );
}
