import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiPhoneCall, FiMenu, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { LOGO } from "../../data/assets";

export default function Navbar() {
  const [isMobile, setIsMobile] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const resize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setOpen(false); // ✅ reset menu on desktop
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const activeLink = {
    color: "#020617",
    fontWeight: 700,
    borderBottom: "2px solid #020617",
  };

  const styles = {
    nav: {
      position: "sticky",
      top: 0,
      zIndex: 1000,
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e5e7eb",
    },

    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "14px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },

    left: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },

    logoWrap: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      textDecoration: "none",
    },

    logo: {
      height: "44px",
      width: "64px",
      objectFit: "contain",
    },

    brand: {
      fontSize: "22px",
      fontWeight: 800,
      color: "#0f172a",
    },

    burger: {
      display: isMobile ? "block" : "none",
      fontSize: "26px",
      cursor: "pointer",
      color: "#020617",
    },

    menuWrap: {
      display: isMobile ? (open ? "block" : "none") : "flex",
      borderTop: isMobile ? "1px solid #e5e7eb" : "none",
      background: "#fff",
    },

    menuInner: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: isMobile ? "20px" : "0 20px",
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      alignItems: isMobile ? "flex-start" : "center",
      gap: isMobile ? "18px" : "26px",
    },

    link: {
      textDecoration: "none",
      color: "#475569",
      fontSize: "15px",
      fontWeight: 500,
      paddingBottom: "4px",
    },

    actions: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "12px",
      marginTop: isMobile ? "14px" : 0,
    },

    callBtn: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      backgroundColor: "#0f172a",
      color: "#ffffff",
      padding: "10px 18px",
      borderRadius: "999px",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: 600,
      justifyContent: "center",
    },

    whatsappBtn: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      border: "1px solid #0f172a",
      color: "#0f172a",
      padding: "10px 18px",
      borderRadius: "999px",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: 600,
      justifyContent: "center",
    },
  };

  const MenuLinks = ({ close }) => (
    <>
      {[
        { to: "/", label: "Home" },
        { to: "/buy-car", label: "Buy Car" },
        { to: "/sell-car", label: "Sell Car" },
        { to: "/why-us", label: "Why Us" },
        { to: "/contact", label: "Contact" },
      ].map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={close}
          style={({ isActive }) =>
            isActive
              ? { ...styles.link, ...activeLink }
              : styles.link
          }
        >
          {item.label}
        </NavLink>
      ))}
    </>
  );

  return (
    <nav style={styles.nav}>
      {/* TOP BAR */}
      <div style={styles.container}>
        <div style={styles.left}>
          <Link to="/" style={styles.logoWrap}>
            <img src={LOGO} alt="CarDealer Logo" style={styles.logo} />
            <span style={styles.brand}>CarDealer</span>
          </Link>
        </div>

        {isMobile && (
          <div style={styles.burger} onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </div>
        )}

        {!isMobile && (
          <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
            <MenuLinks />
            <div style={styles.actions}>
              <a href="tel:+919999988888" style={styles.callBtn}>
                <FiPhoneCall size={16} /> Call Now
              </a>
              <a
                href="https://wa.me/919999988888"
                target="_blank"
                rel="noreferrer"
                style={styles.whatsappBtn}
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE DROPDOWN */}
      {isMobile && (
        <div style={styles.menuWrap}>
          <div style={styles.menuInner}>
            <MenuLinks close={() => setOpen(false)} />
            <div style={styles.actions}>
              <a href="tel:+919999988888" style={styles.callBtn}>
                <FiPhoneCall size={16} /> Call Now
              </a>
              <a
                href="https://wa.me/919999988888"
                target="_blank"
                rel="noreferrer"
                style={styles.whatsappBtn}
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
