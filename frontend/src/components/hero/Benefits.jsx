import { useEffect, useState } from "react";

import priceImg from "../../assets/benefits/price.png";
import qualityImg from "../../assets/benefits/quality.png";
import docsImg from "../../assets/benefits/document.png";
import supportImg from "../../assets/benefits/support.png";

export default function Benefits() {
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
    {
      title: "Transparent Pricing",
      text: "No hidden charges. What you see is exactly what you pay.",
      img: priceImg,
    },
    {
      title: "Quality You Can Trust",
      text: "Every vehicle goes through a detailed inspection process.",
      img: qualityImg,
    },
    {
      title: "Complete Documentation Support",
      text: "RC transfer, insurance and paperwork handled end-to-end.",
      img: docsImg,
    },
    {
      title: "Dedicated Customer Assistance",
      text: "Personal support before and after your car purchase.",
      img: supportImg,
    },
  ];

  const styles = {
    section: {
      padding: isMobile ? "60px 16px" : "90px 20px",
      backgroundColor: "#ffffff",
    },

    header: {
      textAlign: "center",
      marginBottom: isMobile ? "40px" : "60px",
    },

    title: {
      fontSize: isMobile ? "26px" : "34px",
      fontWeight: 800,
      color: "#0f172a",
      marginBottom: "10px",
    },

    subtitle: {
      fontSize: isMobile ? "14px" : "16px",
      color: "#64748b",
    },

    grid: {
      maxWidth: "1700px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(4, 1fr)",
      gap: isMobile ? "20px" : "28px",
    },

    card: {
      position: "relative",
      height: isMobile ? "280px" : isTablet ? "320px" : "360px",
      borderRadius: "22px",
      overflow: "hidden",
      cursor: "pointer",
      boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
    },

    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    overlay: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.15))",
    },

    content: {
      position: "absolute",
      bottom: isMobile ? "18px" : "24px",
      left: isMobile ? "18px" : "24px",
      right: isMobile ? "18px" : "24px",
      color: "#ffffff",
      zIndex: 2,
    },

    cardTitle: {
      fontSize: isMobile ? "22px" : isTablet ? "26px" : "30px",
      fontWeight: 800,
      marginBottom: "10px",
    },

    cardText: {
      fontSize: isMobile ? "14px" : "15px",
      lineHeight: 1.5,
      opacity: 0.95,
    },
  };

  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.title}>Autowerk Benefits</div>
        <div style={styles.subtitle}>
          Why customers choose us with confidence
        </div>
      </div>

      {/* Cards */}
      <div style={styles.grid}>
        {items.map((item, i) => (
          <div key={i} style={styles.card}>
            <img src={item.img} alt={item.title} style={styles.image} />
            <div style={styles.overlay} />

            <div style={styles.content}>
              <div style={styles.cardTitle}>{item.title}</div>
              <div style={styles.cardText}>{item.text}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
