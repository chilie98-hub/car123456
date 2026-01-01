import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

export default function SearchBar() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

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

  const handleSearch = () => {
    if (!search.trim()) return;
    navigate(`/buy-car?search=${encodeURIComponent(search)}`);
  };

  const styles = {
    outer: {
      position: "relative",
      zIndex: 5,
      marginTop: isMobile ? "-40px" : "-70px",
      padding: "0 16px",
    },

    wrapper: {
      display: "flex",
      alignItems: "center",
      backgroundColor: "#ffffff",
      borderRadius: "18px",
      boxShadow: "0 30px 60px rgba(0,0,0,0.12)",
      maxWidth: "1100px",
      margin: "0 auto",
      overflow: "hidden",
    },

    inputWrap: {
      display: "flex",
      alignItems: "center",
      flex: 1,
      gap: "12px",
      padding: isMobile ? "14px 16px" : "18px 20px",
      backgroundColor: "#ffffff",
    },

    icon: {
      fontSize: isMobile ? "18px" : "20px",
      color: "#9ca3af",
      flexShrink: 0,
    },

    input: {
      flex: 1,
      border: "none",
      outline: "none",
      fontSize: isMobile ? "14px" : "16px",
      backgroundColor: "transparent",
    },

    button: {
      height: isMobile ? "54px" : "64px",
      width: isMobile ? "58px" : "70px",
      backgroundColor: "#6b7280",
      border: "none",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },

    buttonIcon: {
      color: "#ffffff",
      fontSize: isMobile ? "20px" : "22px",
    },
  };

  return (
    <div style={styles.outer}>
      <div style={styles.wrapper}>
        {/* Input */}
        <div style={styles.inputWrap}>
          <FiSearch style={styles.icon} />
          <input
            type="text"
            placeholder="Search by Make, Model, or Keyword"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            style={styles.input}
          />
        </div>

        {/* Icon Button */}
        <button onClick={handleSearch} style={styles.button}>
          <FiSearch style={styles.buttonIcon} />
        </button>
      </div>
    </div>
  );
}
