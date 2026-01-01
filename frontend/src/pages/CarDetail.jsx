import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { cars } from "../data/cars";
import { premiumCars } from "../data/premiumCars";
import TopBar from "../components/header/TopBar";
import Navbar from "../components/header/Navbar";
import Footer from "../components/Footer";
import {
  FaGasPump,
  FaRoad,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCogs,
  FaPaintBrush,
  FaUser,
  FaCheckCircle,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
const [hoveredId, setHoveredId] = useState(null);

  const allCars = [...cars, ...premiumCars];
  const car = allCars.find((c) => String(c.id) === String(id));

  if (!car) {
    return <h2 style={{ padding: 100, textAlign: "center" }}>Car not found</h2>;
  }

  const [activeImage, setActiveImage] = useState(car.images[0]);

  const similarCars = allCars
    .filter((c) => c.brand === car.brand && c.id !== car.id)
    .slice(0, 3);

  return (
    <>
    <TopBar></TopBar>
    <Navbar></Navbar>
      {/* HEADER */}
      <div style={headerBar}>
        <h1 style={headerTitle}>
          {car.brand} {car.model} ({car.year})
        </h1>
        <p style={headerSub}>Verified • Best Price • Ready for Transfer</p>
      </div>

      <div style={container}>
        {/* TOP GRID */}
        <div style={topGrid}>
          {/* LEFT */}
          <div>
            <img src={activeImage} alt={car.model} style={heroImage} />

            <div style={thumbRow}>
              {car.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="thumb"
                  onClick={() => setActiveImage(img)}
                  style={{
                    ...thumb,
                    border:
                      activeImage === img
                        ? "2px solid #020617"
                        : "1px solid #e5e7eb",
                  }}
                />
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div style={sideCard}>
            <div style={price}>₹ {car.price.toLocaleString()}</div>

            <div style={quickSpecs}>
              <SpecRow icon={<FaGasPump />} label="Fuel" value={car.fuel} />
              <SpecRow
                icon={<FaRoad />}
                label="KM Driven"
                value={`${car.km.toLocaleString()} km`}
              />
              <SpecRow
                icon={<FaCogs />}
                label="Transmission"
                value={car.transmission}
              />
              <SpecRow
                icon={<FaMapMarkerAlt />}
                label="Registration"
                value={car.regState}
              />
            </div>

            <div style={detailTable}>
              <DetailRow label="Ownership" value={car.ownership} />
              <DetailRow label="Color" value={car.color} />
              <DetailRow label="Insurance" value={car.insurance} />
              <DetailRow label="Mileage" value={car.mileage} />
              <DetailRow label="Engine" value={car.engine} />
            </div>

            <div style={ctaCol}>
              <a href="tel:+919999988888" style={callBtn}>
                <FaPhoneAlt /> Call Dealer
              </a>
              <a
                href="https://wa.me/919999988888"
                target="_blank"
                rel="noreferrer"
                style={whatsappBtn}
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* KEY SPECS */}
        <Section title="Key Specifications">
          <div style={specGrid}>
            <Spec icon={<FaUser />} label="Ownership" value={car.ownership} />
            <Spec icon={<FaPaintBrush />} label="Color" value={car.color} />
            <Spec icon={<FaCalendarAlt />} label="Year" value={car.year} />
            <Spec icon={<FaCogs />} label="Engine" value={car.engine} />
          </div>
        </Section>

        {/* INSPECTION */}
        <Section title="Inspection Report">
          <div style={inspectionGrid}>
            <Check text="Accident Free" value={car.inspection.accidentFree} />
            <Check text="Service History" value={car.inspection.serviceHistory} />
            <Check text={`Tyres: ${car.inspection.tyres}`} />
            <Check text={`Engine: ${car.inspection.engineCondition}`} />
          </div>
        </Section>

        {/* DESCRIPTION */}
        <Section title="Car Description">
          <p style={desc}>{car.description}</p>
        </Section>

        {/* 🔥 SIMILAR CARS – SAME DESIGN AS PREMIUM LISTING */}
 {similarCars.length > 0 && (
  <Section title={`Similar ${car.brand} Cars`}>
    <div style={similarGrid}>
      {similarCars.map((c) => (
       <div
  key={c.id}
  style={{
    ...similarPremiumCard,
    transform: hoveredId === c.id ? "translateY(-8px)" : "translateY(0)",
    boxShadow:
      hoveredId === c.id
        ? "0 28px 65px rgba(0,0,0,0.18)"
        : "0 18px 45px rgba(0,0,0,0.14)",
  }}
  onMouseEnter={() => setHoveredId(c.id)}
  onMouseLeave={() => setHoveredId(null)}
  onClick={() =>navigate(`/cars/${c.id}`)
}
>

          {/* IMAGE */}
          <div style={similarImgWrap}>
            <img
              src={c.images[0]}
              alt={c.model}
              style={similarImg}
            />
          </div>

          {/* CONTENT */}
          <div style={similarBody}>
            <h3 style={similarTitle}>
              {c.brand} {c.model} ({c.year})
            </h3>

            <div style={similarPrice}>
              ₹ {c.price.toLocaleString()}
            </div>

          <div style={similarSpecs}>
  <div style={specItem}>
    <small>YEAR</small>
    <strong>{c.year}</strong>
  </div>

  <div style={specItem}>
    <small>KM</small>
    <strong>{c.km.toLocaleString()}</strong>
  </div>

  <div style={specItem}>
    <small>FUEL</small>
    <strong>{c.fuel}</strong>
  </div>

  <div style={specItem}>
    <small>STATE</small>
    <strong>{c.regState}</strong>
  </div>
</div>

          </div>
        </div>
      ))}
    </div>
  </Section>
)}

      </div>
      <Footer></Footer>
    </>
  );
}

