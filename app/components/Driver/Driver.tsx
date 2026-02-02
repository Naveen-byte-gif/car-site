import styles from "./Driver.module.css";

export default function Driver() {
  return (
    <section id="driver" className={styles.driverSection}>
      <div className="container">
        {/* Your Driver Tag */}
        <div className={`${styles.driverTag} text-center mb-3`}>
          <span className={styles.tagText}>Your Driver</span>
        </div>

        {/* Main Title */}
        <h2 className={styles.mainTitle}>Meet Your Trusted Driver</h2>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Experienced, professional, and committed to making your journey safe and comfortable.
        </p>

        {/* Main Content Row */}
        <div className="row align-items-start g-4">
          {/* Left Column - Driver Image */}
          <div className="col-12 col-lg-5">
            <div className={styles.imageWrapper}>
              <img
                src="/person.png"
                alt="Ravi Kumar - Experienced Driver"
                className={styles.driverImage}
              />
              
              {/* Rating Overlay */}
              <div className={styles.ratingOverlay}>
                <div className={styles.stars}>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className={styles.ratingText}>Rated 5* by customers</span>
              </div>

              {/* Shield Icon Overlay */}
              <div className={styles.shieldOverlay}>
                <i className="bi bi-shield-check-fill"></i>
              </div>
            </div>
          </div>

          {/* Right Column - Driver Details */}
          <div className="col-12 col-lg-7">
            {/* Driver Name and Title */}
            <h3 className={styles.driverName}>Ravi Kumar</h3>
            <p className={styles.driverTitle}>Professional Driver & Owner</p>

            {/* Statistics Cards */}
            <div className={`row g-3 mb-4 ${styles.statsRow}`}>
              <div className="col-4">
                <div className={styles.statCard}>
                  <div className={styles.statValue}>10+</div>
                  <div className={styles.statLabel}>Years Experience</div>
                </div>
              </div>
              <div className="col-4">
                <div className={styles.statCard}>
                  <div className={styles.statValue}>5000+</div>
                  <div className={styles.statLabel}>Happy Trips</div>
                </div>
              </div>
              <div className="col-4">
                <div className={styles.statCard}>
                  <div className={styles.statValue}>5.0</div>
                  <div className={styles.statLabel}>Rating</div>
                </div>
              </div>
            </div>

            {/* Information Blocks */}
            <div className={styles.infoBlocks}>
              {/* Experience Block */}
              <div className={styles.infoBlock}>
                <div className={styles.infoIcon}>
                  <i className="bi bi-person-badge-fill"></i>
                </div>
                <div className={styles.infoContent}>
                  <div className={styles.infoLabel}>Experience</div>
                  <div className={styles.infoValue}>10+ Years Professional Driving</div>
                </div>
              </div>

              {/* Languages Block */}
              <div className={styles.infoBlock}>
                <div className={styles.infoIcon}>
                  <i className="bi bi-translate"></i>
                </div>
                <div className={styles.infoContent}>
                  <div className={styles.infoLabel}>Languages</div>
                  <div className={styles.infoValue}>Telugu • English • Hindi</div>
                </div>
              </div>

              {/* Location Block */}
              <div className={styles.infoBlock}>
                <div className={styles.infoIcon}>
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div className={styles.infoContent}>
                  <div className={styles.infoLabel}>Location</div>
                  <div className={styles.infoValue}>Hyderabad, Telangana</div>
                </div>
              </div>
            </div>

            {/* Guarantee Message */}
            <div className={styles.guaranteeBox}>
              <div className={styles.checkIcon}>
                <i className="bi bi-check-lg"></i>
              </div>
              <span className={styles.guaranteeText}>
                Polite drivers, verified documents & safe driving guarantee
              </span>
            </div>

            {/* Action Buttons */}
            <div className={`row g-3 mt-4 ${styles.actionButtons}`}>
              <div className="col-12 col-sm-6">
                <a href="tel:+91XXXXXXXX" className={styles.callButton}>
                  <i className="bi bi-telephone-fill me-2"></i>
                  Call to Book
                </a>
              </div>
              <div className="col-12 col-sm-6">
                <a
                  href="https://wa.me/91XXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappButton}
                >
                  <i className="bi bi-whatsapp me-2"></i>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
