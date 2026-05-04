import { useState, useContext, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaUser } from "react-icons/fa";
import Logo from "../assets/logo.JPG";
import { CartContext } from "../context/CartContext";
import { ALL_PRODUCTS } from "../data/products";

const NavBar = () => {
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const searchRef = useRef(null);
  const userRef = useRef(null);

  // ── Close dropdowns when clicking outside ──
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Live search ──
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    const matches = ALL_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(val.toLowerCase())
    ).slice(0, 6);
    setSearchResults(matches);
    setShowResults(true);
  };

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      setShowResults(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const handleResultClick = (product) => {
    setShowResults(false);
    setSearchQuery("");
    navigate(product.route);
  };

  const categoryLabel = { box: "Box", jersey: "Jersey", bundle: "Bundle" };
  const categoryColor = { box: "#facc15", jersey: "#60a5fa", bundle: "#a78bfa" };

  // ── STYLES ──
  const navStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 60px",
    backgroundColor: "#000",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 500,
  };

  const rightSection = { display: "flex", alignItems: "center", gap: "20px" };

  const searchBox = {
    display: "flex",
    alignItems: "center",
    background: "#111",
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.1)",
    position: "relative",
  };

  const searchInput = {
    background: "transparent",
    border: "none",
    outline: "none",
    color: "white",
    marginLeft: "8px",
    width: "180px",
    fontSize: "14px",
  };

  const dropdownBase = {
    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,
    background: "#111",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    overflow: "hidden",
    zIndex: 600,
    boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
  };

  return (
    <nav style={navStyle}>

      {/* LEFT — LOGO */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img src={Logo} alt="logo" style={{ width: "48px", height: "48px", borderRadius: "50%" }} />
        <h2 style={{ color: "white", fontWeight: "800", letterSpacing: "1px", margin: 0 }}>
          THE REAL <span style={{ color: "#facc15" }}>THING</span>
        </h2>
      </div>

      {/* CENTER — LINKS */}
      <ul style={{ display: "flex", gap: "45px", listStyle: "none", margin: 0, padding: 0 }}>
        {["Home", "About", "Shop", "FAQ"].map((item) => (
          <li key={item}>
            <Link
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              style={{ color: "#d1d5db", textDecoration: "none", fontSize: "17px", fontWeight: "500", transition: "0.3s" }}
              onMouseEnter={(e) => (e.target.style.color = "#fff")}
              onMouseLeave={(e) => (e.target.style.color = "#d1d5db")}
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>

      {/* RIGHT — SEARCH + USER + CART */}
      <div style={rightSection}>

        {/* ── SEARCH WITH LIVE DROPDOWN ── */}
        <div ref={searchRef} style={{ position: "relative" }}>
          <div style={searchBox}>
            <FaSearch style={{ color: "#9ca3af", flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleSearchSubmit}
              style={searchInput}
            />
            {searchQuery && (
              <span
                onClick={() => { setSearchQuery(""); setShowResults(false); }}
                style={{ color: "#6b7280", cursor: "pointer", fontSize: "16px", lineHeight: 1, marginLeft: "4px" }}
              >
                ✕
              </span>
            )}
          </div>

          {/* LIVE RESULTS DROPDOWN */}
          {showResults && (
            <div style={{ ...dropdownBase, width: "320px", right: 0 }}>
              {searchResults.length === 0 ? (
                <div style={{ padding: "16px 18px", color: "#6b7280", fontSize: "14px" }}>
                  No products found
                </div>
              ) : (
                <>
                  {searchResults.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleResultClick(p)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "10px 14px",
                        cursor: "pointer",
                        borderBottom: "1px solid rgba(255,255,255,0.05)",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        style={{ width: "40px", height: "40px", borderRadius: "6px", objectFit: "cover", flexShrink: 0 }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{
                          fontSize: "13px", color: "white", fontWeight: "500",
                          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                        }}>
                          {p.name}
                        </div>
                        <div style={{ fontSize: "12px", color: "#9ca3af", marginTop: "2px" }}>
                          ₦{p.price.toLocaleString()}
                        </div>
                      </div>
                      <span style={{
                        fontSize: "10px", fontWeight: "700", letterSpacing: "0.5px",
                        color: categoryColor[p.category],
                        background: `${categoryColor[p.category]}18`,
                        padding: "2px 8px", borderRadius: "100px", flexShrink: 0,
                      }}>
                        {categoryLabel[p.category]}
                      </span>
                    </div>
                  ))}
                  {/* SEE ALL RESULTS */}
                  <div
                    onClick={() => {
                      setShowResults(false);
                      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                      setSearchQuery("");
                    }}
                    style={{
                      padding: "12px 14px",
                      fontSize: "13px",
                      color: "#facc15",
                      cursor: "pointer",
                      fontWeight: "600",
                      textAlign: "center",
                      borderTop: "1px solid rgba(255,255,255,0.07)",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(250,204,21,0.06)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    See all results for "{searchQuery}" →
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* ── USER ICON WITH DROPDOWN ── */}
        <div ref={userRef} style={{ position: "relative" }}>
          <FaUser
            onClick={() => setShowUserMenu((v) => !v)}
            style={{
              color: showUserMenu ? "#facc15" : "#d1d5db",
              fontSize: "20px",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#facc15")}
            onMouseLeave={(e) => { if (!showUserMenu) e.target.style.color = "#d1d5db"; }}
          />

          {showUserMenu && (
            <div style={{ ...dropdownBase, width: "200px", right: 0 }}>
              {/* HEADER */}
              <div style={{
                padding: "14px 16px",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                background: "rgba(250,204,21,0.05)",
              }}>
                <div style={{ fontSize: "12px", color: "#facc15", fontWeight: "700", letterSpacing: "1px" }}>
                  ACCOUNT
                </div>
              </div>

              {[
                { label: "Home", path: "/" },
                { label: "FAQ", path: "/faq" },
                { label: "Gift Items", path: "/gifts" },
                { label: "Gift Boxes", path: "/boxes" },
                { label: "My Cart", path: "/cart" },
              ].map((item) => (
                <div
                  key={item.label}
                  onClick={() => { navigate(item.path); setShowUserMenu(false); }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 16px",
                    cursor: "pointer",
                    fontSize: "14px",
                    color: "#d1d5db",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    transition: "0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                    e.currentTarget.style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#d1d5db";
                  }}
                >
                  <span style={{ fontSize: "16px" }}>{item.icon}</span>
                  {item.label}
                </div>
              ))}

              {/* WHATSAPP CTA */}
              <div
                onClick={() => window.open("https://wa.me/2347071965011")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "13px 16px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#000",
                  background: "#facc15",
                  transition: "0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#fde047")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#facc15")}
              >
                <span style={{ fontSize: "16px" }}></span>
              CHAT ON WHATSAPP
              </div>
            </div>
          )}
        </div>

        {/* ── CART ── */}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <Link to="/cart" style={{ color: "white", fontSize: "26px" }}>🛒</Link>
          {cartCount > 0 && (
            <div style={{
              position: "absolute", top: "-8px", right: "-10px",
              background: "#facc15", color: "#000", fontSize: "12px",
              fontWeight: "bold", borderRadius: "50%",
              width: "20px", height: "20px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {cartCount}
            </div>
          )}
        </div>

      </div>
    </nav>
  );
};

export default NavBar;