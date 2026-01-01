import { useEffect, useState } from "react";
import showroomImage from "../assets/trust.png";

export default function TrustStrip() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 640);
      setIsTablet(width > 640 && width <= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const items = [
    { value: "10,000+", label: "Successfully Delivered Cars" },
    { value: "4.8★", label: "Rated by Happy Customers" },
    { value: "100%", label: "Professionally Verified Vehicles" },
    { value: "7 Days", label: "Hassle-Free RC Transfer" },
  ];

  const styles = {
    section: {
      padding: isMobile ? "60px 16px" : "80px 20px",
      backgroundColor: "transparent",
    },

    wrapper: {
      width: "100%",
      maxWidth: "1700px",
      margin: "0 auto",
      borderRadius: "26px",
      overflow: "hidden",
      border: "1px solid rgba(15,23,42,0.18)",
    },

    card: {
      width: "100%",
      height: isMobile || isTablet ? "auto" : "500px",
      display: "grid",
      gridTemplateColumns:
        isMobile || isTablet ? "1fr" : "1.2fr 1fr",
      position: "relative",
    },

    /* IMAGE */
    imageWrap: {
      position: "relative",
      width: "100%",
      height: isMobile ? "240px" : isTablet ? "320px" : "100%",
    },

    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    imageOverlay: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to right, rgba(0,0,0,0.35), rgba(0,0,0,0.05))",
    },

    /* CONTENT */
    content: {
      padding: isMobile ? "40px 20px" : isTablet ? "50px 40px" : "0 60px",
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : "repeat(2, 1fr)",
      gap: isMobile ? "32px" : "80px",
      alignContent: "center",
      background:
        "linear-gradient(to left, rgba(255,255,255,0.95), rgba(255,255,255,0.85))",
    },

    value: {
      fontSize: isMobile ? "28px" : isTablet ? "34px" : "42px",
      fontWeight: 800,
      color: "#0f172a",
      marginBottom: "10px",
      letterSpacing: "-0.02em",
    },

    label: {
      fontSize: isMobile ? "14px" : "16px",
      fontWeight: 600,
      color: "#334155",
      lineHeight: 1.6,
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.wrapper}>
        <div style={styles.card}>
          {/* IMAGE */}
          <div style={styles.imageWrap}>
            <img
              src={showroomImage}
              alt="Vehicle inspection"
              style={styles.image}
            />
            <div style={styles.imageOverlay} />
          </div>

          {/* CONTENT */}
          <div style={styles.content}>
            {items.map((item, i) => (
              <div key={i}>
                <div style={styles.value}>{item.value}</div>
                <div style={styles.label}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
