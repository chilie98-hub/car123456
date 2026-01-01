import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function CarCard({ car }) {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);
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

  const styles = {
    card: {
      position: "relative",
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      boxShadow: "0 10px 28px rgba(0,0,0,0.08)",
      overflow: "hidden",
      width: "100%",
      maxWidth: "460px",
      height: isMobile ? "380px" : isTablet ? "410px" : "440px",
      cursor: "pointer",
      transition: "all 0.35s ease",
    },

    cardHover: {
      transform: "translateY(-8px)",
      boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
    },

    /* ===== ICONS ===== */
    iconWrap: {
      position: "absolute",
      top: isMobile ? "220px" : "285px",
      right: "14px",
      display: "flex",
      gap: "10px",
      zIndex: 5,
    },

    iconBtn: {
      width: isMobile ? "34px" : "38px",
      height: isMobile ? "34px" : "38px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#ffffff",
      boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
      cursor: "pointer",
      fontSize: isMobile ? "16px" : "18px",
      transition: "all 0.25s ease",
    },

    imageWrap: {
      width: "100%",
      height: isMobile ? "220px" : "270px",
      overflow: "hidden",
    },

    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.5s ease",
    },

    imageHover: {
      transform: "scale(1.08)",
    },

    content: {
      padding: isMobile ? "14px" : "18px",
    },

    title: {
      fontSize: isMobile ? "14px" : "16px",
      fontWeight: 800,
      color: "#020617",
      marginBottom: "10px",
      lineHeight: 1.4,
    },

    price: {
      fontSize: isMobile ? "18px" : "20px",
      fontWeight: 900,
      color: "#020617",
      marginBottom: "14px",
    },

    infoRow: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "repeat(2, 1fr)"
        : "repeat(4, 1fr)",
      gap: "10px",
      borderTop: "1px solid #e5e7eb",
      paddingTop: "14px",
      textAlign: "center",
    },

    label: {
      fontSize: "11px",
      color: "#64748b",
      fontWeight: 700,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    },

    value: {
      fontSize: "13px",
      fontWeight: 700,
      color: "#020617",
    },
  };

  return (
    <div
      style={{
        ...styles.card,
        ...(hover && !isMobile ? styles.cardHover : {}),
      }}
      onMouseEnter={() => !isMobile && setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => navigate(`/cars/${car.id}`)}
    >
      {/* ===== CALL & WHATSAPP ===== */}
      <div style={styles.iconWrap}>
        <a
          href="tel:+919999999999"
          onClick={(e) => e.stopPropagation()}
          style={styles.iconBtn}
        >
          <FiPhoneCall color="#020617" />
        </a>

        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{
            ...styles.iconBtn,
            backgroundColor: "#25D366",
          }}
        >
          <FaWhatsapp color="#ffffff" />
        </a>
      </div>

      {/* IMAGE */}
      <div style={styles.imageWrap}>
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          style={{
            ...styles.image,
            ...(hover && !isMobile ? styles.imageHover : {}),
          }}
        />
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        <div style={styles.title}>
          {car.brand} {car.model} ({car.year})
        </div>

        <div style={styles.price}>
          ₹{car.price.toLocaleString()}
        </div>

        <div style={styles.infoRow}>
          <div>
            <div style={styles.label}>Year</div>
            <div style={styles.value}>{car.year}</div>
          </div>
          <div>
            <div style={styles.label}>KM</div>
            <div style={styles.value}>
              {car.km.toLocaleString()}
            </div>
          </div>
          <div>
            <div style={styles.label}>Fuel</div>
            <div style={styles.value}>{car.fuel}</div>
          </div>
          <div>
            <div style={styles.label}>State</div>
            <div style={styles.value}>{car.regState}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
