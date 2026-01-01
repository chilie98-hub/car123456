import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaYoutube,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  const styles = {
    footer: {
      backgroundColor: "#020617",
      color: "#cbd5e1",
      padding: "70px 20px 30px",
    },

    container: {
      maxWidth: "1300px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1.2fr",
      gap: "50px",
    },

    heading: {
      fontSize: "17px",
      fontWeight: 700,
      marginBottom: "16px",
      color: "#ffffff",
    },

    desc: {
      fontSize: "14px",
      lineHeight: 1.8,
      color: "#94a3b8",
      marginBottom: "20px",
    },

    address: {
      fontSize: "14px",
      lineHeight: 1.8,
      color: "#94a3b8",
    },

    socialWrap: {
      display: "flex",
      gap: "14px",
      marginTop: "18px",
    },

    socialIcon: {
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      backgroundColor: "#0f172a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#ffffff",
      fontSize: "14px",
      cursor: "pointer",
      textDecoration: "none",
    },

    linkList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      fontSize: "14px",
    },

    link: {
      textDecoration: "none",
      color: "#cbd5e1",
    },

    contactText: {
      fontSize: "14px",
      marginBottom: "12px",
      color: "#cbd5e1",
      lineHeight: 1.6,
    },

    bottom: {
      marginTop: "50px",
      paddingTop: "20px",
      borderTop: "1px solid #1e293b",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      fontSize: "13px",
      color: "#64748b",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* LEFT – ABOUT + ADDRESS */}
        <div>
          <div style={styles.heading}>CarDealer</div>
          <p style={styles.desc}>
            CarDealer Private Limited is a fast-growing used car platform
            offering verified vehicles, transparent pricing, and smooth
            ownership transfer. We aim to deliver a reliable and stress-free
            car buying and selling experience.
          </p>

          {/* Social Icons */}
          <div style={styles.socialWrap}>
            <a href="#" style={styles.socialIcon}><FaFacebookF /></a>
            <a href="#" style={styles.socialIcon}><FaTwitter /></a>
            <a href="#" style={styles.socialIcon}><FaInstagram /></a>
            <a href="#" style={styles.socialIcon}><FaYoutube /></a>
          </div>
        </div>

        {/* CENTER – QUICK LINKS */}
        <div>
          <div style={styles.heading}>Quick Links</div>
          <ul style={styles.linkList}>
            <li><Link to="/" style={styles.link}>Home</Link></li>
            <li><Link to="/buy-car" style={styles.link}>Buy Cars</Link></li>
            <li><Link to="/sell-car" style={styles.link}>Sell Car</Link></li>
            <li><Link to="/why-us" style={styles.link}>Why Us</Link></li>
            <li><Link to="/contact" style={styles.link}>Contact</Link></li>
            <li><Link to="/privacy" style={styles.link}>Privacy Policy</Link></li>
            <li><Link to="/terms" style={styles.link}>Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* RIGHT – ADDRESS + CONTACT */}
        <div>
          <div style={styles.heading}>Address</div>

          <div style={styles.contactText}>
            📍 CarDealer Private Limited<br />
            Office No. 152, SG Highway,<br />
            Opp. Toyota Showroom,<br />
            Ahmedabad, Gujarat – 380015
          </div>

          <div style={styles.contactText}>✉ info@cardealer.com</div>
          <div style={styles.contactText}>📞 +91 99999 99999 (Office)</div>
          <div style={styles.contactText}>📞 +91 98999 991999 (Finance)</div>
          <div style={styles.contactText}>📞 +91 90999 599999 (Insurance)</div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div style={styles.bottom}>
        <div>
          © {new Date().getFullYear()} CarDealer Private Limited. All rights reserved.
        </div>
        <div>
          Developed By : <span style={{ color: "#38bdf8" }}>XYZ Technologies</span>
        </div>
      </div>
    </footer>
  );
}
