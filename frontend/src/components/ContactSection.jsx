import { useEffect, useState } from "react";

export default function ContactSection() {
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
    section: {
      backgroundColor: "#0f172a",
      color: "#ffffff",
      padding: isMobile ? "60px 16px" : "80px 20px",
      textAlign: "center",
    },

    container: {
      maxWidth: "1100px",
      margin: "0 auto",
    },

    heading: {
      fontSize: isMobile ? "26px" : "34px",
      fontWeight: 800,
      marginBottom: "10px",
    },

    subText: {
      fontSize: isMobile ? "14px" : "16px",
      color: "#cbd5e1",
      marginBottom: isMobile ? "36px" : "50px",
    },

    reviewsGrid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "24px",
      marginBottom: "50px",
    },

    reviewCard: {
      backgroundColor: "#020617",
      borderRadius: "16px",
      padding: "22px",
      textAlign: "left",
      boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    },

    stars: {
      color: "#facc15",
      fontSize: "18px",
      marginBottom: "10px",
    },

    reviewText: {
      fontSize: "14px",
      color: "#e5e7eb",
      lineHeight: 1.6,
      marginBottom: "14px",
    },

    reviewer: {
      fontSize: "14px",
      fontWeight: 700,
      color: "#ffffff",
    },

    location: {
      fontSize: "12px",
      color: "#94a3b8",
    },

    googleBtn: {
      display: "inline-block",
      backgroundColor: "#ffffff",
      color: "#020617",
      padding: isMobile ? "12px 28px" : "14px 36px",
      borderRadius: "30px",
      fontSize: isMobile ? "14px" : "15px",
      fontWeight: 800,
      textDecoration: "none",
      transition: "transform 0.25s ease, box-shadow 0.25s ease",
    },

    note: {
      marginTop: "20px",
      fontSize: "13px",
      color: "#94a3b8",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>What Our Customers Say</h2>
        <p style={styles.subText}>
          Trusted by hundreds of happy customers across Gujarat
        </p>

        {/* REVIEWS */}
        <div style={styles.reviewsGrid}>
          <div style={styles.reviewCard}>
            <div style={styles.stars}>★★★★★</div>
            <p style={styles.reviewText}>
              Very smooth experience. Car condition was exactly as promised.
              Highly recommended dealer!
            </p>
            <div style={styles.reviewer}>Amit Patel</div>
            <div style={styles.location}>Ahmedabad</div>
          </div>

          <div style={styles.reviewCard}>
            <div style={styles.stars}>★★★★★</div>
            <p style={styles.reviewText}>
              Honest pricing and excellent service. They helped me with all
              paperwork without any hassle.
            </p>
            <div style={styles.reviewer}>Rahul Mehta</div>
            <div style={styles.location}>Gandhinagar</div>
          </div>

          <div style={styles.reviewCard}>
            <div style={styles.stars}>★★★★☆</div>
            <p style={styles.reviewText}>
              Good collection of cars. Staff was polite and explained everything
              clearly.
            </p>
            <div style={styles.reviewer}>Neha Shah</div>
            <div style={styles.location}>Vadodara</div>
          </div>
        </div>

        {/* GOOGLE REVIEW BUTTON */}
        <a
          href="https://www.google.com/maps"
          target="_blank"
          rel="noreferrer"
          style={styles.googleBtn}
          onMouseEnter={(e) => {
            if (!isMobile) {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow =
                "0 12px 28px rgba(255,255,255,0.25)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          ⭐ Write a Review on Google
        </a>

        <div style={styles.note}>
          Your feedback helps us serve you better
        </div>
      </div>
    </section>
  );
}
