import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

export default function TopBar() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth <= 640);
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const styles = {
    wrapper: {
      backgroundColor: "#0f172a",
      color: "#ffffff",
      fontSize: isMobile ? "12px" : "13px",
    },

    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "8px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "10px",
    },

    email: {
      color: "#cbd5e1",
      textDecoration: "none",
      display: isMobile ? "none" : "block",
    },

    phone: {
      fontWeight: 500,
      color: "#ffffff",
      textDecoration: "none",
      textAlign: isMobile ? "center" : "left",
      flex: isMobile ? 1 : "unset",
    },

    socialWrap: {
      display: "flex",
      alignItems: "center",
      gap: isMobile ? "12px" : "14px",
    },

    icon: {
      color: "#ffffff",
      fontSize: isMobile ? "16px" : "18px",
      cursor: "pointer",
      opacity: 0.85,
      transition: "0.3s",
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        {/* LEFT – EMAIL (HIDDEN ON MOBILE) */}
        <a href="mailto:info@cardealer.com" style={styles.email}>
          info@cardealer.com
        </a>

        {/* CENTER – PHONE */}
        <a href="tel:+919999988888" style={styles.phone}>
          +91 99999 88888
        </a>

        {/* RIGHT – SOCIAL */}
        <div style={styles.socialWrap}>
          <FaFacebookF style={styles.icon} />
          <FaTwitter style={styles.icon} />
          <FaYoutube style={styles.icon} />
          <FaInstagram style={styles.icon} />
        </div>
      </div>
    </div>
  );
}
