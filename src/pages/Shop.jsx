import NavBar from "../component/NavBar";
import Footer from "../component/Footer";
import boxImage from "../assets/box.JPG";
import giftItems from "../assets/gift-items.JPG";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = [
  {
    id: 1,
    title: "GIFT BOXES",
    subtitle: "Mini · Classic · Premium",
    description: "Three tiers of curated boxes, each packed with premium items your man will love. All presentation-ready.",
    tag: "From ₦7,000",
    img: boxImage,
    route: "/boxes",
    accent: "#facc15",
  },
  {
    id: 2,
    title: "GIFT ITEMS & BUNDLES",
    subtitle: "Jerseys · Bundles · Custom Sets",
    description: "44+ curated gift bundles — from single jerseys to luxury all-in-one sets. Build your own or pick a favourite.",
    tag: "From ₦29,500",
    img: giftItems,
    route: "/gifts",
    accent: "#60a5fa",
  },
];

const Shop = () => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ backgroundColor: "#000", minHeight: "100vh", color: "white" }}>
      <NavBar />

      {/* ── PAGE HEADER ── */}
      <div style={{ textAlign: "center", padding: "70px 24px 20px" }}>
        <div style={{
          display: "inline-block",
          background: "rgba(250,204,21,0.1)",
          border: "1px solid rgba(250,204,21,0.25)",
          borderRadius: "100px",
          padding: "5px 20px",
          fontSize: "11px",
          letterSpacing: "3px",
          color: "#facc15",
          fontWeight: "600",
          marginBottom: "20px",
        }}>
          BROWSE COLLECTION
        </div>

        <h1 style={{
          fontSize: "clamp(36px, 6vw, 60px)",
          fontWeight: "900",
          margin: "0 0 16px",
          letterSpacing: "-0.5px",
        }}>
          WHAT ARE YOU{" "}
          <span style={{ color: "#facc15" }}>GIFTING?</span>
        </h1>

        <p style={{
          color: "#6b7280",
          fontSize: "17px",
          maxWidth: "480px",
          margin: "0 auto",
          lineHeight: "1.6",
        }}>
          Choose your path — a ready-made box or a handpicked gift bundle.
          Either way, he'll love it.
        </p>
      </div>

      {/* ── CATEGORY CARDS ── */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "32px",
        padding: "60px 40px 80px",
        flexWrap: "wrap",
      }}>
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => navigate(cat.route)}
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              width: "480px",
              borderRadius: "20px",
              overflow: "hidden",
              cursor: "pointer",
              position: "relative",
              border: hovered === cat.id
                ? `1px solid ${cat.accent}60`
                : "1px solid rgba(255,255,255,0.07)",
              boxShadow: hovered === cat.id
                ? `0 0 60px ${cat.accent}25, 0 20px 60px rgba(0,0,0,0.5)`
                : "0 8px 40px rgba(0,0,0,0.4)",
              transition: "all 0.4s ease",
              transform: hovered === cat.id ? "translateY(-6px)" : "translateY(0)",
              background: "#0a0a0a",
            }}
          >
            {/* IMAGE */}
            <div style={{ position: "relative", height: "340px", overflow: "hidden" }}>
              <img
                src={cat.img}
                alt={cat.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.6s ease",
                  transform: hovered === cat.id ? "scale(1.06)" : "scale(1)",
                  filter: "brightness(70%)",
                }}
              />
              {/* GRADIENT */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.95) 100%)",
              }} />

              {/* PRICE TAG */}
              <div style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: cat.accent,
                color: "#000",
                fontWeight: "800",
                fontSize: "12px",
                letterSpacing: "0.5px",
                padding: "5px 14px",
                borderRadius: "100px",
              }}>
                {cat.tag}
              </div>
            </div>

            {/* TEXT CONTENT */}
            <div style={{ padding: "24px 28px 28px" }}>
              <p style={{
                fontSize: "11px",
                letterSpacing: "2px",
                color: cat.accent,
                fontWeight: "600",
                margin: "0 0 8px",
              }}>
                {cat.subtitle}
              </p>

              <h2 style={{
                fontSize: "22px",
                fontWeight: "900",
                margin: "0 0 12px",
                letterSpacing: "0.5px",
              }}>
                {cat.title}
              </h2>

              <p style={{
                fontSize: "14px",
                color: "#9ca3af",
                lineHeight: "1.65",
                margin: "0 0 20px",
              }}>
                {cat.description}
              </p>

              {/* CTA ROW */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}>
                <span style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  color: hovered === cat.id ? cat.accent : "white",
                  letterSpacing: "1px",
                  transition: "color 0.3s",
                }}>
                  EXPLORE →
                </span>

                <div style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: `1px solid ${hovered === cat.id ? cat.accent : "rgba(255,255,255,0.15)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s",
                  background: hovered === cat.id ? `${cat.accent}15` : "transparent",
                }}>
                  <span style={{ color: hovered === cat.id ? cat.accent : "#9ca3af", fontSize: "16px" }}>→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── BOTTOM TRUST STRIP ── */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "40px 24px",
        display: "flex",
        justifyContent: "center",
        gap: "64px",
        flexWrap: "wrap",
      }}>
        {[
          { text: "Premium Packaging" },
          { text: "Nationwide Delivery" },
          { text: "Curated with Love" },
          { text: "Secure Payments" },
        ].map((item) => (
          <div key={item.text} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "20px" }}>{item.icon}</span>
            <span style={{ fontSize: "13px", color: "#6b7280", fontWeight: "500", letterSpacing: "0.5px" }}>
              {item.text}
            </span>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Shop;