import { useEffect, useState } from "react";
import { HERO_IMAGES } from "../../data/assets";

export default function PremiumCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!HERO_IMAGES.length) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4800);

    return () => clearInterval(interval);
  }, []);

  const styles = {
    wrapper: {
      position: "relative",
      width: "100%",
      height: "650px",
      overflow: "hidden",
      marginBottom: "10px",
      top:"-40px"
    },

    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center 65%", // 🔥 car framing fix
      transition: "transform 6s ease",
      transform: "scale(1.04)",
    },

    overlay: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(90deg, rgba(0,0,0,0.78), rgba(0,0,0,0.35), rgba(0,0,0,0.08))",
      display: "flex",
      alignItems: "center",
    },

    content: {
      maxWidth: "1240px",
      margin: "0 auto",
      padding: "0 24px",
      width: "100%",
    },

    textBox: {
      maxWidth: "540px",
      color: "#ffffff",
    },

    heading: {
      fontSize: "58px",
      fontWeight: 800,
      lineHeight: "1.05",
      letterSpacing: "-1px",
      marginBottom: "36px",
    },

    btnRow: {
      display: "flex",
      gap: "18px",
      flexWrap: "wrap",
    },

    buyBtn: {
      padding: "16px 38px",
      fontSize: "15px",
      fontWeight: 600,
      borderRadius: "14px",
      border: "none",
      cursor: "pointer",
      background: "#2563eb",
      color: "#ffffff",
    },

    sellBtn: {
      padding: "16px 38px",
      fontSize: "15px",
      fontWeight: 600,
      borderRadius: "14px",
      cursor: "pointer",
      background: "transparent",
      color: "#ffffff",
      border: "1px solid rgba(255,255,255,0.45)",
    },

    /* ---------- Responsive ---------- */
    mobile: {
      "@media (max-width: 768px)": {
        heading: {
          fontSize: "38px",
        },
      },
    },
  };

  return (
    <div style={styles.wrapper}>
      <img
        key={index}
        src={HERO_IMAGES[index]}
        alt="Premium Car"
        style={styles.image}
      />

      <div style={styles.overlay}>
        <div style={styles.content}>
          <div style={styles.textBox}>
            <h1 style={styles.heading}>
              Drive What <br />
              Defines You
            </h1>

            <div style={styles.btnRow}>
              <button style={styles.buyBtn}>Buy Now</button>
              <button style={styles.sellBtn}>Sell Your Car</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
