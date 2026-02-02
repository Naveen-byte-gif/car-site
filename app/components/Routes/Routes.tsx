import styles from "./Routes.module.css";

export default function Routes() {
  const routes = [
    {
      from: "Hyderabad",
      to: "Karimnagar",
      distance: "165 km",
      time: "~3 hrs",
      isPopular: true,
    },
    {
      from: "Hyderabad",
      to: "Warangal",
      distance: "150 km",
      time: "~2.5 hrs",
      isPopular: false,
    },
    {
      from: "Hyderabad",
      to: "Vijayawada",
      distance: "275 km",
      time: "~4.5 hrs",
      isPopular: false,
    },
  ];

  const services = [
    {
      icon: "bi-car-front-fill",
      title: "Local City Travel",
      description: "Comfortable travel within Hyderabad",
    },
    {
      icon: "bi-airplane-fill",
      title: "Airport Transfer",
      description: "Reliable airport pickup and drop",
    },
    {
      icon: "bi-building-fill",
      title: "Corporate Travel",
      description: "Professional service for business trips",
    },
  ];

  return (
    <section id="routes" className={styles.routesSection}>
      <div className="container">
        {/* Our Routes Badge */}
        <div className={`${styles.routesBadge} text-center mb-3`}>
          <span className={styles.badgeText}>Our Routes</span>
        </div>

        {/* Main Heading */}
        <h2 className={styles.mainHeading}>
          Hyderabad Outstation & Local Travel
        </h2>

        {/* Description */}
        <p className={styles.description}>
          Reliable and affordable car rental services from Hyderabad to Karimnagar, Warangal, Vijayawada, and nearby cities with flexible pickup times.
        </p>

        {/* Routes Cards */}
        <div className="row g-4 mb-5">
          {routes.map((route, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className={`${styles.routeCard} ${route.isPopular ? styles.popularCard : ""}`}>
                {route.isPopular && (
                  <div className={styles.popularBadge}>Most Popular</div>
                )}
                
                {/* Route Display */}
                <div className={styles.routeDisplay}>
                  <div className={styles.locationItem}>
                    <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                    <span className={styles.cityName}>{route.from}</span>
                  </div>
                  <i className={`bi bi-arrow-right ${styles.arrowIcon}`}></i>
                  <div className={styles.locationItem}>
                    <i className={`bi bi-geo-alt-fill ${styles.locationIcon}`}></i>
                    <span className={styles.cityName}>{route.to}</span>
                  </div>
                </div>

                {/* Separator */}
                <div className={styles.separator}></div>

                {/* Distance and Time */}
                <div className={styles.detailsRow}>
                  <div className={styles.detailItem}>
                    <div className={styles.detailValue}>{route.distance}</div>
                    <div className={styles.detailLabel}>Distance</div>
                  </div>
                  <div className={styles.detailItem}>
                    <div className={styles.detailValue}>{route.time}</div>
                    <div className={styles.detailLabel}>Travel Time</div>
                  </div>
                </div>

                {/* Book Button */}
                <a
                  href="tel:+91XXXXXXXX"
                  className={`${styles.bookBtn} ${route.isPopular ? styles.bookBtnPopular : styles.bookBtnRegular}`}
                >
                  <i className="bi bi-telephone-fill me-2"></i>
                  Book This Route
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Travel Services Section */}
        <div className={styles.servicesSection}>
          <h3 className={styles.servicesHeading}>Additional Travel Services</h3>
          
          <div className="row g-4">
            {services.map((service, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className={styles.serviceCard}>
                  <div className={styles.serviceIconWrapper}>
                    <i className={`bi ${service.icon} ${styles.serviceIcon}`}></i>
                  </div>
                  <h4 className={styles.serviceTitle}>{service.title}</h4>
                  <p className={styles.serviceDescription}>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Call-to-Action Button */}
        <div className={styles.ctaWrapper}>
          <a href="tel:+91XXXXXXXX" className={styles.ctaButton}>
            <i className="bi bi-telephone-fill me-2"></i>
            Call Now to Book Your Route
          </a>
        </div>
      </div>
    </section>
  );
}
