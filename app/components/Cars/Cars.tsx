import styles from "./Cars.module.css";

export default function Cars() {
  const cars = [
    {
      name: "Swift Dzire",
      seats: "4 Seater",
      ac: "Air Conditioned",
      description: "Budget-friendly travel",
      icon: "🚗",
    },
    {
      name: "Innova Crysta",
      seats: "6-7 Seater",
      ac: "Air Conditioned",
      description: "Comfortable family & long trips",
      icon: "🚙",
    },
    {
      name: "Ertiga",
      seats: "6-7 Seater",
      ac: "Air Conditioned",
      description: "Office & group travel",
      icon: "🚐",
    },
    {
      name: "Etios",
      seats: "4 Seater",
      ac: "Air Conditioned",
      description: "Daily & local trips",
      icon: "🚕",
    },
    {
      name: "Tempo Traveller",
      seats: "12+ Seater",
      ac: "Air Conditioned",
      description: "Group tours & functions",
      icon: "🚌",
    },
  ];

  return (
    <section id="cars" className={styles.carsSection}>
      <div className="container">
        {/* Our Fleet Tag */}
        <div className={`${styles.fleetTag} text-center mb-3`}>
          <span className={styles.fleetTagText}>Our Fleet</span>
        </div>

        {/* Main Title */}
        <h2 className={styles.mainTitle}>Choose the Best Car for Your Journey</h2>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          We offer well-maintained cars for Hyderabad outstation travel, suitable for solo,
          family, and group trips.
        </p>

        {/* Car Cards Grid */}
        <div className="row g-4">
          {cars.map((car, index) => {
            // Alternate between car1, car2, car3 images
            const carImageIndex = (index % 3) + 1;
            const carImageSrc = `/car${carImageIndex}.png`;
            
            return (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className={styles.carCard}>
                  {/* Car Image with AC Tag */}
                  <div className={styles.carImageWrapper}>
                    <div className={styles.carImage}>
                      <img 
                        src={carImageSrc} 
                        alt={car.name}
                        className={styles.carImageImg}
                      />
                    </div>
                    <div className={styles.acTag}>AC</div>
                  </div>

                {/* Car Card Body */}
                <div className={styles.carCardBody}>
                  <h3 className={styles.carName}>{car.name}</h3>
                  
                  {/* Features List */}
                  <ul className={styles.featuresList}>
                    <li className={styles.featureItem}>
                      <i className={`bi bi-person-fill ${styles.featureIcon}`}></i>
                      <span>{car.seats}</span>
                    </li>
                    <li className={styles.featureItem}>
                      <i className={`bi bi-lightning-fill ${styles.featureIcon}`}></i>
                      <span>{car.ac}</span>
                    </li>
                    <li className={styles.featureItem}>
                      <i className={`bi bi-building ${styles.featureIcon}`}></i>
                      <span>{car.description}</span>
                    </li>
                  </ul>

                  {/* Book Now Button */}
                  <a
                    href="tel:+91XXXXXXXX"
                    className={styles.bookNowBtn}
                  >
                    <i className="bi bi-telephone-fill me-2"></i>
                    Book Now
                  </a>
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* Footer Disclaimer */}
        <div className={styles.disclaimer}>
          <i className={`bi bi-check-circle-fill ${styles.checkIcon}`}></i>
          <span>All vehicles are clean, safe, and regularly serviced.</span>
        </div>
      </div>
    </section>
  );
}
