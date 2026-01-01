import { useEffect, useState } from "react";
import { cars as carsData } from "../data/cars";
import { premiumCars as premiumCarsData } from "../data/premiumCars";
import CarCard from "./CarCard";

export default function CarsSection() {
  /* ================= RESPONSIVE ================= */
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

  /* ================= FILTER STATE ================= */
  const [filters, setFilters] = useState({
    brand: "",
    price: "",
    fuel: "",
  });

  /* ================= DATA STATE ================= */
  const [availableCars, setAvailableCars] = useState([]);
  const [premiumCars, setPremiumCars] = useState([]);

  /* ================= DUMMY FETCH ================= */
  useEffect(() => {
    setAvailableCars(carsData);
    setPremiumCars(premiumCarsData);
  }, []);

  /* ================= CLEAR FILTERS ================= */
  const clearAllFilters = () => {
    setFilters({ brand: "", price: "", fuel: "" });
  };

  /* ================= FILTER LOGIC ================= */
  const applyFilters = (data) => {
    return data.filter((car) => {
      const brandOk = !filters.brand || car.brand === filters.brand;
      const fuelOk = !filters.fuel || car.fuel === filters.fuel;

      let priceOk = true;
      if (filters.price === "under5") priceOk = car.price < 500000;
      if (filters.price === "5to10")
        priceOk = car.price >= 500000 && car.price <= 1000000;
      if (filters.price === "10to25")
        priceOk = car.price > 1000000 && car.price <= 2500000;
      if (filters.price === "above25") priceOk = car.price > 2500000;

      return brandOk && fuelOk && priceOk;
    });
  };

  const filteredAvailableCars = applyFilters(availableCars);
  const filteredPremiumCars = applyFilters(premiumCars);

  /* ================= STYLES ================= */
  const styles = {
    section: {
      maxWidth: "1300px",
      margin: "0 auto",
      padding: isMobile ? "0 14px" : "0 20px",
    },

    header: {
      textAlign: "center",
      marginBottom: "30px",
    },

    heading: {
      fontSize: isMobile ? "24px" : "32px",
      fontWeight: 800,
      color: "#020617",
      marginBottom: "6px",
    },

    subHeading: {
      fontSize: isMobile ? "22px" : "28px",
      fontWeight: 800,
      color: "#020617",
      margin: isMobile ? "60px 0 20px" : "90px 0 20px",
      textAlign: "center",
    },

    count: {
      fontSize: "14px",
      color: "#64748b",
    },

    filterWrap: {
      backgroundColor: "#f8fafc",
      border: "1px solid #e5e7eb",
      borderRadius: "18px",
      padding: isMobile ? "16px" : "22px",
      marginBottom: "50px",
    },

    filterTitle: {
      fontSize: "14px",
      fontWeight: 700,
      color: "#334155",
      marginBottom: "14px",
      textAlign: "center",
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    },

    filterRow: {
      display: "flex",
      gap: "16px",
      flexWrap: "wrap",
      justifyContent: "center",
      alignItems: "center",
    },

    select: {
      minWidth: isMobile ? "100%" : "190px",
      padding: "12px 14px",
      borderRadius: "10px",
      border: "1px solid #d1d5db",
      fontSize: "14px",
      backgroundColor: "#ffffff",
      cursor: "pointer",
    },

    clearBtn: {
      padding: "12px 20px",
      borderRadius: "999px",
      border: "1px dashed #020617",
      backgroundColor: "#ffffff",
      fontSize: "14px",
      fontWeight: 700,
      cursor: "pointer",
      color: "#020617",
      width: isMobile ? "100%" : "auto",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(3, 1fr)",
      gap: isMobile ? "22px" : "32px",
      justifyItems: "center",
    },

    empty: {
      textAlign: "center",
      color: "#64748b",
      marginTop: "30px",
      fontSize: "16px",
    },
  };

  return (
    <section style={styles.section}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2 style={styles.heading}>Available Cars</h2>
        <div style={styles.count}>
          {filteredAvailableCars.length} Cars Available
        </div>
      </div>

      {/* FILTERS */}
      <div style={styles.filterWrap}>
        <div style={styles.filterTitle}>Find by Your Preference</div>

        <div style={styles.filterRow}>
          <select
            style={styles.select}
            value={filters.brand}
            onChange={(e) =>
              setFilters({ ...filters, brand: e.target.value })
            }
          >
            <option value="">All Brands</option>
            <option value="Maruti">Maruti</option>
            <option value="Hyundai">Hyundai</option>
            <option value="Tata">Tata</option>
            <option value="Honda">Honda</option>
            <option value="BMW">BMW</option>
            <option value="Mercedes">Mercedes</option>
          </select>

          <select
            style={styles.select}
            value={filters.price}
            onChange={(e) =>
              setFilters({ ...filters, price: e.target.value })
            }
          >
            <option value="">All Prices</option>
            <option value="under5">Under 5 Lakh</option>
            <option value="5to10">5 – 10 Lakh</option>
            <option value="10to25">10 – 25 Lakh</option>
            <option value="above25">Above 25 Lakh</option>
          </select>

          <select
            style={styles.select}
            value={filters.fuel}
            onChange={(e) =>
              setFilters({ ...filters, fuel: e.target.value })
            }
          >
            <option value="">All Fuel</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="CNG">CNG</option>
          </select>

          <button style={styles.clearBtn} onClick={clearAllFilters}>
            Clear All Filters
          </button>
        </div>
      </div>

      {/* AVAILABLE */}
      {filteredAvailableCars.length === 0 ? (
        <div style={styles.empty}>No available cars found</div>
      ) : (
        <div style={styles.grid}>
          {filteredAvailableCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}

      {/* PREMIUM */}
      <h2 style={styles.subHeading}>Premium Cars</h2>

      {filteredPremiumCars.length === 0 ? (
        <div style={styles.empty}>No premium cars found</div>
      ) : (
        <div style={styles.grid}>
          {filteredPremiumCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </section>
  );
}
