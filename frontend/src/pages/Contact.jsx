import React, { useEffect, useState } from "react";
import TopBar from "../components/header/TopBar";
import Navbar from "../components/header/Navbar";
import Footer from "../components/Footer";
import { FiPhoneCall, FiMail } from "react-icons/fi";
import { FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w <= 640);
      setIsTablet(w > 640 && w <= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    page: {
      maxWidth: "1300px",
      margin: "0 auto",
      padding: isMobile ? "40px 14px" : "60px 20px",
    },

    /* ===== HERO ===== */
    hero: {
      textAlign: "center",
      marginBottom: isMobile ? "40px" : "60px",
    },

    title: {
      fontSize: isMobile ? "28px" : "42px",
      fontWeight: 900,
      color: "#020617",
      marginBottom: "10px",
    },

    subtitle: {
      fontSize: isMobile ? "14px" : "16px",
      color: "#64748b",
      maxWidth: "600px",
      margin: "0 auto",
      lineHeight: 1.6,
    },

    /* ===== QUICK CARDS ===== */
    grid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(4, 1fr)",
      gap: isMobile ? "20px" : "28px",
      marginBottom: isMobile ? "50px" : "80px",
    },

    card: {
      backgroundColor: "#ffffff",
      borderRadius: "18px",
      padding: isMobile ? "22px 18px" : "28px 24px",
      textAlign: "center",
      boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      transition: "transform 0.25s ease",
      cursor: "pointer",
      textDecoration: "none",
      color: "inherit",
    },

    iconWrap: {
      width: isMobile ? "54px" : "64px",
      height: isMobile ? "54px" : "64px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 16px",
      fontSize: isMobile ? "24px" : "28px",
      color: "#ffffff",
    },

    cardTitle: {
      fontSize: isMobile ? "16px" : "18px",
      fontWeight: 800,
      color: "#020617",
      marginBottom: "6px",
    },

    cardText: {
      fontSize: "14px",
      color: "#64748b",
      lineHeight: 1.6,
    },

    /* ===== MAP ===== */
    mapWrap: {
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      height: isMobile ? "280px" : "420px",
    },

    iframe: {
      width: "100%",
      height: "100%",
      border: "0",
    },
  };

  return (
    <>
      <TopBar />
      <Navbar />

      <section style={styles.page}>
        {/* HERO */}
        <div style={styles.hero}>
          <h1 style={styles.title}>Contact Us</h1>
          <p style={styles.subtitle}>
            We’re here to help you buy the right car.  
            Call, WhatsApp or visit our showroom — we’ll guide you honestly.
          </p>
        </div>

        {/* QUICK CONTACT CARDS */}
        <div style={styles.grid}>
          <a href="tel:+919999999999" style={styles.card}>
            <div style={{ ...styles.iconWrap, backgroundColor: "#020617" }}>
              <FiPhoneCall />
            </div>
            <div style={styles.cardTitle}>Call Us</div>
            <div style={styles.cardText}>
              +91 99XXXXXXX<br />10 AM – 8 PM
            </div>
          </a>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.card}
          >
            <div style={{ ...styles.iconWrap, backgroundColor: "#25D366" }}>
              <FaWhatsapp />
            </div>
            <div style={styles.cardTitle}>WhatsApp</div>
            <div style={styles.cardText}>
              Quick chat support<br />Fast response
            </div>
          </a>

          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.card}
          >
            <div style={{ ...styles.iconWrap, backgroundColor: "#2563eb" }}>
              <FaMapMarkerAlt />
            </div>
            <div style={styles.cardTitle}>Visit Showroom</div>
            <div style={styles.cardText}>
              Ahmedabad<br />Gujarat
            </div>
          </a>

          <a href="mailto:support@cardealer.com" style={styles.card}>
            <div style={{ ...styles.iconWrap, backgroundColor: "#9333ea" }}>
              <FiMail />
            </div>
            <div style={styles.cardTitle}>Email Us</div>
            <div style={styles.cardText}>
              support@cardealer.com<br />24×7 support
            </div>
          </a>
        </div>

        {/* MAP */}
        <div style={styles.mapWrap}>
          <iframe
            title="Showroom Location"
            src="https://www.google.com/maps?q=Ahmedabad%20Gujarat&output=embed"
            style={styles.iframe}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
