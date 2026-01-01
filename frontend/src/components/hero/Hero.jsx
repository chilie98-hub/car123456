import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";

export default function Hero() {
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
    wrapper: {
      position: "relative",
      zIndex: 5,
    },

    searchWrap: {
      position: "absolute",
      left: "50%",
      top: isMobile ? "52%" : isTablet ? "56%" : "60%",
      transform: "translate(-50%, -50%)",
      width: "100%",
      zIndex: 20,
    },

    spacer: {
      height: isMobile ? "90px" : isTablet ? "120px" : "140px",
    },
  };

  return (
    <div style={styles.wrapper}>
      {/* Floating Search Bar */}
      <div style={styles.searchWrap}>
        <SearchBar />
      </div>

      {/* Space for next section */}
      <div style={styles.spacer} />
    </div>
  );
}
