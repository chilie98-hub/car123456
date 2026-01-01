import React, { useEffect, useState } from "react";
import TopBar from "../components/header/TopBar";
import Navbar from "../components/header/Navbar";
import Footer from "../components/Footer";
import whyUsImg from "../assets/why.jpg";

import {
  FaCheckCircle,
  FaCarSide,
  FaHandshake,
  FaShieldAlt,
  FaSmile,
} from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function WhyUs() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const resize = () => {
      const w = window.innerWidth;
      setIsMobile(w <= 640);
      setIsTablet(w > 640 && w <= 1024);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const styles = {
    page: {
      maxWidth: "1300px",
      margin: "0 auto",
      padding: isMobile ? "50px 14px" : "80px 20px",
    },

    header: {
      textAlign: "center",
      marginBottom: isMobile ? "50px" : "70px",
    },

    title: {
      fontSize: isMobile ? "28px" : "42px",
      fontWeight: 900,
      color: "#020617",
      marginBottom: "12px",
    },

    subtitle: {
      fontSize: isMobile ? "14px" : "16px",
      color: "#64748b",
      maxWidth: "700px",
      margin: "0 auto",
      lineHeight: 1.7,
    },

    /* REASONS */
    grid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(3, 1fr)",
      gap: isMobile ? "24px" : "36px",
      marginBottom: "80px",
    },

    card: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      padding: isMobile ? "28px 22px" : "34px 30px",
      textAlign: "center",
      boxShadow: "0 14px 40px rgba(0,0,0,0.08)",
    },

    icon: {
      fontSize: isMobile ? "32px" : "38px",
      color: "#020617",
      marginBottom: "18px",
    },

    cardTitle: {
      fontSize: isMobile ? "18px" : "20px",
      fontWeight: 800,
      marginBottom: "10px",
      color: "#020617",
    },

    cardText: {
      fontSize: "15px",
      color: "#64748b",
      lineHeight: 1.6,
    },

    /* TRUST STRIP */
    trustStrip: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "repeat(2, 1fr)"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(4, 1fr)",
      gap: "20px",
      backgroundColor: "#020617",
      color: "#ffffff",
      padding: "26px",
      borderRadius: "18px",
      marginBottom: "90px",
      textAlign: "center",
    },

    trustItem: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      fontSize: "14px",
      fontWeight: 700,
    },

    /* PROMISE */
    promise: {
      display: "grid",
      gridTemplateColumns:
        isMobile || isTablet ? "1fr" : "1fr 1fr",
      gap: isMobile ? "40px" : "60px",
      alignItems: "center",
      marginBottom: "90px",
    },

    promiseText: {
      fontSize: "16px",
      color: "#64748b",
      lineHeight: 1.8,
    },

    promiseTitle: {
      fontSize: isMobile ? "26px" : "32px",
      fontWeight: 900,
      marginBottom: "14px",
      color: "#020617",
    },

    promiseImage: {
      width: "100%",
      borderRadius: "20px",
      boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
    },

    /* CTA */
    cta: {
      backgroundColor: "#f0f4f7ff",
      borderRadius: "22px",
      padding: isMobile ? "36px 20px" : "50px",
      textAlign: "center",
    },

    ctaTitle: {
      fontSize: isMobile ? "24px" : "32px",
      fontWeight: 900,
      marginBottom: "14px",
      color: "#020617",
    },

    ctaText: {
      fontSize: "16px",
      color: "#64748b",
      marginBottom: "26px",
    },

    ctaButtons: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      flexWrap: "wrap",
    },

    btn: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "14px 28px",
      borderRadius: "999px",
      fontSize: "15px",
      fontWeight: 800,
      cursor: "pointer",
      textDecoration: "none",
      color: "#ffffff",
    },

    callBtn: {
      backgroundColor: "#020617",
    },

    waBtn: {
      backgroundColor: "#25D366",
    },
  };

  return (
    <>
      <TopBar />
      <Navbar />

      <section style={styles.page}>
        {/* HEADER */}
        <div style={styles.header}>
          <h1 style={styles.title}>Why Choose Us</h1>
          <p style={styles.subtitle}>
            Because buying a car should be simple, honest, and stress-free.
            We focus on trust, transparency, and long-term relationships.
          </p>
        </div>

        {/* REASONS */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <FaShieldAlt style={styles.icon} />
            <div style={styles.cardTitle}>100% Verified Cars</div>
            <div style={styles.cardText}>
              Every car is inspected and documents are properly verified.
            </div>
          </div>

          <div style={styles.card}>
            <FaHandshake style={styles.icon} />
            <div style={styles.cardTitle}>Transparent Pricing</div>
            <div style={styles.cardText}>
              No hidden charges. What you see is exactly what you pay.
            </div>
          </div>

          <div style={styles.card}>
            <FaCarSide style={styles.icon} />
            <div style={styles.cardTitle}>Wide Car Selection</div>
            <div style={styles.cardText}>
              Budget to premium cars — hatchback, sedan, SUV, luxury.
            </div>
          </div>

          <div style={styles.card}>
            <FaSmile style={styles.icon} />
            <div style={styles.cardTitle}>Happy Customers</div>
            <div style={styles.cardText}>
              Hundreds of satisfied buyers and repeat customers.
            </div>
          </div>

          <div style={styles.card}>
            <FaCheckCircle style={styles.icon} />
            <div style={styles.cardTitle}>Easy Process</div>
            <div style={styles.cardText}>
              Simple steps, fast paperwork, and full assistance.
            </div>
          </div>

          <div style={styles.card}>
            <FaShieldAlt style={styles.icon} />
            <div style={styles.cardTitle}>After-Sales Support</div>
            <div style={styles.cardText}>
              We stay connected even after the car is delivered.
            </div>
          </div>
        </div>

        {/* TRUST STRIP */}
        <div style={styles.trustStrip}>
          <div style={styles.trustItem}><FaCheckCircle /> RC Verified</div>
          <div style={styles.trustItem}><FaCheckCircle /> No Accident History</div>
          <div style={styles.trustItem}><FaCheckCircle /> Genuine KM</div>
          <div style={styles.trustItem}><FaCheckCircle /> Instant Transfer</div>
        </div>

        {/* PROMISE */}
        <div style={styles.promise}>
          <div>
            <h2 style={styles.promiseTitle}>Our Promise to You</h2>
            <p style={styles.promiseText}>
              We are not here just to sell cars.  
              Our goal is to help you buy the right car with complete peace of mind.
              <br /><br />
              From selecting the right vehicle to documentation and delivery,
              we guide you honestly at every step.
            </p>
          </div>

          <img src={whyUsImg} alt="Why choose us" style={styles.promiseImage} />
        </div>

        {/* CTA */}
        <div style={styles.cta}>
          <h2 style={styles.ctaTitle}>Ready to Buy Your Car?</h2>
          <p style={styles.ctaText}>
            Talk to us today and experience a better way to buy cars.
          </p>

          <div style={styles.ctaButtons}>
            <a href="tel:+919999999999" style={{ ...styles.btn, ...styles.callBtn }}>
              <FiPhoneCall /> Call Now
            </a>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...styles.btn, ...styles.waBtn }}
            >
              <FaWhatsapp /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
