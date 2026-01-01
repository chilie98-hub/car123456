import { useEffect, useState } from "react";

import brandsImg from "../../assets/carsbrands.png";
import carsImg from "../../assets/carsavailable.png";
import customersImg from "../../assets/happy.png";
import returnImg from "../../assets/return.png";

export default function StatsHighlights() {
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
    { img: brandsImg, value: "30+", label: "Car Brands" },
    { img: carsImg, value: "300+", label: "Cars Available" },
    { img: customersImg, value: "9,500+", label: "Happy Customers" },
    { img: returnImg, value: "85%", label: "Return Customers" },
  ];

  const styles = {
    section: {
      padding: isMobile ? "50px 16px" : "80px 20px",
      backgroundColor: "transparent",
    },

    grid: {
      maxWidth: "1600px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: isMobile ? "18px" : "30px",
    },

    card: {
      height: isMobile ? "220px" : isTablet ? "250px" : "280px",
      borderRadius: "26px",
      background: "#07061eff",
      border: "1px solid rgba(255,255,255,0.14)",
      backdropFilter: "blur(10px)",

      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",

      transition: "all 0.35s ease",
    },

    image: {
      width: isMobile ? "120px" : isTablet ? "150px" : "180px",
      height: isMobile ? "120px" : isTablet ? "150px" : "180px",
      objectFit: "contain",
      marginBottom: isMobile ? "-12px" : "-22px",
      opacity: 0.95,
      transition: "transform 0.35s ease",
    },

    value: {
      fontSize: isMobile ? "30px" : isTablet ? "38px" : "44px",
      fontWeight: 800,
      color: "#ffffff",
      marginBottom: "6px",
      letterSpacing: "-0.03em",
      lineHeight: "1",
    },

    label: {
      fontSize: isMobile ? "11px" : "13px",
      fontWeight: 600,
      color: "#cbd5e1",
      textTransform: "uppercase",
      letterSpacing: "0.18em",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.grid}>
        {items.map((item, i) => (
          <div
            key={i}
            style={styles.card}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow =
                  "0 30px 80px rgba(0,0,0,0.7)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <img src={item.img} alt={item.label} style={styles.image} />
            <div style={styles.value}>{item.value}</div>
            <div style={styles.label}>{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
