import NavBar from "../component/NavBar";
import Footer from "../component/Footer";

const Privacy = () => {
  return (
    <div style={{ background: "#000", color: "white", minHeight: "100vh" }}>
      <NavBar />

      <div style={{ padding: "80px 60px", maxWidth: "800px" }}>
        <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
          Privacy Policy
        </h1>

        <p style={{ color: "#9ca3af", lineHeight: "1.8" }}>
          We respect your privacy. Your personal information is used only to
          process orders and improve your experience.
          <br /><br />
          We do not sell or share your data with third parties.
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Privacy;