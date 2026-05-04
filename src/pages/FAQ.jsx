import { useState } from "react";
import NavBar from "../component/NavBar";
import Footer from "../component/Footer";

const faqs = [
  {
    q: "WHERE IS YOUR STORE?",
    a: "29, Akinkumi Street, Off Surulere, Lagos, Nigeria.",
  
  },
  {
    q: "CAN I GET IT TODAY?",
    a: "Yes! Same-day delivery is available depending on your location in Lagos. Place your order early to guarantee same-day fulfilment.",
  },
  {
    q: "DOES IT COME IN A BOX?",
    a: "Absolutely. Every order is packed in a carefully curated premium box — presentation is part of the gift.",
  },
  {
    q: "CAN I CURATE MY OWN GIFT BUNDLE?",
    a: "Of course! That is one of the unique things about The Real Thing. Reach out to us and we'll build something personal together.",
    
  },
  {
    q: "DO YOU DELIVER OUTSIDE LAGOS?",
    a: "Yes we do! We ship nationwide across Nigeria. Delivery fees vary by region and are displayed at checkout.",
  
  },
  {
    q: "CAN I ADD JERSEY CUSTOMIZATION?",
    a: "Yes! During checkout you can add a name and number print to any jersey for an additional ₦7,000. Your rider brings it ready.",
  
  },
  {
    q: "WHAT PAYMENT METHODS DO YOU ACCEPT?",
    a: "We accept card payments, bank transfers, and USSD — all processed securely through Paystack. Your money is safe.",
    
  },
];

const FAQItem = ({ faq, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        borderRadius: "14px",
        border: open ? "1px solid rgba(250,204,21,0.4)" : "1px solid rgba(255,255,255,0.07)",
        background: open ? "rgba(250,204,21,0.04)" : "rgba(255,255,255,0.02)",
        overflow: "hidden",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
    >
      {/* QUESTION ROW */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "22px 26px",
      }}>
        {/* ICON BUBBLE */}
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "10px",
          background: open ? "rgba(250,204,21,0.15)" : "rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "18px",
          flexShrink: 0,
          transition: "0.3s",
        }}>
          {faq.icon}
        </div>

        <span style={{
          flex: 1,
          fontSize: "15px",
          fontWeight: "700",
          letterSpacing: "0.8px",
          color: open ? "#facc15" : "white",
          transition: "color 0.3s",
        }}>
          {faq.q}
        </span>

        {/* CHEVRON */}
        <div style={{
          width: "28px",
          height: "28px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "transform 0.3s, border-color 0.3s",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
          borderColor: open ? "rgba(250,204,21,0.4)" : "rgba(255,255,255,0.12)",
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4L6 8L10 4" stroke={open ? "#facc15" : "#9ca3af"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* ANSWER */}
      <div style={{
        maxHeight: open ? "200px" : "0px",
        overflow: "hidden",
        transition: "max-height 0.35s ease",
      }}>
        <p style={{
          margin: 0,
          padding: "0 26px 22px 82px",
          fontSize: "15px",
          lineHeight: "1.75",
          color: "#9ca3af",
        }}>
          {faq.a}
        </p>
      </div>
    </div>
  );
};

const FAQ = () => {
  return (
    <div style={{ background: "#000", minHeight: "100vh", color: "white" }}>
      <NavBar />

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "80px 24px 100px" }}>

        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{
            display: "inline-block",
            background: "rgba(250,204,21,0.1)",
            border: "1px solid rgba(250,204,21,0.25)",
            borderRadius: "100px",
            padding: "6px 20px",
            fontSize: "11px",
            letterSpacing: "3px",
            color: "#facc15",
            fontWeight: "600",
            marginBottom: "20px",
          }}>
            GOT QUESTIONS?
          </div>

          <h1 style={{
            fontSize: "clamp(32px, 6vw, 52px)",
            fontWeight: "900",
            margin: "0 0 16px",
            letterSpacing: "-0.5px",
          }}>
            WE HAVE{" "}
            <span style={{ color: "#facc15" }}>ANSWERS</span>
          </h1>

          <p style={{
            color: "#6b7280",
            fontSize: "16px",
            lineHeight: "1.6",
            margin: 0,
            maxWidth: "460px",
            marginInline: "auto",
          }}>
            Everything you need to know about ordering, delivery, and customisation.
          </p>
        </div>

        {/* FAQ ITEMS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div style={{
          marginTop: "60px",
          padding: "32px",
          borderRadius: "16px",
          background: "linear-gradient(135deg, rgba(250,204,21,0.08), rgba(250,204,21,0.02))",
          border: "1px solid rgba(250,204,21,0.2)",
          textAlign: "center",
        }}>
          <p style={{ color: "#9ca3af", margin: "0 0 6px", fontSize: "14px" }}>
            Still have questions?
          </p>
          <p style={{ color: "white", fontWeight: "700", fontSize: "18px", margin: "0 0 20px" }}>
            We're happy to help you find the perfect gift.
          </p>
          <a
            href = "https://wa.me/2347071965011"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              background: "#facc15",
              color: "#000",
              padding: "13px 36px",
              borderRadius: "6px",
              fontWeight: "800",
              fontSize: "14px",
              letterSpacing: "1.5px",
              textDecoration: "none",
              transition: "0.2s",
            }}
          >
            CHAT WITH US
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FAQ;
