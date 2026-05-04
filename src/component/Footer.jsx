import { FaInstagram, FaTiktok } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const linkStyle = {
    color: "#d1d5db",
    textDecoration: "none",
    width: "fit-content",
    borderBottom: "2px solid transparent",
    transition: "0.3s"
  };

  const handleLinkMouseEnter = (e) => {
    e.currentTarget.style.color = "#fff";
    e.currentTarget.style.borderBottom = "2px solid #facc15";
  };

  const handleLinkMouseLeave = (e) => {
    e.currentTarget.style.color = "#d1d5db";
    e.currentTarget.style.borderBottom = "2px solid transparent";
  };

  return (
    <footer
      style={{
        backgroundColor: "#000",
        color: "#d1d5db",
        padding: "50px 60px 20px",
        fontFamily: "inherit",
      }}
    >
      {/* Top Divider */}
      <div
        style={{
          height: "6px",
          background: "rgba(255,255,255,0.1)",
          marginBottom: "20px",
        }}
      />

      {/* Main Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 1.4fr",
          gap: "20px",
        }}
      >
{/* Brand */}
<div>
  <h2
    style={{
      fontSize: "24px",
      fontWeight: "800",
      marginBottom: "14px",
    }}
  >
    THE REAL <span style={{ color: "#facc15" }}>THING</span>
  </h2>

  <p
    style={{
      color: "#9ca3af",
      lineHeight: "1.6",
      maxWidth: "300px",
      marginBottom: "16px",
    }}
  >
    Carefully curated gift boxes for every occasion.
  </p>

  <div style={{ display: "flex", gap: "18px", fontSize: "22px" }}>

    {/* INSTAGRAM */}
    <a
      href="https://www.instagram.com/the__realthing_"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#d1d5db", transition: "0.3s" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#facc15")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#d1d5db")}
    >
      <FaInstagram />
    </a>
    {/* TIKTOK */}
    <a
      href="https://www.tiktok.com/@the__realthing_"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#d1d5db", transition: "0.3s" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#facc15")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#d1d5db")}
    >
      <FaTiktok />
    </a>
  </div>
</div>

{/* Quick Links */}
        <div>
          <h4 style={{ color: "#fff", fontWeight: "700", marginBottom: "12px" }}>
            Quick Links
          </h4>
          <div
            style={{
              width: "35px",
              height: "2px",
              backgroundColor: "#facc15",
              marginBottom: "14px",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

            {/* SHOP ALL */}
            <Link
              to="/shop"
              style={linkStyle}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Shop All
            </Link>

            {/* BUILD A BOX */}
            <Link
              to="/shop#box"
              style={linkStyle}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Build a Box
            </Link>

            {/* OUR STORY */}
            <Link
              to="/about"
              style={linkStyle}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Our Story
            </Link>

            {/* FAQ */}
            <Link
              to="/faq"
              style={linkStyle}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              FAQs
            </Link>

          </div>
        </div>

        {/* Support */}
        <div>
          <h4 style={{ color: "#fff", fontWeight: "700", marginBottom: "12px" }}>
            Support
          </h4>
          <div
            style={{
              width: "35px",
              height: "2px",
              backgroundColor: "#facc15",
              marginBottom: "14px",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

            <Link
              to="/shipping"
              style={linkStyle}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Shipping & Returns
            </Link>

            <Link
              to="/privacy"
              style={linkStyle}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              style={linkStyle}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Terms of Service
            </Link>

          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: "#fff", fontWeight: "700", marginBottom: "12px" }}>
            Contact
          </h4>

          <div
            style={{
              width: "35px",
              height: "2px",
              backgroundColor: "#facc15",
              marginBottom: "14px",
            }}
          />

          <p style={{ marginBottom: "12px", lineHeight: "1.5" }}>
           Pick up store: 29 Akinkumi Street, Surulere, Lagos
          </p>

          <p style={{ marginBottom: "12px" }}>
            07071965011
          </p>

          <p> thereallthing@gmail.com</p>
        </div>
      </div>

      {/* Bottom Divider */}
      <div
        style={{
          height: "1px",
          background: "rgba(255,255,255,0.1)",
          margin: "40px 0 20px",
        }}
      />

      {/* Copyright */}
      <p
        style={{
          textAlign: "center",
          fontSize: "13px",
          color: "#6b7280",
        }}
      >
        © 2026 The Real Thing.
      </p>
    </footer>
  );
};

export default Footer;
