import heroImage from '../assets/hero.JPG';
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "100vh",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      color: "white",
    }}>

      {/* BACKGROUND IMAGE */}
      <img
        src={heroImage}
        alt="Hero Background"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "grayscale(60%) brightness(35%)",
          transform: "scale(1.05)",
          transition: "transform 8s ease",
        }}
      />

      {/* LAYERED GRADIENT OVERLAYS */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.85) 100%)",
      }} />
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,1) 100%)",
      }} />

      {/* DECORATIVE TOP LINE */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "1px",
        height: "80px",
        background: "linear-gradient(to bottom, transparent, #facc15)",
      }} />

      {/* MAIN CONTENT */}
      <div style={{ position: "relative", maxWidth: "900px", padding: "0 30px" }}>

        {/* EYEBROW TAG */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(250,204,21,0.1)",
          border: "1px solid rgba(250,204,21,0.3)",
          borderRadius: "100px",
          padding: "6px 18px",
          marginBottom: "32px",
          fontSize: "12px",
          letterSpacing: "3px",
          color: "#facc15",
          fontWeight: "600",
        }}>
          <span style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: "#facc15", display: "inline-block",
          }} />
          PREMIUM GIFTING EXPERIENCE
        </div>

        {/* HEADLINE */}
        <h1 style={{
          fontSize: "clamp(48px, 8vw, 80px)",
          fontWeight: "900",
          lineHeight: "1.05",
          marginBottom: "28px",
          letterSpacing: "-1px",
        }}>
          THE ART OF
          <br />
          <span style={{
            color: "#facc15",
            position: "relative",
            display: "inline-block",
          }}>
            GIFTING HIM
            {/* UNDERLINE ACCENT */}
            <span style={{
              position: "absolute",
              bottom: "-6px",
              left: 0,
              width: "100%",
              height: "3px",
              background: "linear-gradient(to right, #facc15, transparent)",
              borderRadius: "2px",
            }} />
          </span>
        </h1>

        {/* SUBHEADING */}
        <p style={{
          fontSize: "clamp(16px, 2.5vw, 20px)",
          color: "#9ca3af",
          marginBottom: "50px",
          maxWidth: "560px",
          margin: "0 auto 50px",
          lineHeight: "1.7",
          fontWeight: "300",
          letterSpacing: "0.3px",
        }}>
          Luxury gifting brand for Kings...
        </p>

        {/* CTA BUTTONS */}
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate("/shop")}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(250,204,21,0.4)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(250,204,21,0.2)";
            }}
            style={{
              backgroundColor: "#facc15",
              color: "#000",
              padding: "18px 52px",
              fontSize: "15px",
              fontWeight: "800",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              letterSpacing: "2.5px",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 20px rgba(250,204,21,0.2)",
            }}
          >
            START GIFTING
          </button>

          <button
            onClick={() => navigate("/about")}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "translateY(0)";
            }}
            style={{
              backgroundColor: "transparent",
              color: "white",
              padding: "18px 36px",
              fontSize: "15px",
              fontWeight: "600",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: "6px",
              cursor: "pointer",
              letterSpacing: "1.5px",
              transition: "all 0.3s ease",
            }}
          >
            OUR STORY
          </button>
        </div>

        {/* STATS ROW */}
        <div style={{
          display: "flex",
          gap: "48px",
          justifyContent: "center",
          marginTop: "72px",
          flexWrap: "wrap",
        }}>
          {[
            { number: "200+", label: "Happy Customers" },
            { number: "44+", label: "Gift Bundles" },
            { number: "100%", label: "Quality Assured" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{
                fontSize: "28px",
                fontWeight: "900",
                color: "#facc15",
                letterSpacing: "-0.5px",
              }}>
                {stat.number}
              </div>
              <div style={{
                fontSize: "12px",
                color: "#6b7280",
                letterSpacing: "1.5px",
                marginTop: "4px",
                fontWeight: "500",
              }}>
                {stat.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div style={{
        position: "absolute",
        bottom: "32px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        opacity: 0.5,
      }}>
        <div style={{
          width: "1px",
          height: "40px",
          background: "linear-gradient(to bottom, transparent, white)",
          animation: "pulse 2s infinite",
        }} />
        <span style={{ fontSize: "10px", letterSpacing: "2px", color: "white" }}>SCROLL</span>
      </div>

    </div>
  );
};

export default Hero;