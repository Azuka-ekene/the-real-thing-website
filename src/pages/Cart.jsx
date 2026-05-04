import { useContext, useState } from "react";
import NavBar from "../component/NavBar";
import Footer from "../component/Footer";
import { CartContext } from "../context/CartContext";
import CheckoutModal from "../component/CheckoutModal";

// ── LAGOS LOCATIONS (Within Lagos) ──
const LAGOS_LOCATIONS = [
  { name: "I'm picking up", cost: 0 },
  { name: "Abbattoir", cost: 6000 },
  { name: "Abijo (Lekki)", cost: 6000 },
  { name: "Abule Tailor", cost: 6000 },
  { name: "Adamo Town (Ikorodu)", cost: 6000 },
  { name: "Adekunle", cost: 3500 },
  { name: "Adeniran Ogunsanya", cost: 3000 },
  { name: "Adeniyi Jones", cost: 4000 },
  { name: "Adura", cost: 3500 },
  { name: "Aga", cost: 6000 },
  { name: "Aga (Ikorodu)", cost: 6000 },
  { name: "Agbede (Ikorodu)", cost: 6000 },
  { name: "Agege", cost: 4000 },
  { name: "Agidingbi", cost: 4000 },
  { name: "Agric (Ikorodu)", cost: 6000 },
  { name: "Aguda", cost: 3000 },
  { name: "Ahmadiya", cost: 5000 },
  { name: "Ajaguro (Ikorodu)", cost: 6000 },
  { name: "Ajah", cost: 6000 },
  { name: "Ajala", cost: 4000 },
  { name: "Ajao Estate", cost: 4000 },
  { name: "Ajegunle", cost: 5000 },
  { name: "Akasholori (Ikorodu)", cost: 6000 },
  { name: "Akasoleri (Ikorodu)", cost: 6000 },
  { name: "Akerele", cost: 3000 },
  { name: "Akoka", cost: 3000 },
  { name: "Alaba intl", cost: 7000 },
  { name: "Alagbado", cost: 7000 },
  { name: "Alaka", cost: 4000 },
  { name: "Alaka Estate", cost: 4000 },
  { name: "Alakuko", cost: 6000 },
  { name: "Alapere", cost: 4000 },
  { name: "Alausa", cost: 4000 },
  { name: "Allen", cost: 4000 },
  { name: "Amje", cost: 4000 },
  { name: "Amukoko", cost: 4500 },
  { name: "Anthony", cost: 3500 },
  { name: "Apapa", cost: 5000 },
  { name: "Apapa GRA", cost: 5000 },
  { name: "Apapa Jetty", cost: 5000 },
  { name: "Apapa Port", cost: 5000 },
  { name: "Apapa Sea school", cost: 5000 },
  { name: "Apapa Warehouse", cost: 5000 },
  { name: "Apapa road", cost: 5000 },
  { name: "Apapa-Oshodi-expressway", cost: 4000 },
  { name: "Apongbon (Lagos island)", cost: 4000 },
  { name: "Awolowo Way", cost: 4000 },
  { name: "Awori", cost: 4000 },
  { name: "Awoyaya", cost: 6000 },
  { name: "Awoyaya (Lekki)", cost: 7000 },
  { name: "Ayangure (Ikorodu)", cost: 6000 },
  { name: "Badagry", cost: 8000 },
  { name: "Balogun (Lagos Island)", cost: 4000 },
  { name: "Balongun Estate (Ikorodu)", cost: 6000 },
  { name: "Bariga", cost: 4000 },
  { name: "Barracks (surulere)", cost: 3000 },
  { name: "Benson (Ikorodu)", cost: 6000 },
  { name: "Berger", cost: 5500 },
  { name: "Berger (Apapa)", cost: 6000 },
  { name: "Bode Thomas", cost: 3000 },
  { name: "Bogije (Lekki)", cost: 7000 },
  { name: "Bolade (oshodi)", cost: 3000 },
  { name: "Broad street (Lagos Island)", cost: 4000 },
  { name: "Burma Road", cost: 4500 },
  { name: "CMS (Lagos Island)", cost: 4000 },
  { name: "Calcutta", cost: 5000 },
  { name: "Cele", cost: 3500 },
  { name: "Cement", cost: 4000 },
  { name: "Charlie Bov", cost: 4000 },
  { name: "Chevron (lekki)", cost: 5000 },
  { name: "Coker", cost: 5000 },
  { name: "Container (Lekki)", cost: 5500 },
  { name: "Costain", cost: 4000 },
  { name: "Daleko", cost: 7000 },
  { name: "Dolphin (Lagos Island)", cost: 5000 },
  { name: "Dopemu", cost: 5000 },
  { name: "Ebute (Ikorodu)", cost: 6000 },
  { name: "Ebute Ero (Lagos Island)", cost: 5000 },
  { name: "Ebute Ipakodo (Ikorodu)", cost: 6000 },
  { name: "Ebute Metta", cost: 4500 },
  { name: "Ebute Metta (Ikorodu)", cost: 6000 },
  { name: "Egbeda", cost: 5000 },
  { name: "Ejibo", cost: 5500 },
  { name: "Eleko (Lekki)", cost: 8000 },
  { name: "Epe", cost: 8000 },
  { name: "Eyita (Ikorodu)", cost: 6000 },
  { name: "Fadeyi", cost: 4000 },
  { name: "Federal Low Cost (Ikorodu)", cost: 7000 },
  { name: "Festac", cost: 5000 },
  { name: "Festac phase 2", cost: 6000 },
  { name: "Fola Agoro", cost: 4000 },
  { name: "GRA (Apapa)", cost: 6000 },
  { name: "Gbagada", cost: 4500 },
  { name: "Gberigbe (Ikorodu)", cost: 6000 },
  { name: "Gbogije (Lekki)", cost: 8000 },
  { name: "General", cost: 4000 },
  { name: "Habukum", cost: 5000 },
  { name: "Housing Estate (Ikorodu)", cost: 7000 },
  { name: "IJU", cost: 6000 },
  { name: "Iba new site", cost: 7000 },
  { name: "Ibafon (Apapa)", cost: 6000 },
  { name: "Ibeju lekki", cost: 8000 },
  { name: "Ibru Boulevard (Creek Road)", cost: 5000 },
  { name: "Idi-Araba", cost: 4000 },
  { name: "Idi-Ora", cost: 4000 },
  { name: "Idiroko (Ikorodu)", cost: 6000 },
  { name: "Idumota (Lagos Island)", cost: 4000 },
  { name: "Ifako", cost: 7000 },
  { name: "Ifesowapo Estate (Ikorodu)", cost: 6000 },
  { name: "Igamu", cost: 6000 },
  { name: "Igando", cost: 6000 },
  { name: "Igberigbe (Ikorodu)", cost: 6000 },
  { name: "Igbo Efon", cost: 6000 },
  { name: "Igbo Elerin", cost: 6000 },
  { name: "Igbogbo (Ikorodu)", cost: 6000 },
  { name: "Iiasa", cost: 5000 },
  { name: "Iiupeju", cost: 4000 },
  { name: "Ijaiye", cost: 6000 },
  { name: "Ijede (Ikorodu)", cost: 6000 },
  { name: "Ijede Road (Ikorodu)", cost: 6000 },
  { name: "Ijesha", cost: 3500 },
  { name: "Ikeja", cost: 4000 },
  { name: "Ikorodu", cost: 6000 },
  { name: "Ikorodu Garage", cost: 6000 },
  { name: "Ikota", cost: 6000 },
  { name: "Ikotun", cost: 6000 },
  { name: "Ikoyi", cost: 3000 },
  { name: "Ipaja", cost: 6000 },
  { name: "Ipakodo (Ikorodu)", cost: 6000 },
  { name: "Iponri", cost: 4000 },
  { name: "Irawo (Ikorodu)", cost: 6000 },
  { name: "Isawo (Ikorodu)", cost: 6000 },
  { name: "Isawo Agric (Ikorodu)", cost: 6000 },
  { name: "Iseri Osun", cost: 5000 },
  { name: "Isolo", cost: 4000 },
  { name: "Isoso", cost: 4000 },
  { name: "Italuwo (Ikorodu)", cost: 6000 },
  { name: "Itamaga", cost: 6000 },
  { name: "Itire", cost: 3000 },
  { name: "Iwaya", cost: 4000 },
  { name: "Iyana Iba", cost: 7000 },
  { name: "Jibowu", cost: 4000 },
  { name: "Kaso", cost: 5000 },
  { name: "Ketu", cost: 4500 },
  { name: "Kilo", cost: 3000 },
  { name: "Kirikiri (apapa)", cost: 7000 },
  { name: "Kola", cost: 6000 },
  { name: "Kollington", cost: 5000 },
  { name: "Ladipo (Mushin)", cost: 4000 },
  { name: "Ladipo (Oshodi)", cost: 4000 },
  { name: "Lakowe", cost: 8000 },
  { name: "Lakowe (Lekki)", cost: 8000 },
  { name: "Laspotech", cost: 8000 },
  { name: "Lasu", cost: 8000 },
  { name: "Lawanson", cost: 2000 },
  { name: "Lekki Phase 1", cost: 4000 },
  { name: "Lekki Phase 2", cost: 6000 },
  { name: "Lowa", cost: 6000 },
  { name: "Mafoluku", cost: 4000 },
  { name: "Magodo Phase 1&2", cost: 5000 },
  { name: "Makoko", cost: 4500 },
  { name: "Marine Beach (apapa)", cost: 5000 },
  { name: "Marine Road (apapa)", cost: 5000 },
  { name: "Mary Land", cost: 4000 },
  { name: "Masha", cost: 2500 },
  { name: "Matori", cost: 4000 },
  { name: "Mayfair (Lekki)", cost: 6000 },
  { name: "Maza Maza", cost: 5000 },
  { name: "Meiran", cost: 6000 },
  { name: "Mile 12", cost: 5000 },
  { name: "Moshalasi", cost: 5000 },
  { name: "Mushin", cost: 4000 },
  { name: "Oba Akran", cost: 5000 },
  { name: "Obanikoro", cost: 4000 },
  { name: "Odogunyan", cost: 6500 },
  { name: "Off Owode-Ibeshe road", cost: 8000 },
  { name: "Ogba", cost: 5000 },
  { name: "Ogombo", cost: 7000 },
  { name: "Ogudu", cost: 5000 },
  { name: "Ogunlana Drive", cost: 3000 },
  { name: "Ojo", cost: 6000 },
  { name: "Ojodu", cost: 5500 },
  { name: "Ojota", cost: 4500 },
  { name: "Ojudu (Ikorodu)", cost: 6000 },
  { name: "Ojuelegba", cost: 3000 },
  { name: "Oke Ariya", cost: 6000 },
  { name: "Oke Ira", cost: 5000 },
  { name: "Oke Ota Ona", cost: 6000 },
  { name: "Oke-Eletu", cost: 6000 },
  { name: "Oko Oba", cost: 5000 },
  { name: "Okokomaiko", cost: 8000 },
  { name: "Olosha", cost: 5000 },
  { name: "Omitoro (Ikorodu)", cost: 6500 },
  { name: "Omole Phase 1&2", cost: 5500 },
  { name: "Onike", cost: 4000 },
  { name: "Onipan", cost: 4000 },
  { name: "Opebi", cost: 4000 },
  { name: "Opic", cost: 8000 },
  { name: "Oregun", cost: 4000 },
  { name: "Orile", cost: 5000 },
  { name: "Orile Coker", cost: 6000 },
  { name: "Orile Iganmu", cost: 6000 },
  { name: "Oriokuta (Ikorodu)", cost: 6000 },
  { name: "Osapa", cost: 4000 },
  { name: "Oshodi", cost: 4000 },
  { name: "Owode Oniri (Ikorodu)", cost: 6000 },
  { name: "Owode Onirin (Ikorodu)", cost: 6000 },
  { name: "Oworonshoki", cost: 4000 },
  { name: "Owutu (Ikorodu)", cost: 6000 },
  { name: "Owutu Agric", cost: 6000 },
  { name: "Oyingbo", cost: 4500 },
  { name: "Palm Avenue", cost: 4000 },
  { name: "Palmgroove", cost: 4000 },
  { name: "Papa Ajao", cost: 4000 },
  { name: "Parafa (Ikorodu)", cost: 6000 },
  { name: "Pedros", cost: 4000 },
  { name: "Pen Cinema", cost: 5000 },
  { name: "Sabo", cost: 4000 },
  { name: "Sagamu", cost: 7000 },
  { name: "Salolo", cost: 5000 },
  { name: "Sangotedo", cost: 7000 },
  { name: "Shangisha", cost: 5500 },
  { name: "Shitta", cost: 3000 },
  { name: "Shogunle", cost: 4000 },
  { name: "Sholebo", cost: 5000 },
  { name: "Solomade Estate", cost: 6000 },
  { name: "Surulere", cost: 3000 },
  { name: "Town Centre/Big Blue", cost: 5000 },
  { name: "Town Planning", cost: 4000 },
  { name: "Toyin", cost: 4000 },
  { name: "U-turn", cost: 4500 },
  { name: "VGC", cost: 6000 },
  { name: "Victoria Island", cost: 4000 },
  { name: "Wharf Road", cost: 6000 },
  { name: "Yaba", cost: 4000 },
  { name: "llasamaja", cost: 3000 },
];

