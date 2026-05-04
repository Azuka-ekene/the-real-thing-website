import { useState, useContext } from "react";
import NavBar from "../component/NavBar";
import Footer from "../component/Footer";
import { CartContext } from "../context/CartContext";

import ArgentinaRetro from "../assets/ArgentinaRetro.jpeg";
import BarcelonaHome from "../assets/BarcelonaHome.jpeg";
import ChelseaAway from "../assets/ChelseaAway.jpeg";
import LiverpoolHome from "../assets/LiverpoolHome.jpeg";
import NigeriaAway from "../assets/NigeriaAway.jpeg";
import NigeriaRare from "../assets/NigeriaRare.jpeg";
import ACMilan from "../assets/ACMilan Away.jpg";
import CelticsAway from "../assets/CelticsAway.jpg";
import ChelseaHome from "../assets/ChelseaHome.jpg";
import EnglandHome from "../assets/EnglandHome.jpg";
import GiftBundle88 from "../assets/GiftBundle88.jpeg";
import GiftBundle72 from "../assets/GiftBundle72.jpeg";
import GiftBundle69 from "../assets/GiftBundle69.jpeg";
import GiftBundle70 from "../assets/GiftBundle70.jpeg";
import GiftBundle106 from "../assets/GiftBundle106.jpeg";
import GiftBundle62 from "../assets/GiftBundle62.jpeg";
import GiftBundle99 from "../assets/GiftBundle99.jpeg";
import GiftBundle85 from "../assets/GiftBundle85.jpeg";
import GiftBundle92 from "../assets/GiftBundle92.jpeg";
import GiftBundle90 from "../assets/GiftBundle90.jpeg";
import GiftBundle35 from "../assets/GiftBundle35.jpeg";
import GiftBundle069 from "../assets/GiftBundle069.jpeg";
import GiftBundle55 from "../assets/GiftBundle55.jpeg";
import GiftBundle115 from "../assets/GiftBundle115.jpeg";
import GiftBundle102 from "../assets/GiftBundle102.jpeg";
import GiftBundle76 from "../assets/GiftBundle76.jpeg";
import GiftBundle1020 from "../assets/GiftBundle1020.jpeg";
import GiftBundle550 from "../assets/GiftBundle550.jpeg";
import GiftBundle52 from "../assets/GiftBundle52.jpeg";
import GiftBundle520 from "../assets/GiftBundle520.jpeg";
import GiftBundle46 from "../assets/GiftBundle46.jpeg";
import GiftBundle620 from "../assets/GiftBundle620.jpeg";
import GiftBundle695 from "../assets/GiftBundle695.jpeg";
import GiftBundle29 from "../assets/GiftBundle29.jpeg";
import GiftBundle880 from "../assets/GiftBundle880.jpeg";
import GiftBundle500 from "../assets/GiftBundle500.jpeg";
import GiftBundle590 from "../assets/GiftBundle590.jpeg";
import GiftBundle790 from "../assets/GiftBundle790.jpeg";
import GiftBundle6900 from "../assets/GiftBundle6900.jpeg";
import GiftBundle7900 from "../assets/GiftBundle7900.jpeg";
import GiftBundle955 from "../assets/GiftBundle955.jpeg";
import GiftBundle92000 from "../assets/GiftBundle92000.jpeg";
import GiftBundle96 from "../assets/GiftBundle96.jpeg";
import GiftBundle89 from "../assets/GiftBundle89.jpeg";

const CUSTOMIZATION_FEE = 7000;

