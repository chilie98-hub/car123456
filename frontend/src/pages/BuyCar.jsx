import { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars";
import { premiumCars } from "../data/premiumCars";
import Footer from "../components/Footer";
import TopBar from "../components/header/TopBar";
import Navbar from "../components/header/Navbar";

export default function BuyCars() {
  const location = useLocation();

  const searchQuery =
    new URLSearchParams(location.search).get("search") || "";

  /* ✅ MERGED DATA (NORMAL + PREMIUM) */
  const allCars = useMemo(() => [...cars, ...premiumCars], []);

  const [filters, setFilters] = useState({
    brand: "",
    fuel: "",
    maxPrice: 10000000,
  });

  const [visibleCount, setVisibleCount] = useState(12);

  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  /* RESPONSIVE */
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w <= 768);
      setIsTablet(w > 768 && w <= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setVisibleCount(12);
  }, [filters, searchQuery]);

  /* FILTER LOGIC */
  const filteredCars = useMemo(() => {
    return allCars.filter((car) => {
      const searchOk =
        !searchQuery ||
        `${car.brand} ${car.model}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const brandOk =
        !filters.brand ||
        car.brand.toLowerCase() === filters.brand.toLowerCase();

      const fuelOk =
        !filters.fuel || car.fuel === filters.fuel;

      const priceOk = car.price <= filters.maxPrice;

      return searchOk && brandOk && fuelOk && priceOk;
    });
  }, [filters, searchQuery, allCars]);

  const carsToShow = filteredCars.slice(0, visibleCount);

  /* STYLES */
  const styles = {
    header: {
      width: "100%",
      background: "#132634",
      padding: isMobile ? "20px 0" : "26px 0",
      marginBottom: "40px",
    },

    headerInner: {
      maxWidth: "1300px",
      margin: "0 auto",
      padding: "0 20px",
      color: "#fff",
    },

    breadcrumb: {
      fontSize: isMobile ? "22px" : "30px",
      color: "#94a3b8",
      marginBottom: "6px",
      fontWeight: 600,
    },

    subTitle: {
      fontSize: isMobile ? "13px" : "15px",
      color: "#cbd5e1",
    },

    page: {
      maxWidth: "1300px",
      margin: "0 auto",
      padding: isMobile ? "0 14px" : "0 20px",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "280px 1fr",
      gap: isMobile ? "30px" : "40px",
    },

    filter: {
      background: "#fff",
      borderRadius: "20px",
      padding: "24px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
      height: "fit-content",
      position: isMobile ? "static" : "sticky",
      top: "90px",
    },

    filterTitle: {
      fontSize: "14px",
      fontWeight: 800,
      marginBottom: "10px",
    },

    pillWrap: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      marginBottom: "26px",
    },

    pill: {
      padding: "8px 16px",
      borderRadius: "999px",
      border: "1px solid #e5e7eb",
      background: "#f1f5f9",
      fontWeight: 700,
      cursor: "pointer",
      fontSize: "13px",
      userSelect: "none",
    },

    slider: {
      width: "100%",
      accentColor: "#020617",
    },

    priceText: {
      fontWeight: 800,
      marginTop: "8px",
      marginBottom: "20px",
    },

    clearBtn: {
      width: "100%",
      padding: "12px",
      borderRadius: "999px",
      border: "1px dashed #020617",
      background: "#fff",
      fontWeight: 800,
      cursor: "pointer",
    },

    carGrid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(3, 1fr)",
      gap: "32px",
    },

    empty: {
      textAlign: "center",
      fontSize: "16px",
      color: "#64748b",
      marginTop: "40px",
    },

    viewMoreWrap: {
      textAlign: "center",
      marginTop: "50px",
    },

    viewMoreBtn: {
      padding: "14px 40px",
      borderRadius: "999px",
      background: "#020617",
      color: "#fff",
      border: "none",
      fontWeight: 900,
      cursor: "pointer",
    },
  };

  return (
    <>
      <TopBar />
      <Navbar />

      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.breadcrumb}>Home ›› Buy Cars</div>
          <p style={styles.subTitle}>
            Verified cars • Transparent pricing • Trusted sellers
          </p>
        </div>
      </div>

      {/* PAGE */}
      <section style={styles.page}>
        <div style={styles.grid}>
          {/* LEFT FILTER */}
          <aside style={styles.filter}>
            {/* BRAND */}
            <div>
              <div style={styles.filterTitle}>Brand</div>
              <div style={styles.pillWrap}>
                {["Hyundai", "Maruti", "BMW", "Mercedes"].map((b) => (
                  <div
                    key={b}
                    style={{
                      ...styles.pill,
                      background:
                        filters.brand === b ? "#020617" : "#f1f5f9",
                      color:
                        filters.brand === b ? "#fff" : "#020617",
                    }}
                    onClick={() =>
                      setFilters((p) => ({
                        ...p,
                        brand: p.brand === b ? "" : b,
                      }))
                    }
                  >
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* FUEL */}
            <div>
              <div style={styles.filterTitle}>Fuel Type</div>
              <div style={styles.pillWrap}>
                {["Petrol", "Diesel"].map((f) => (
                  <div
                    key={f}
                    style={{
                      ...styles.pill,
                      background:
                        filters.fuel === f ? "#020617" : "#f1f5f9",
                      color:
                        filters.fuel === f ? "#fff" : "#020617",
                    }}
                    onClick={() =>
                      setFilters((p) => ({
                        ...p,
                        fuel: p.fuel === f ? "" : f,
                      }))
                    }
                  >
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* PRICE */}
            <div>
              <div style={styles.filterTitle}>Max Price</div>
              <input
                type="range"
                min="100000"
                max="10000000"
                step="50000"
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters((p) => ({
                    ...p,
                    maxPrice: Number(e.target.value),
                  }))
                }
                style={styles.slider}
              />
              <div style={styles.priceText}>
                ₹ {filters.maxPrice.toLocaleString()}
              </div>
            </div>

            {/* CLEAR */}
            <button
              style={styles.clearBtn}
              onClick={() =>
                setFilters({
                  brand: "",
                  fuel: "",
                  maxPrice: 10000000,
                })
              }
            >
              Clear All Filters
            </button>
          </aside>

          {/* RIGHT GRID */}
          <div>
            {carsToShow.length === 0 ? (
              <div style={styles.empty}>No cars found</div>
            ) : (
              <div style={styles.carGrid}>
                {carsToShow.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )}

            {visibleCount < filteredCars.length && (
              <div style={styles.viewMoreWrap}>
                <button
                  style={styles.viewMoreBtn}
                  onClick={() => setVisibleCount((p) => p + 12)}
                >
                  View More Cars
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
