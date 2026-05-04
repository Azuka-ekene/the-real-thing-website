import NavBar from "../component/NavBar";
import Footer from "../component/Footer";

const Terms = () => {
  return (
    <div style={{ background: "#000", color: "white", minHeight: "100vh" }}>
      <NavBar />

      <div style={{ padding: "80px 60px", maxWidth: "800px" }}>
        <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
          Terms of Service
        </h1>

        <p style={{ color: "#9ca3af", lineHeight: "1.8" }}>
          By using The Real Thing, you agree to our terms.
          <br /><br />
          All purchases are subject to availability. We reserve the right to
          update prices, products, and policies at any time.
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Terms;