// ── OUTSIDE LAGOS REGIONS ──
const OUTSIDE_LAGOS = [
  {
    id: "ss_se",
    group: "South South & South East",

    states: ["Abia", "Akwa Ibom", "Anambra", "Bayelsa", "Cross River", "Delta", "Ebonyi", "Enugu", "Imo", "Rivers"],
    pickup: 5000,
    delivery: 6500,
  },
  {
    id: "sw",
    group: "South West (excl. Lagos)",
    states: ["Edo", "Ekiti", "Ogun", "Ondo", "Osun", "Oyo"],
    pickup: 4900,
    delivery: 6000,
  },
  {
    id: "kwara",
    group: "Kwara",
    states: ["Kwara"],
    pickup: 4500,
    delivery: 5500,
  },
  {
    id: "north",
    group: "North & FCT",
    states: [
      "Abuja (FCT)", "Adamawa", "Bauchi", "Borno", "Gombe",
      "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi",
      "Kogi", "Niger", "Plateau", "Sokoto", "Taraba",
      "Yobe", "Zamfara",
    ],
    pickup: 7000,
    delivery: 9000,
  },
];

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, removeItem } = useContext(CartContext);

  // ── Modal state ──
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("lagos");
  const [locationSearch, setLocationSearch] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);

  // ── Selected delivery ──
  const [selectedLocation, setSelectedLocation] = useState(null);

  // ── Outside Lagos state ──
  const [expandedGroup, setExpandedGroup] = useState(null);
  const [outsideState, setOutsideState] = useState("");

  // ── GPS / Map state ──
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState("");
  const [pinnedCoords, setPinnedCoords] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 6.5244, lng: 3.3792 }); // Default: Lagos

  // ── Computed totals ──
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = selectedLocation ? selectedLocation.cost : 0;
  const total = subtotal + deliveryFee;

  const filteredLagos = LAGOS_LOCATIONS.filter((loc) =>
    loc.name.toLowerCase().includes(locationSearch.toLowerCase())
  );

  // ── Handlers ──
  const handleSelectLagos = (loc) => {
    setSelectedLocation({
      display: `${loc.name} (Within Lagos)`,
      cost: loc.cost,
      region: "lagos",
    });
    closeModal();
  };

  const handleSelectOutside = (group, type) => {
    if (!outsideState) {
      alert("Please select your specific state first");
      return;
    }
    setSelectedLocation({
      display: `${outsideState} — ${type === "pickup" ? "Pickup" : "Delivery"} (${group.group})`,
      cost: type === "pickup" ? group.pickup : group.delivery,
      region: "outside",
      type,
    });
    closeModal();
  };

  const handleGetGPS = () => {
    if (!navigator.geolocation) {
      setGpsError("Geolocation is not supported by your browser.");
      return;
    }
    setGpsLoading(true);
    setGpsError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setMapCenter(coords);
        setPinnedCoords(coords);
        setGpsLoading(false);
      },
      () => {
        setGpsError("Could not get your location. Please allow location access and try again.");
        setGpsLoading(false);
      },
      { timeout: 10000 }
    );
  };

  const closeModal = () => {
    setShowModal(false);
    setLocationSearch("");
    setExpandedGroup(null);
    setOutsideState("");
    setGpsError("");
  };

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${mapCenter.lng - 0.01}%2C${mapCenter.lat - 0.01}%2C${mapCenter.lng + 0.01}%2C${mapCenter.lat + 0.01}&layer=mapnik&marker=${mapCenter.lat}%2C${mapCenter.lng}`;

  // ── STYLES ──
  const page = { backgroundColor: "#000", minHeight: "100vh", color: "white" };

  const container = {
    padding: "60px 80px",
    display: "flex",
    gap: "40px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  const itemCard = {
    display: "flex",
    gap: "20px",
    background: "#111",
    padding: "20px",
    borderRadius: "16px",
    marginBottom: "25px",
    alignItems: "center",
  };

  const qtyBtn = {
    background: "#222",
    color: "white",
    border: "none",
    padding: "6px 14px",
    fontSize: "18px",
    cursor: "pointer",
  };

  const overlay = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.88)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px",
  };

  const modal = {
    background: "#111",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "560px",
    maxHeight: "88vh",
    display: "flex",
    flexDirection: "column",
    border: "1px solid rgba(255,255,255,0.1)",
    overflow: "hidden",
  };

  const tabBar = {
    display: "flex",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    background: "#0a0a0a",
  };

  const tab = (active) => ({
    flex: 1,
    padding: "14px 6px",
    background: "transparent",
    border: "none",
    color: active ? "#facc15" : "#6b7280",
    fontWeight: active ? "bold" : "normal",
    fontSize: "13px",
    cursor: "pointer",
    borderBottom: active ? "2px solid #facc15" : "2px solid transparent",
    transition: "0.2s",
  });

  const searchInput = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#1a1a1a",
    color: "white",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  };

  const locationRow = (active) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    background: active ? "#facc15" : "#1a1a1a",
    color: active ? "#000" : "white",
    border: active ? "2px solid #facc15" : "1px solid rgba(255,255,255,0.07)",
    marginBottom: "6px",
    transition: "0.15s",
  });

  const groupCard = (expanded) => ({
    borderRadius: "12px",
    border: expanded ? "1px solid #facc15" : "1px solid rgba(255,255,255,0.1)",
    marginBottom: "10px",
    overflow: "hidden",
    background: "#1a1a1a",
  });

  const groupHeader = (expanded) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 16px",
    cursor: "pointer",
    background: expanded ? "#1f1a00" : "transparent",
  });

  const priceBtn = (color) => ({
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: color,
    color: "#000",
    fontWeight: "bold",
    fontSize: "13px",
    cursor: "pointer",
  });

  const summaryChangeBtn = {
    background: "transparent",
    border: "1px solid rgba(250,204,21,0.4)",
    color: "#facc15",
    borderRadius: "8px",
    padding: "8px 12px",
    cursor: "pointer",
    fontSize: "13px",
    width: "100%",
    marginTop: "6px",
  };

  return (
    <div style={page}>
      <NavBar />
      <h1 style={{ textAlign: "center", marginTop: "50px" }}>YOUR CART</h1>

      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center", color: "#9ca3af", marginTop: "60px" }}>
          Your cart is empty. Go pick a box!
        </p>
      ) : (
        <div style={container}>

          {/* ── LEFT: CART ITEMS ── */}
          <div style={{ flex: 2, minWidth: "320px" }}>
            {cartItems.map((item) => (
              <div key={item.id} style={itemCard}>
                <img
                  src={item.img}
                  alt={item.displayName || item.name}
                  style={{ width: "120px", borderRadius: "10px" }}
                />
                <div style={{ flex: 1 }}>
                  <h3>{item.displayName || item.name}</h3>
                  <p style={{ color: "#9ca3af" }}>Stock left: {item.stock - item.qty}</p>
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px", alignItems: "center" }}>
                    <button onClick={() => decreaseQty(item.id)} style={qtyBtn}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => increaseQty(item.id)} style={qtyBtn}>+</button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <h3>₦{(item.price * item.qty).toLocaleString()}</h3>
                  <p onClick={() => removeItem(item.id)} style={{ color: "#f87171", cursor: "pointer", marginTop: "8px" }}>
                    Remove
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* ── RIGHT: ORDER SUMMARY ── */}
          <div style={{
            flex: 1, minWidth: "300px", background: "#111",
            padding: "30px", borderRadius: "16px", alignSelf: "flex-start",
          }}>
            <h2>Order Summary</h2>

            <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#9ca3af" }}>Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>

              {/* DELIVERY LINE */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ color: "#9ca3af" }}>Delivery</span>
                  <div style={{ textAlign: "right" }}>
                    {selectedLocation ? (
                      <>
                        <div style={{ color: "#facc15", fontSize: "12px", marginBottom: "2px" }}>
                          📍 {selectedLocation.display}
                        </div>
                        <div style={{ fontWeight: "bold" }}>
                          {selectedLocation.cost === 0
                            ? "Free (Pickup)"
                            : `₦${selectedLocation.cost.toLocaleString()}`}
                        </div>
                      </>
                    ) : (
                      <span style={{ color: "#6b7280", fontSize: "13px" }}>Not selected</span>
                    )}
                  </div>
                </div>

                {/* PINNED GPS COORDS */}
                {pinnedCoords && (
                  <div style={{
                    marginTop: "8px", padding: "8px 10px", background: "#0f2a1a",
                    borderRadius: "8px", border: "1px solid #14532d", fontSize: "12px",
                  }}>
                    <span style={{ color: "#4ade80" }}>📍 Exact location pinned</span>
                    <br />
                    <span style={{ color: "#6b7280" }}>
                      {pinnedCoords.lat.toFixed(5)}, {pinnedCoords.lng.toFixed(5)}
                    </span>
                  </div>
                )}

                <button onClick={() => setShowModal(true)} style={summaryChangeBtn}>
                  {selectedLocation ? " Change delivery location" : " Select delivery location"}
                </button>
              </div>

              <hr style={{ borderColor: "rgba(255,255,255,0.1)", margin: "4px 0" }} />

              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "18px" }}>
                <span>Total</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
            </div>

            {/* CHECKOUT BUTTON */}
            <button
  onClick={() => {
    if (!selectedLocation) {
      setShowModal(true);
    } else {
      setShowCheckout(true);
    }
  }}
  style={{
    width: "100%", marginTop: "24px", padding: "14px",
    background: "#facc15", border: "none", fontWeight: "bold",
    fontSize: "16px", cursor: "pointer", borderRadius: "8px",
    opacity: selectedLocation ? 1 : 0.7,
  }}
>
  CHECKOUT
</button>
            {!selectedLocation && (
              <p style={{ textAlign: "center", color: "#f87171", fontSize: "12px", marginTop: "8px" }}>
                ⚠️ Select a delivery location to proceed
              </p>
            )}
          </div>
        </div>
      )}

      {/* ── DELIVERY MODAL ── */}
      {showModal && (
        <div style={overlay} onClick={closeModal}>
          <div style={modal} onClick={(e) => e.stopPropagation()}>

            {/* MODAL HEADER */}
            <div style={{ padding: "20px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: 0, fontSize: "18px" }}>Select Delivery Location</h2>
              <span onClick={closeModal} style={{ cursor: "pointer", color: "#9ca3af", fontSize: "22px", lineHeight: 1 }}>✕</span>
            </div>

            {/* TABS */}
            <div style={{ padding: "12px 24px 0" }}>
              <div style={tabBar}>
                <button style={tab(activeTab === "lagos")} onClick={() => setActiveTab("lagos")}>
                  Within Lagos
                </button>
                <button style={tab(activeTab === "outside")} onClick={() => setActiveTab("outside")}>
                  Outside Lagos
                </button>
                <button style={tab(activeTab === "map")} onClick={() => setActiveTab("map")}>
                  📍 Pin Location
                </button>
              </div>
            </div>

            {activeTab === "lagos" && (
              <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: "12px", overflowY: "auto", flex: 1 }}>
                <input
                  type="text"
                  placeholder="Search your area in Lagos..."
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                  style={searchInput}
                  autoFocus
                />
                <p style={{ color: "#6b7280", fontSize: "12px", margin: 0 }}>
                  {filteredLagos.length} location{filteredLagos.length !== 1 ? "s" : ""} found
                </p>
                <div style={{ overflowY: "auto" }}>
                  {filteredLagos.length === 0 ? (
                    <p style={{ color: "#6b7280", textAlign: "center", padding: "30px" }}>No results found</p>
                  ) : (
                    filteredLagos.map((loc) => (
                      <div
                        key={loc.name}
                        style={locationRow(selectedLocation?.display?.includes(loc.name))}
                        onClick={() => handleSelectLagos(loc)}
                      >
                        <span style={{ fontWeight: "500" }}>{loc.name}</span>
                        <span style={{ fontWeight: "bold" }}>
                          {loc.cost === 0 ? "Free (Pickup)" : `₦${loc.cost.toLocaleString()}`}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === "outside" && (
              <div style={{ padding: "16px 24px", overflowY: "auto", flex: 1 }}>
                <p style={{ color: "#9ca3af", fontSize: "13px", marginTop: 0, marginBottom: "16px" }}>
                  Select your region, then choose Pickup or Delivery.
                </p>
                {OUTSIDE_LAGOS.map((group) => (
                  <div key={group.id} style={groupCard(expandedGroup === group.id)}>
                    <div
                      style={groupHeader(expandedGroup === group.id)}
                      onClick={() => {
                        setExpandedGroup(expandedGroup === group.id ? null : group.id);
                        setOutsideState("");
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: "15px" }}>
                          {group.emoji} {group.group}
                        </div>
                        <div style={{ color: "#9ca3af", fontSize: "12px", marginTop: "3px" }}>
                          {group.states.slice(0, 4).join(", ")}{group.states.length > 4 ? ` +${group.states.length - 4} more` : ""}
                        </div>
                      </div>
                      <div style={{ color: "#facc15", fontSize: "18px" }}>
                        {expandedGroup === group.id ? "▲" : "▼"}
                      </div>
                    </div>

                    {expandedGroup === group.id && (
                      <div style={{ padding: "16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                        <label style={{ color: "#9ca3af", fontSize: "12px", display: "block", marginBottom: "6px" }}>
                          Select your state:
                        </label>
                        <select
                          value={outsideState}
                          onChange={(e) => setOutsideState(e.target.value)}
                          style={{
                            width: "100%", padding: "10px 12px", background: "#222",
                            color: outsideState ? "white" : "#6b7280",
                            border: "1px solid rgba(255,255,255,0.15)",
                            borderRadius: "8px", fontSize: "14px",
                            marginBottom: "14px", outline: "none", boxSizing: "border-box",
                          }}
                        >
                          <option value="" disabled>-- Pick your state --</option>
                          {group.states.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                          <div style={{ background: "#0f0f0f", borderRadius: "10px", padding: "14px", textAlign: "center" }}>
                            <div style={{ color: "#9ca3af", fontSize: "11px", marginBottom: "6px" }}> PICKUP</div>
                            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
                              ₦{group.pickup.toLocaleString()}
                            </div>
                            <button onClick={() => handleSelectOutside(group, "pickup")} style={priceBtn("#facc15")}>
                              Select Pickup
                            </button>
                          </div>
                          <div style={{ background: "#0f0f0f", borderRadius: "10px", padding: "14px", textAlign: "center" }}>
                            <div style={{ color: "#9ca3af", fontSize: "11px", marginBottom: "6px" }}>DELIVERY</div>
                            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
                              ₦{group.delivery.toLocaleString()}
                            </div>
                            <button onClick={() => handleSelectOutside(group, "delivery")} style={priceBtn("#a3e635")}>
                              Select Delivery
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "map" && (
              <div style={{ padding: "16px 24px", overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: "14px" }}>
                <p style={{ color: "#9ca3af", fontSize: "13px", margin: 0 }}>
                  Pin your exact delivery address on the map so your rider can find you easily.
                </p>
                <button
                  onClick={handleGetGPS}
                  disabled={gpsLoading}
                  style={{
                    padding: "12px", borderRadius: "10px",
                    background: gpsLoading ? "#333" : "#1a3a2a",
                    border: "1px solid #14532d", color: "#4ade80",
                    fontWeight: "bold", cursor: gpsLoading ? "not-allowed" : "pointer", fontSize: "14px",
                  }}
                >
                  {gpsLoading ? " Detecting your location..." : " Use My Current Location"}
                </button>
                {gpsError && <p style={{ color: "#f87171", fontSize: "13px", margin: 0 }}>⚠️ {gpsError}</p>}
                <div style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <iframe
                    title="Delivery location map"
                    src={mapSrc}
                    style={{ width: "100%", height: "260px", border: "none", display: "block" }}
                    loading="lazy"
                  />
                </div>
                {pinnedCoords ? (
                  <div style={{ background: "#0f2a1a", border: "1px solid #14532d", borderRadius: "10px", padding: "14px" }}>
                    <div style={{ color: "#4ade80", fontWeight: "bold", marginBottom: "4px" }}> Location pinned</div>
                    <div style={{ color: "#9ca3af", fontSize: "13px" }}>
                      {pinnedCoords.lat.toFixed(6)}, {pinnedCoords.lng.toFixed(6)}
                    </div>
                  </div>
                ) : (
                  <p style={{ color: "#6b7280", fontSize: "12px", textAlign: "center", margin: 0 }}>
                    Click "Use My Current Location" to pin your spot.
                  </p>
                )}
                <button
                  onClick={closeModal}
                  style={{ padding: "12px", background: "#facc15", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", fontSize: "14px" }}
                >
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/*CHECKOUT MODAL — OUTSIDE the delivery modal */}
      {showCheckout && (
        <CheckoutModal
          cartItems={cartItems}
          selectedLocation={selectedLocation}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
          pinnedCoords={pinnedCoords}
          onClose={() => setShowCheckout(false)}
        />
      )}

      <Footer />
    </div>
  );
};

export default Cart;