/* ================= COMPONENTS ================= */

const SpecRow = ({ icon, label, value }) => (
  <div style={specRow}>
    {icon} <span>{label}</span> <strong>{value}</strong>
  </div>
);

const DetailRow = ({ label, value }) => (
  <div style={detailRow}>
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

const Section = ({ title, children }) => (
  <div style={{ marginBottom: 60 }}>
    <h3 style={sectionTitle}>{title}</h3>
    {children}
  </div>
);

const Spec = ({ icon, label, value }) => (
  <div style={card}>
    <div style={iconStyle}>{icon}</div>
    <small>{label}</small>
    <strong>{value}</strong>
  </div>
);

const Check = ({ text, value = true }) => (
  <div style={checkRow}>
    <FaCheckCircle color={value ? "#16a34a" : "#9ca3af"} />
    <span>{text}</span>
  </div>
);

/* ================= STYLES ================= */

const headerBar = { background: "#020617", color: "#fff", padding: "32px 20px" };
const headerTitle = { maxWidth: 1300, margin: "0 auto", fontSize: 36, fontWeight: 900 };
const headerSub = { maxWidth: 1300, margin: "6px auto 0", color: "#cbd5e1" };
const container = { maxWidth: 1300, margin: "0 auto", padding: 20 };

const topGrid = {
  display: "grid",
  gridTemplateColumns: "1.3fr 0.9fr",
  gap: 40,
  marginBottom: 60,
};

const heroImage = { width: "100%", height: 440, objectFit: "cover", borderRadius: 22 };
const thumbRow = { display: "flex", gap: 12, marginTop: 14 };
const thumb = { width: 90, height: 60, borderRadius: 10, cursor: "pointer", objectFit: "cover" };

const sideCard = {
  background: "#fff",
  borderRadius: 22,
  padding: 30,
  boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
  position: "sticky",
  top: 100,
};

const price = { fontSize: 34, fontWeight: 900, color: "#16a34a", marginBottom: 24 };
const quickSpecs = { display: "grid", gap: 14 };
const detailTable = { borderTop: "1px solid #e5e7eb", marginTop: 22, paddingTop: 18, display: "grid", gap: 12 };
const detailRow = { display: "flex", justifyContent: "space-between", fontWeight: 600 };
const specRow = { display: "flex", gap: 10, alignItems: "center", fontWeight: 600 };
const ctaCol = { display: "grid", gap: 14, marginTop: 24 };

const callBtn = {
  padding: 14,
  borderRadius: 999,
  background: "#020617",
  color: "#fff",
  textAlign: "center",
  fontWeight: 800,
  textDecoration: "none",
};

const whatsappBtn = {
  padding: 14,
  borderRadius: 999,
  border: "1px solid #020617",
  color: "#020617",
  textAlign: "center",
  fontWeight: 800,
  textDecoration: "none",
};

const sectionTitle = { fontSize: 26, fontWeight: 900, marginBottom: 24 };
const specGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 22 };
const inspectionGrid = { display: "grid", gap: 14 };

const similarGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, 380px)", // 👈 FIXED CARD WIDTH
  gap: 36,
  justifyContent: "center", // 👈 CENTER WHEN 1 CARD
};


/* 🔥 EXACT SAME AS HOME PREMIUM CARD */
const similarPremiumCard = {
  cursor: "pointer",
  borderRadius: 22,
  overflow: "hidden",
  background: "#ffffff",
  boxShadow: "0 18px 45px rgba(0,0,0,0.14)",
  display: "flex",
  flexDirection: "column",
  transition: "transform 0.35s ease, box-shadow 0.35s ease",
};

const similarImgWrap = {
  width: "100%",
  height: 240,            // 👈 fixed premium height
  overflow: "hidden",
};

const similarImg = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const similarBody = {
  padding: "20px 22px",
};

const similarTitle = {
  fontSize: 18,
  fontWeight: 800,
  marginBottom: 6,
};
const specItem = {
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

const similarPrice = {
  color: "#16a34a",
  fontSize: 18,
  fontWeight: 700,
  marginBottom: 10,
};

const similarSpecs = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)", // 👈 ONE ROW
  marginTop: 14,
  paddingTop: 14,
  borderTop: "1px solid #e5e7eb",       // 👈 divider
  fontSize: 13,
  color: "#475569",
  textAlign: "left",
};


const card = {
  padding: 20,
  borderRadius: 18,
  background: "#fff",
  boxShadow: "0 14px 36px rgba(0,0,0,0.12)",
  textAlign: "center",
};

const iconStyle = { fontSize: 32, color: "#2563eb" };
const desc = { color: "#374151", lineHeight: 1.8 };
const checkRow = { display: "flex", alignItems: "center", gap: 10, fontWeight: 600 };
