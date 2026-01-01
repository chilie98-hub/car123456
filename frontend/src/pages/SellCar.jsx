import React, { useState, useEffect } from "react";
import TopBar from "../components/header/TopBar";
import Navbar from "../components/header/Navbar";
import Footer from "../components/Footer";
import { FiPhoneCall } from "react-icons/fi";
import {
  FaFileContract,
  FaCarCrash,
  FaMoneyBillWave,
  FaIdCard,
  FaShieldAlt,
  FaBan,
  FaTools,
  FaClipboardCheck,
  FaCheckCircle,
  FaCamera,
  FaWhatsapp,
} from "react-icons/fa";
import heroImg from "../assets/sell-car.jpg";

export default function SellCar() {
  const [images, setImages] = useState({});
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

  const handleImage = (e, key) => {
    setImages({ ...images, [key]: e.target.files[0] });
  };

  const styles = {
    page: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: isMobile ? "0 14px" : "0 20px",
    },

    /* HERO */
    hero: {
      position: "relative",
      height: isMobile ? "70vh" : "100vh",
      marginBottom: "90px",
      overflow: "hidden",
    },
    heroImg: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    heroOverlay: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to right, rgba(2,6,23,0.95), rgba(2,6,23,0.3))",
      display: "flex",
      alignItems: "center",
      padding: isMobile ? "30px" : "80px",
    },
    heroTitle: {
      fontSize: isMobile ? "30px" : "48px",
      fontWeight: 900,
      color: "#fff",
      marginBottom: "16px",
    },
    heroText: {
      color: "#e5e7eb",
      fontSize: "16px",
      maxWidth: "520px",
      lineHeight: 1.8,
      marginBottom: "26px",
    },
    heroSteps: {
      display: "flex",
      gap: "14px",
      flexWrap: "wrap",
    },
    step: {
      padding: "10px 18px",
      borderRadius: "999px",
      background: "rgba(255,255,255,0.15)",
      color: "#fff",
      fontSize: "14px",
      fontWeight: 700,
    },

    /* SELL GRID */
    sellGrid: {
      display: "grid",
      gridTemplateColumns:
        isMobile || isTablet ? "1fr" : "1.2fr 1fr",
      gap: "60px",
      padding: "20px",
      marginBottom: "90px",
    },

    trustTitle: {
      fontSize: isMobile ? "26px" : "36px",
      fontWeight: 900,
      marginBottom: "16px",
    },
    trustText: {
      fontSize: "15px",
      color: "#475569",
      lineHeight: 1.9,
    },
    trustList: {
      marginTop: "30px",
      listStyle: "none",
      padding: 0,
      fontSize: "18px",
      lineHeight: 2.8,
      fontWeight: 600,
    },

    /* FORM */
    formBox: {
      background: "#fff",
      borderRadius: "28px",
      padding: isMobile ? "26px" : "40px",
      boxShadow: "0 25px 60px rgba(0,0,0,0.1)",
    },
    formTitle: {
      fontSize: "28px",
      fontWeight: 900,
      marginBottom: "6px",
    },
    formSub: {
      fontSize: "14px",
      color: "#64748b",
      marginBottom: "26px",
    },
    grid2: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)",
      gap: "16px",
    },
    input: {
      padding: "14px 16px",
      borderRadius: "10px",
      border: "1px solid #d1d5db",
      fontSize: "14px",
    },

    uploadGrid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "repeat(2,1fr)"
        : "repeat(3,1fr)",
      gap: "14px",
      marginTop: "26px",
    },
    uploadBox: {
      border: "2px dashed #cbd5e1",
      borderRadius: "14px",
      padding: "24px",
      textAlign: "center",
      fontSize: "13px",
      fontWeight: 700,
      color: "#334155",
      background: "#f8fafc",
      cursor: "pointer",
      position: "relative",
    },
    fileInput: {
      position: "absolute",
      inset: 0,
      opacity: 0,
      cursor: "pointer",
    },

    submitBtn: {
      marginTop: "30px",
      width: "100%",
      padding: "16px",
      borderRadius: "999px",
      border: "none",
      background: "#020617",
      color: "#fff",
      fontWeight: 800,
      fontSize: "16px",
      cursor: "pointer",
    },

    /* CONDITIONS */
    conditionBox: {
      background: "#f8fafc",
      borderRadius: "30px",
      padding: isMobile ? "40px 20px" : "60px 40px",
      marginBottom: "100px",
    },
    conditionTitle: {
      textAlign: "center",
      fontSize: isMobile ? "26px" : "34px",
      fontWeight: 900,
      marginBottom: "50px",
    },
    conditionGrid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2,1fr)"
        : "repeat(4,1fr)",
      gap: "28px",
    },
    conditionCard: {
      background: "#fff",
      borderRadius: "22px",
      padding: "32px 24px",
      textAlign: "center",
      boxShadow: "0 18px 45px rgba(0,0,0,0.08)",
    },
    conditionIcon: {
      width: "74px",
      height: "74px",
      margin: "0 auto 18px",
      borderRadius: "50%",
      background: "rgba(22,163,74,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "34px",
      color: "#16a34a",
    },
    conditionText: {
      fontSize: "15px",
      fontWeight: 700,
      color: "#020617",
    },

    /* CTA */
    cta: {
      background: "#020617",
      borderRadius: "30px",
      padding: isMobile ? "36px 20px" : "50px",
      textAlign: "center",
      color: "#fff",
      marginBottom: "90px",
    },
    ctaBtns: {
      display: "flex",
      justifyContent: "center",
      gap: "22px",
      marginTop: "26px",
      flexWrap: "wrap",
    },
    ctaBtn: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "14px 30px",
      borderRadius: "999px",
      fontWeight: 800,
      textDecoration: "none",
      color: "#fff",
      background: "#020617",
    },
  };

  const photoLabels = [
    "Front",
    "Rear",
    "Left Side",
    "Right Side",
    "Interior",
    "Meter",
  ];

  const conditions = [
    { text: "Clear RC required", icon: <FaFileContract /> },
    { text: "No scrap vehicles", icon: <FaBan /> },
    { text: "Loan closed or NOC available", icon: <FaMoneyBillWave /> },
    { text: "No cash transactions", icon: <FaShieldAlt /> },
    { text: "Genuine ownership only", icon: <FaIdCard /> },
    { text: "No accidental / total loss cars", icon: <FaCarCrash /> },
    { text: "Vehicle should be in running condition", icon: <FaTools /> },
    { text: "All original documents mandatory", icon: <FaClipboardCheck /> },
  ];

  return (
    <>
      <TopBar />
      <Navbar />

      <section style={styles.page}>
        {/* HERO */}
        <div style={styles.hero}>
          <img src={heroImg} style={styles.heroImg} alt="Sell Car" />
          <div style={styles.heroOverlay}>
            <div>
              <div style={styles.heroTitle}>Sell Your Car the Smart Way</div>
              <div style={styles.heroText}>
                Best valuation • Secure payment • Hassle-free RC transfer
              </div>
              <div style={styles.heroSteps}>
                <div style={styles.step}>Fill Details</div>
                <div style={styles.step}>Upload Photos</div>
                <div style={styles.step}>Get Best Price</div>
                <div style={styles.step}>Instant Payment</div>
              </div>
            </div>
          </div>
        </div>

        {/* SELL GRID */}
        <div style={styles.sellGrid}>
          <div>
            <div style={styles.trustTitle}>
              Authorized Car Buyers in India
            </div>
            <p style={styles.trustText}>
              Transparent process, verified checks and secure payments.
            </p>

            <ul style={styles.trustList}>
              {[
                "Most trusted car buying brand",
                "Pan India presence",
                "Same day deal closure",
                "100% secure payments",
                "RC transfer handled",
                "No hidden charges",
                "Zero litigation history",
              ].map((item, i) => (
                <li key={i} style={{ display: "flex", gap: "18px" }}>
                  <FaCheckCircle color="#16a34a" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* FORM */}
          <div style={styles.formBox}>
            <div style={styles.formTitle}>Get Best Price</div>
            <div style={styles.formSub}>
              Fill details & upload photos
            </div>

            <div style={styles.grid2}>
              {[
                "Full Name",
                "Mobile Number",
                "Email",
                "City",
                "Car Brand",
                "Car Model",
                "Manufacturing Year",
                "Expected Price",
              ].map((p, i) => (
                <input key={i} style={styles.input} placeholder={p} />
              ))}
            </div>

            <div style={styles.uploadGrid}>
              {photoLabels.map((label, i) => (
                <label key={i} style={styles.uploadBox}>
                  <FaCamera /><br />{label}
                  <input
                    type="file"
                    accept="image/*"
                    style={styles.fileInput}
                    onChange={(e) => handleImage(e, label)}
                  />
                </label>
              ))}
            </div>

            <button style={styles.submitBtn}>
              Submit & Get Best Price
            </button>
          </div>
        </div>

        {/* CONDITIONS */}
        <div style={styles.conditionBox}>
          <h2 style={styles.conditionTitle}>Important Conditions</h2>
          <div style={styles.conditionGrid}>
            {conditions.map((c, i) => (
              <div key={i} style={styles.conditionCard}>
                <div style={styles.conditionIcon}>{c.icon}</div>
                <div style={styles.conditionText}>{c.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={styles.cta}>
          <h2>Need Help?</h2>
          <p>Talk to our experts now</p>
          <div style={styles.ctaBtns}>
            <a href="tel:+919999999999" style={styles.ctaBtn}>
              <FiPhoneCall /> Call Now
            </a>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              style={{ ...styles.ctaBtn, background: "#25D366" }}
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
