import { useEffect, useState } from "react";

export default function WhyUsSection() {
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

  const points = [
    {
      title: "Trusted Car Dealer",
      desc: "Years of experience in used car buying & selling",
    },
    {
      title: "Best Market Price",
      desc: "Get the right value for buying or selling cars",
    },
    {
      title: "Transparent Deals",
      desc: "No hidden charges, full clarity",
    },
    {
      title: "Fast & Easy Process",
      desc: "Quick response with smooth RC transfer",
    },
  ];

  const styles = {
    section: {
      backgroundColor: "#f8fafc",
      padding: isMobile ? "50px 16px" : "70px 20px",
    },

    container: {
      maxWidth: "1200px",
      margin: "0 auto",
    },

    heading: {
      fontSize: isMobile ? "24px" : "32px",
      fontWeight: 800,
      textAlign: "center",
      color: "#0f172a",
      marginBottom: isMobile ? "36px" : "50px",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(auto-fit, minmax(240px, 1fr))",
      gap: isMobile ? "20px" : "26px",
    },

    card: {
      backgroundColor: "#ffffff",
      padding: isMobile ? "22px 18px" : "26px 22px",
      borderRadius: "14px",
      boxShadow: "0 10px 28px rgba(0,0,0,0.08)",
      textAlign: "center",
      transition: "transform 0.25s ease, box-shadow 0.25s ease",
    },

    title: {
      fontSize: isMobile ? "16px" : "18px",
      fontWeight: 700,
      color: "#0f172a",
      marginBottom: "10px",
    },

    desc: {
      fontSize: "14px",
      color: "#475569",
      lineHeight: 1.6,
    },

    icon: {
      fontSize: isMobile ? "28px" : "34px",
      marginBottom: "14px",
    },
  };

  return (
    <div style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Why Choose Us</h2>

        <div style={styles.grid}>
          {points.map((item, i) => (
            <div
              key={i}
              style={styles.card}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 18px 36px rgba(0,0,0,0.12)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 10px 28px rgba(0,0,0,0.08)";
              }}
            >
              <div style={styles.icon}>⭐</div>
              <div style={styles.title}>{item.title}</div>
              <div style={styles.desc}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
