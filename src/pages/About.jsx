import NavBar from "../component/NavBar";
import Footer from "../component/Footer";

// Free Unsplash photo — woman handing wrapped gift to man, warm & happy
const COUPLE_IMAGE = "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1400&q=80&auto=format&fit=crop";

const values = [
  { title: "Precision", text: "Every bundle is handpicked. No fillers, no fuss, just items he will actually love and use." },
  { title: "Thoughtfulness", text: "We turn the stress of gifting into a joyful experience for the giver and an unforgettable memory for the receiver." },
  { title: "Presentation", text: "Your gift arrives in a premium curated box that makes the moment feel as special as the items inside." },
];

function About() {
  return (
    <div style={{ backgroundColor: "#000", color: "white" }}>
      <NavBar />

      {/* ── HERO STRIP ── */}
      <div style={{
        position: "relative",
        height: "70vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}>
        <img
          src={COUPLE_IMAGE}
          alt="Woman happily gifting her man"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
            filter: "brightness(55%)",
          }}
        />
        {/* GRADIENT FADE TO BLACK */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent 30%, #000 100%)",
        }} />
        {/* TEXT OVER IMAGE */}
        <div style={{
          position: "relative",
          padding: "0 10% 60px",
          maxWidth: "1400px",
          width: "100%",
        }}>
          <div style={{
            display: "inline-block",
            background: "rgba(250,204,21,0.15)",
            border: "1px solid rgba(250,204,21,0.35)",
            borderRadius: "100px",
            padding: "5px 18px",
            fontSize: "11px",
            letterSpacing: "3px",
            color: "#facc15",
            fontWeight: "600",
            marginBottom: "16px",
          }}>
            WHO WE ARE
          </div>
          <h1 style={{
            fontSize: "clamp(42px, 7vw, 72px)",
            fontWeight: "900",
            margin: 0,
            letterSpacing: "-1px",
            lineHeight: 1.05,
          }}>
            OUR{" "}
            <span style={{ color: "#facc15" }}>STORY</span>
          </h1>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 10%" }}>

        {/* TWO-COLUMN LAYOUT */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "start",
          marginBottom: "80px",
        }}>
          {/* LEFT — STORY TEXT */}
          <div>
            <div style={{
              width: "48px",
              height: "3px",
              background: "#facc15",
              borderRadius: "2px",
              marginBottom: "28px",
            }} />

            <p style={{
              fontSize: "18px",
              lineHeight: "1.9",
              color: "#d1d5db",
              marginBottom: "28px",
            }}>
              We understood the struggle of finding the perfect gift for the man you care deeply about. The endless search, the uncertainty, the fear of getting it wrong , and the dread of{" "}
              <em style={{ color: "#facc15", fontStyle: "normal" }}>"What I ordered vs What I got."</em>
            </p>

            <p style={{
              fontSize: "18px",
              lineHeight: "1.9",
              color: "#d1d5db",
              marginBottom: "28px",
            }}>
              We set out to change that. We believe gifting is an art form, a way to express love, appreciation, and connection. Our mission is to curate a selection of premium items that modern men actually want and use.
            </p>

            <p style={{
              fontSize: "18px",
              lineHeight: "1.9",
              color: "#d1d5db",
            }}>
              We are passionate about helping you find the perfect gift that resonates with your man's unique style and personality. Whether it's a special occasion or just because — we are here to make gifting{" "}
              <span style={{ color: "#facc15", fontWeight: "700" }}>an unforgettable experience.</span>
            </p>
          </div>

          {/* RIGHT — PULL QUOTE + STATS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {/* QUOTE CARD */}
            <div style={{
              padding: "32px",
              borderRadius: "16px",
              background: "rgba(250,204,21,0.05)",
              border: "1px solid rgba(250,204,21,0.2)",
              position: "relative",
            }}>
              <div style={{
                fontSize: "64px",
                lineHeight: "1",
                color: "#facc15",
                opacity: 0.3,
                fontFamily: "Georgia, serif",
                position: "absolute",
                top: "10px",
                left: "24px",
              }}>
                "
              </div>
              <p style={{
                fontSize: "20px",
                lineHeight: "1.6",
                color: "white",
                fontWeight: "600",
                fontStyle: "italic",
                margin: "24px 0 16px",
              }}>
                Gifting is how you say what words sometimes can't.
              </p>
              <p style={{ color: "#facc15", fontSize: "13px", fontWeight: "700", letterSpacing: "1px", margin: 0 }}>
                — THE REAL THING
              </p>
            </div>

            {/* MINI STATS */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}>
              {[
                { n: "200+", l: "Happy Customers" },
                { n: "44+", l: "Gift Bundles" },
                { n: "100%", l: "Premium Quality" },
                { n: "24h", l: "Lagos Delivery" },
              ].map((s) => (
                <div key={s.l} style={{
                  padding: "20px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: "26px", fontWeight: "900", color: "#facc15" }}>{s.n}</div>
                  <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "4px", letterSpacing: "0.5px" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── VALUES ROW ── */}
        <div style={{ marginBottom: "80px" }}>
          <h2 style={{
            fontSize: "13px",
            letterSpacing: "3px",
            color: "#6b7280",
            fontWeight: "600",
            marginBottom: "32px",
          }}>
            WHAT DRIVES US
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}>
            {values.map((v) => (
              <div key={v.title} style={{
                padding: "28px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                transition: "border-color 0.2s",
              }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(250,204,21,0.3)"}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}
              >
                <div style={{ fontSize: "28px", marginBottom: "14px" }}>{v.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#facc15", marginBottom: "10px" }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#9ca3af", lineHeight: "1.7", margin: 0 }}>
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA STRIP ── */}
        <div style={{
          borderRadius: "20px",
          background: "linear-gradient(135deg, rgba(250,204,21,0.12), rgba(250,204,21,0.03))",
          border: "1px solid rgba(250,204,21,0.25)",
          padding: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "24px",
        }}>
          <div>
            <h3 style={{ fontSize: "24px", fontWeight: "800", margin: "0 0 8px" }}>
              Ready to make him feel special?
            </h3>
            <p style={{ color: "#9ca3af", margin: 0, fontSize: "15px" }}>
              Browse our curated bundles or build your own.
            </p>
          </div>
          <a
            href="/shop"
            style={{
              display: "inline-block",
              background: "#facc15",
              color: "#000",
              padding: "16px 44px",
              borderRadius: "6px",
              fontWeight: "800",
              fontSize: "14px",
              letterSpacing: "2px",
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            START GIFTING
          </a>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default About;