const Gifts = () => {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Argentina Retro Jersey", price: 45000, img: ArgentinaRetro },
    { id: 2, name: "Barcelona Home Jersey", price: 45000, img: BarcelonaHome },
    { id: 3, name: "Chelsea Away Jersey", price: 45000, img: ChelseaAway },
    { id: 4, name: "Liverpool Home Jersey", price: 45000, img: LiverpoolHome },
    { id: 5, name: "Nigeria Away Jersey", price: 45000, img: NigeriaAway },
    { id: 6, name: "Nigeria Rare Jersey", price: 45000, img: NigeriaRare },
    { id: 7, name: "AC Milan Away Jersey", price: 45000, img: ACMilan },
    { id: 8, name: "Celtics Away Jersey", price: 45000, img: CelticsAway },
    { id: 9, name: "Chelsea Home Jersey", price: 45000, img: ChelseaHome },
    { id: 10, name: "England Home Jersey", price: 45000, img: EnglandHome },
    { id: 11, name: "Gift Bundle (Jersey + Customized mug + Wine + Slides)", price: 88000, img: GiftBundle88 },
    { id: 12, name: "Gift Bundle (Jersey + Chocolates + Stanley cup + self care set)", price: 72000, img: GiftBundle72 },
    { id: 13, name: "Gift Bundle (Slides + Socks + Leather Bag)", price: 69000, img: GiftBundle69 },
    { id: 14, name: "Gift Bundle (Jersey + Slides)", price: 70000, img: GiftBundle70 },
    { id: 15, name: "Gift Bundle (Jersey + Leather Bag + Leather Belt + Clipper + Headset)", price: 106000, img: GiftBundle106 },
    { id: 16, name: "Gift Bundle (Jersey + Customized Mug + Customized Waterbottle)", price: 62000, img: GiftBundle62 },
    { id: 17, name: "Gift Bundle (Customized Hoddie + Poedagar time piece + Customized Mug + Lattafa perfume)", price: 99000, img: GiftBundle99 },
    { id: 18, name: "Gift Bundle (Jersey + Boxers (Set of 3) + Socks (Set of 5) + Lattafa perfume)", price: 85000, img: GiftBundle85 },
    { id: 19, name: "Gift Bundle (Jersey + Boxers (Set of 3) + Socks (Set of 5) + Cufflinks + Leather Belt + Poedagar time piece)", price: 92000, img: GiftBundle92 },
    { id: 20, name: "Gift Bundle (Leather Bag + Headphones + Customized digital clock + Laptop stand + Mouse + Journal)", price: 90000, img: GiftBundle90 },
    { id: 21, name: "Gift Bundle (All in One Set)", price: 35500, img: GiftBundle35 },
    { id: 22, name: "Gift Bundle (Bouquet of caps)", price: 69000, img: GiftBundle069 },
    { id: 23, name: "Gift Bundle (Leather Bag + Laptop Stand)", price: 55000, img: GiftBundle55 },
    { id: 24, name: "Gift Bundle (Leather Bag + Laptop stand + All In One + Headphones + Mouse + Leather Slides)", price: 115000, img: GiftBundle115 },
    { id: 25, name: "Gift Bundle (Jersey + Speaker + Clipper + 4 in 1 Lattafa Mini Perfumes + Mug)", price: 102000, img: GiftBundle102 },
    { id: 26, name: "Gift Bundle (Jersey + Leather Bag)", price: 76000, img: GiftBundle76 },
    { id: 27, name: "Gift Bundle (Jersey + Leather Bag + A pair of Sunglasses + Box of chocolates + Leather Slides)", price: 102000, img: GiftBundle1020 },
    { id: 28, name: "Gift Bundle (All in One + Poedagar time piece)", price: 55000, img: GiftBundle550 },
    { id: 29, name: "Gift Bundle (Jersey + Leather Belt)", price: 52000, img: GiftBundle52 },
    { id: 30, name: "Gift Bundle (Jersey + Box of Cookies)", price: 52000, img: GiftBundle520 },
    { id: 31, name: "Gift Bundle (Jersey + Cufflinks)", price: 46000, img: GiftBundle46 },
    { id: 32, name: "Gift Bundle (Jersey + Headphones + Clipper set)", price: 62000, img: GiftBundle620 },
    { id: 33, name: "Gift Bundle (Poedagar time piece + Lattafa perfume + Tie Set)", price: 69500, img: GiftBundle695 },
    { id: 34, name: "Gift Bundle (Clipper Set + Leather Belt)", price: 29500, img: GiftBundle29 },
    { id: 35, name: "Gift Bundle (Tie set + Cufflinks + Poedagar time piece + Lattafa perfume + Leather Belt)", price: 88000, img: GiftBundle880 },
    { id: 36, name: "Gift Bundle (Socks (Set of 5) + Leather Slides)", price: 50000, img: GiftBundle500 },
    { id: 37, name: "Gift Bundle (Clipper + Leather Belt + Leather Wallet + Lattafa perfume)", price: 59000, img: GiftBundle590 },
    { id: 38, name: "Gift Bundle (Leather Bag + Laptop stand + Headphones + Mouse)", price: 79000, img: GiftBundle790 },
    { id: 39, name: "Gift Bundle (Jersey + Self care Kit + Journal)", price: 69000, img: GiftBundle6900 },
    { id: 40, name: "Gift Bundle (Jersey + Poedagar time piece + Power Bank)", price: 79000, img: GiftBundle7900 },
    { id: 41, name: "Gift Bundle (Jersey + Customized Mug + Luxury Boots)", price: 95500, img: GiftBundle955 },
    { id: 42, name: "Gift Bundle (Jersey + Boxers (Set of 3) + Socks (Set of 5) + Clipper + Luxury Singlets)", price: 92000, img: GiftBundle92000 },
    { id: 43, name: "Gift Bundle (Jersey + Red Wine + Car Diffuser + Luxury Towels + Cufflinks + Socks (Set of 5))", price: 96000, img: GiftBundle96 },
    { id: 44, name: "Gift Bundle (Jersey + Laptop stand + Headphones + Customized Bottle + Luxury Singlets + Boxer (Set of 3) + Socks (Set of 5))", price: 89000, img: GiftBundle89 },
  ];

  // ── Helper: does this product include a jersey that needs sizing? ──
  const hasJersey = (product) =>
    product.name.toLowerCase().includes("jersey");

  const [selectedSizes, setSelectedSizes] = useState({});
  const [customized, setCustomized] = useState({});   // tracks customization toggle per product
  const [addedItems, setAddedItems] = useState({});

  const sizes = ["M", "L", "XL", "2XL"];

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const toggleCustomization = (productId) => {
    setCustomized((prev) => ({ ...prev, [productId]: !prev[productId] }));
  };

  const handleAddToCart = (product) => {
    const needsSize = hasJersey(product);
    const size = selectedSizes[product.id];
    const wantsCustomization = customized[product.id];

    if (needsSize && !size) {
      alert("Please select a size first 😌");
      return;
    }

    const extraCost = needsSize && wantsCustomization ? CUSTOMIZATION_FEE : 0;
    const finalPrice = product.price + extraCost;

    // Build a unique cart id
    // — jersey items: id-size[-custom]
    // — non-jersey items: id (one entry per bundle)
    const cartId = needsSize
      ? `${product.id}-${size}${wantsCustomization ? "-custom" : ""}`
      : `${product.id}`;

    // Build the display label
    let displayName = needsSize ? `${product.name} (${size})` : product.name;
    if (needsSize && wantsCustomization) displayName += " + Customization";

    const cartItem = {
      id: cartId,
      name: product.name,
      displayName,
      size: needsSize ? size : null,
      customized: wantsCustomization || false,
      price: finalPrice,
      img: product.img,
      stock: 100,
    };

    addToCart(cartItem);

    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  // ── STYLES ──
  const page = { backgroundColor: "#000", minHeight: "100vh", color: "white" };

  const container = {
    padding: "60px 80px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
  };

  const card = {
    background: "#111",
    borderRadius: "16px",
    padding: "15px",
    boxShadow: "0 0 20px rgba(255,196,0,0.2)",
    display: "flex",
    flexDirection: "column",
  };

  const imgStyle = {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "10px",
  };

  const sizeBtn = (active) => ({
    padding: "6px 10px",
    borderRadius: "6px",
    border: active ? "2px solid #facc15" : "1px solid #444",
    background: active ? "#facc15" : "transparent",
    color: active ? "#000" : "white",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: active ? "bold" : "normal",
    transition: "0.2s",
  });

  const addBtn = (added) => ({
    marginTop: "auto",
    paddingTop: "12px",
    width: "100%",
    padding: "10px",
    background: added ? "#22c55e" : "#facc15",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    borderRadius: "8px",
    color: "#000",
    transition: "background 0.3s",
  });

  const customBox = (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "12px",
    padding: "10px 12px",
    borderRadius: "8px",
    border: active ? "1px solid #facc15" : "1px solid rgba(255,255,255,0.12)",
    background: active ? "#1a1500" : "#1a1a1a",
    cursor: "pointer",
    transition: "0.2s",
    userSelect: "none",
  });

  const checkCircle = (active) => ({
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    border: active ? "none" : "2px solid #444",
    background: active ? "#facc15" : "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    fontSize: "11px",
    fontWeight: "bold",
    color: "#000",
    transition: "0.2s",
  });

  return (
    <div style={page}>
      <NavBar />

      <h1 style={{ textAlign: "center", marginTop: "40px" }}>
        SELECT YOUR GIFT
      </h1>

      <div style={container}>
        {products.map((item) => {
          const needsSize = hasJersey(item);
          const isCustomized = customized[item.id];
          const finalPrice = item.price + (needsSize && isCustomized ? CUSTOMIZATION_FEE : 0);

          return (
            <div key={item.id} style={card}>
              <img src={item.img} alt={item.name} style={imgStyle} />

              <h3 style={{ marginTop: "10px", fontSize: "14px", lineHeight: "1.4" }}>
                {item.name}
              </h3>

              {/* PRICE — updates live if customization toggled */}
              <h4 style={{ margin: "6px 0", color: "#facc15" }}>
                ₦{finalPrice.toLocaleString()}
                {needsSize && isCustomized && (
                  <span style={{ fontSize: "12px", color: "#9ca3af", fontWeight: "normal", marginLeft: "6px" }}>
                    (incl. customization)
                  </span>
                )}
              </h4>

              {/* ── JERSEY-ONLY SECTION ── */}
              {needsSize && (
                <>
                  <p style={{ color: "#9ca3af", fontSize: "12px", margin: "4px 0 8px" }}>
                    Jersey comes in a Box
                  </p>

                  {/* SIZE BUTTONS */}
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {sizes.map((size) => (
                      <button
                        key={size}
                        style={sizeBtn(selectedSizes[item.id] === size)}
                        onClick={() => handleSizeSelect(item.id, size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  {/* SIZE REMINDER */}
                  {!selectedSizes[item.id] && (
                    <p style={{ color: "#6b7280", fontSize: "12px", marginTop: "6px" }}>
                      ← Pick a size to continue
                    </p>
                  )}

                  {/* CUSTOMIZATION TOGGLE */}
                  <div
                    style={customBox(isCustomized)}
                    onClick={() => toggleCustomization(item.id)}
                  >
                    <div style={checkCircle(isCustomized)}>
                      {isCustomized && "✓"}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: "bold", color: isCustomized ? "#facc15" : "white" }}>
                        Add Jersey Customization
                      </div>
                      <div style={{ fontSize: "11px", color: "#9ca3af", marginTop: "2px" }}>
                        Name & number printed · +₦{CUSTOMIZATION_FEE.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* ── NON-JERSEY: subtle label ── */}
              {!needsSize && (
                <p style={{ color: "#9ca3af", fontSize: "12px", margin: "4px 0 10px" }}>
                  Gift bundle — no size needed
                </p>
              )}

              {/* ADD TO CART */}
              <button
                style={{ ...addBtn(addedItems[item.id]), marginTop: "12px" }}
                onClick={() => handleAddToCart(item)}
              >
                {addedItems[item.id] ? "✓ Added!" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>

      <Footer />
    </div>
  );
};

export default Gifts;