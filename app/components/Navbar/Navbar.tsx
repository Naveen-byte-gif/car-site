"use client";

import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light fixed-top ${styles.navbarCustom} ${
        scrolled ? styles.scrolled : ""
      }`}
      style={{ zIndex: 9999 }}
    >
      {/* Backdrop when menu open (mobile) */}
      <div
        className={`${styles.menuBackdrop} ${isOpen ? styles.menuBackdropOpen : ""}`}
        onClick={handleToggle}
        aria-hidden="true"
      />

      <div className="container">
        <a className={`navbar-brand ${styles.navbarBrand}`} href="#home" aria-label="HydCars Home">
          <div className={styles.brandIconWrapper}>
            <i className="bi bi-car-front-fill" aria-hidden="true"></i>
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>HydCars</span>
            <span className={styles.brandSubtext}>Hyderabad Travel Service</span>
          </div>
        </a>

        <button
          className={`navbar-toggler ${styles.navbarToggler} ${isOpen ? styles.togglerOpen : ""}`}
          type="button"
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleToggle();
          }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`navbar-collapse ${styles.navbarCollapse} ${
            isOpen ? "show" : ""
          }`}
          id="navbarNav"
        >
          <ul className={`navbar-nav ms-auto align-items-center ${styles.navbarNav}`}>
            <li className="nav-item">
              <a
                className={`nav-link ${styles.navLink}`}
                href="#home"
                onClick={handleLinkClick}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${styles.navLink}`}
                href="#cars"
                onClick={handleLinkClick}
              >
                Our Cars
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${styles.navLink}`}
                href="#routes"
                onClick={handleLinkClick}
              >
                Routes
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${styles.navLink}`}
                href="#driver"
                onClick={handleLinkClick}
              >
                About Driver
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${styles.navLink}`}
                href="#contact"
                onClick={handleLinkClick}
              >
                Contact
              </a>
            </li>
            <li className={`nav-item ${styles.buttonGroup}`}>
              <div className={styles.buttonWrapper}>
                <a
                  className={styles.btnCall}
                  href="tel:+91XXXXXXXX"
                  aria-label="Call Now"
                  onClick={handleLinkClick}
                >
                  <i className="bi bi-telephone-fill"></i>
                  <span>Call Now</span>
                </a>
                <a
                  className={styles.btnWhatsapp}
                  href="https://wa.me/91XXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  onClick={handleLinkClick}
                >
                  <i className="bi bi-whatsapp"></i>
                  <span>WhatsApp</span>
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
