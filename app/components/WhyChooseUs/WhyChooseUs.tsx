import styles from "./WhyChooseUs.module.css";

export default function WhyChooseUs() {
  const features = [
    {
      icon: "bi-clock-fill",
      title: "On-Time Pickup & Drop",
      description: "We value your time. Always punctual, never late.",
    },
    {
      icon: "bi-star-fill",
      title: "Clean & Comfortable Vehicles",
      description: "Well-maintained cars with regular sanitization.",
    },
    {
      icon: "bi-currency-rupee",
      title: "Transparent Pricing",
      description: "No hidden charges. What we quote is what you pay.",
    },
    {
      icon: "bi-emoji-smile-fill",
      title: "Friendly Drivers",
      description: "Professional, courteous, and experienced drivers.",
    },
    {
      icon: "bi-headset",
      title: "24/7 Customer Support",
      description: "Call or WhatsApp us anytime for assistance.",
    },
    {
      icon: "bi-shield-check-fill",
      title: "Safe & Insured Travel",
      description: "All trips are covered with comprehensive insurance.",
    },
  ];

  return (
    <section className={styles.whyChooseUsSection}>
      <div className="container">
        {/* Why Us Tag */}
        <div className={`${styles.whyUsTag} text-center mb-3`}>
          <span className={styles.tagText}>Why Us</span>
        </div>

        {/* Main Title */}
        <h2 className={styles.mainTitle}>
          Why Customers Choose Our Travel Service
        </h2>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Experience the difference with our premium car rental service in Hyderabad.
        </p>

        {/* Features Grid */}
        <div className="row g-4">
          {features.map((feature, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className={styles.featureCard}>
                <div className={styles.iconWrapper}>
                  <i className={`bi ${feature.icon} ${styles.featureIcon}`}></i>
                </div>
                <h4 className={styles.featureTitle}>{feature.title}</h4>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Button */}
        <div className={styles.ctaWrapper}>
          <a href="tel:+91XXXXXXXX" className={styles.ctaButton}>
            <i className="bi bi-telephone-fill me-2"></i>
            Call Now for Booking
          </a>
        </div>
      </div>
    </section>
  );
}
