import NavBar from "../component/NavBar";
import Footer from "../component/Footer";

const Shipping = () => {
  return (
    <div style={{ background: "#000", color: "white", minHeight: "100vh" }}>
      <NavBar />

      <div style={{ padding: "80px 60px", maxWidth: "800px" }}>
        <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
          Shipping & Returns
        </h1>

        <p style={{ color: "#9ca3af", lineHeight: "1.8" }}>
          We deliver across Lagos and nationwide. Orders are processed within
          24–48 hours. Delivery timelines vary depending on your location.
          <br /><br />
          If you’re not satisfied with your order, you can request a return
          within 3 days of delivery. Items must be unused and in original
          packaging.
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Shipping;