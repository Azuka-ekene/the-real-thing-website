import { useState } from "react";

const CheckoutModal = ({
  cartItems, selectedLocation, subtotal, deliveryFee, total, pinnedCoords, onClose
}) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [verifying, setVerifying] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email is required";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10)
      e.phone = "Valid phone number is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleProceed = () => {
    if (validate()) setStep(2);
  };
const handlePay = () => {
  const key = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;

  if (!key) {
    alert("Missing Paystack key. Check your .env file.");
    return;
  }

  if (!window.PaystackPop) {
    alert("Paystack is still loading. Please wait a moment and try again.");
    return;
  }

  const reference = `TRT_${Date.now()}`;

  // ✅ v2 requires "new" — it is a class not a static method
  const popup = new window.PaystackPop();

  popup.newTransaction({
    key,
    email: form.email,
    amount: total * 100,
    currency: "NGN",
    ref: reference,
    channels: ["card", "bank_transfer", "ussd", "bank"],
    label: form.name,
    metadata: {
      custom_fields: [
        { display_name: "Customer Name", variable_name: "customer_name", value: form.name },
        { display_name: "Phone", variable_name: "phone", value: form.phone },
        { display_name: "Delivery", variable_name: "delivery", value: selectedLocation?.display || "N/A" },
      ],
    },
    onSuccess: async (response) => {
      setVerifying(true);
      try {
        await fetch(`${import.meta.env.VITE_API_URL}/api/verify-payment`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            reference: response.reference,
            customerName: form.name,
            customerEmail: form.email,
            customerPhone: form.phone,
            cartItems,
            selectedLocation,
            subtotal,
            deliveryFee,
            total,
            pinnedCoords,
          }),
        });
      } catch (err) {
        console.error("Verification error:", err);
      }
      setOrderRef(response.reference);
      setVerifying(false);
      setStep(3);
    },
    onCancel: () => {},
  });
};
  // ── STYLES ──
  const overlay = {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.94)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 2000, padding: "20px",
  };
  const modal = {
    background: "#111", borderRadius: "20px",
    width: "100%", maxWidth: "460px",
    maxHeight: "90vh", overflowY: "auto",
    border: "1px solid rgba(255,255,255,0.1)", padding: "32px",
  };
  const inputStyle = (hasError) => ({
    width: "100%", padding: "13px 14px", background: "#1a1a1a",
    border: `1px solid ${hasError ? "#f87171" : "rgba(255,255,255,0.12)"}`,
    borderRadius: "8px", color: "white", fontSize: "14px",
    outline: "none", boxSizing: "border-box", marginTop: "6px",
  });
  const labelStyle = { color: "#9ca3af", fontSize: "13px", display: "block" };
  const errorStyle = { color: "#f87171", fontSize: "12px", marginTop: "4px" };
  const fieldGap = { marginBottom: "18px" };
  const payBtn = (disabled) => ({
    width: "100%", padding: "15px",
    background: disabled ? "#555" : "#facc15",
    border: "none", borderRadius: "10px",
    fontWeight: "bold", fontSize: "16px",
    cursor: disabled ? "not-allowed" : "pointer",
    marginTop: "20px", color: "#000",
  });

  // ── STEP 3: SUCCESS ──
  if (step === 3) {
    return (
      <div style={overlay}>
        <div style={{ ...modal, textAlign: "center" }}>
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>🎉</div>
          <h2 style={{ color: "#facc15", margin: "0 0 8px" }}>
            Payment Successful!
          </h2>
          <p style={{ color: "#9ca3af", margin: "0 0 24px" }}>
            Thank you, <strong style={{ color: "white" }}>{form.name}</strong>!
          </p>
          <div style={{
            background: "#1a1a1a", borderRadius: "10px",
            padding: "16px 20px", margin: "0 0 20px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}>
            <div style={{ color: "#9ca3af", fontSize: "11px", letterSpacing: "1px", marginBottom: "6px" }}>
              ORDER REFERENCE
            </div>
            <div style={{ fontFamily: "monospace", fontSize: "15px", fontWeight: "bold", color: "#facc15" }}>
              {orderRef}
            </div>
          </div>
          <p style={{ color: "#9ca3af", fontSize: "13px", lineHeight: 1.7, margin: "0 0 24px" }}>
            Receipt sent to <strong style={{ color: "white" }}>{form.email}</strong>.
            <br />
            We'll call <strong style={{ color: "white" }}>{form.phone}</strong> to arrange delivery.
          </p>
          <button onClick={onClose} style={payBtn(false)}>Done ✓</button>
        </div>
      </div>
    );
  }

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={(e) => e.stopPropagation()}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" }}>
          <div>
            <h2 style={{ margin: "0 0 10px", fontSize: "20px" }}>
              {step === 1 ? "Your Details" : "Review & Pay"}
            </h2>
            <div style={{ display: "flex", gap: "6px" }}>
              {[1, 2].map((s) => (
                <div key={s} style={{
                  width: s === step ? "24px" : "8px", height: "6px",
                  borderRadius: "3px",
                  background: s <= step ? "#facc15" : "#333",
                  transition: "all 0.3s",
                }} />
              ))}
            </div>
          </div>
          <span
            onClick={onClose}
            style={{ cursor: "pointer", color: "#6b7280", fontSize: "22px" }}
          >
            ✕
          </span>
        </div>

        {/* ── STEP 1 ── */}
        {step === 1 && (
          <div>
            <div style={fieldGap}>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                placeholder="e.g. Chidi Okonkwo"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle(errors.name)}
              />
              {errors.name && <div style={errorStyle}>{errors.name}</div>}
            </div>
            <div style={fieldGap}>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                placeholder="e.g. chidi@gmail.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={inputStyle(errors.email)}
              />
              {errors.email && <div style={errorStyle}>{errors.email}</div>}
            </div>
            <div style={fieldGap}>
              <label style={labelStyle}>Phone Number</label>
              <input
                type="tel"
                placeholder="e.g. 08012345678"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                style={inputStyle(errors.phone)}
              />
              {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
            </div>
            <button onClick={handleProceed} style={payBtn(false)}>
              Review Order →
            </button>
          </div>
        )}

        {/* ── STEP 2 ── */}
        {step === 2 && (
          <div>
            <h4 style={{ color: "#9ca3af", margin: "0 0 10px", fontSize: "12px", letterSpacing: "1px" }}>
              ITEMS
            </h4>
            {cartItems.map((item) => (
              <div key={item.id} style={{
                display: "flex", justifyContent: "space-between",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                fontSize: "14px",
              }}>
                <span>{item.displayName || item.name} × {item.qty}</span>
                <span>₦{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}

            <div style={{
              background: "#1a1a1a", borderRadius: "10px",
              padding: "16px", margin: "16px 0",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "14px", color: "#9ca3af" }}>
                <span>Subtotal</span>
                <span style={{ color: "white" }}>₦{subtotal.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px", color: "#9ca3af" }}>
                <span>Delivery · {selectedLocation?.display}</span>
                <span style={{ color: "white" }}>
                  {deliveryFee === 0 ? "Free (Pickup)" : `₦${deliveryFee.toLocaleString()}`}
                </span>
              </div>
              <hr style={{ borderColor: "rgba(255,255,255,0.08)", margin: "12px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "20px" }}>
                <span>Total</span>
                <span style={{ color: "#facc15" }}>₦{total.toLocaleString()}</span>
              </div>
            </div>

            <div style={{
              background: "#1a1a1a", borderRadius: "8px",
              padding: "12px 14px", marginBottom: "16px", fontSize: "13px",
            }}>
              <div style={{ color: "#9ca3af", marginBottom: "4px", fontSize: "11px", letterSpacing: "1px" }}>
                CONTACT
              </div>
              <div><strong>{form.name}</strong> · {form.phone}</div>
              <div style={{ color: "#9ca3af" }}>{form.email}</div>
            </div>

            <button
              onClick={handlePay}
              disabled={verifying}
              style={payBtn(verifying)}
            >
              {verifying ? "⏳ Verifying..." : `🔒 Pay ₦${total.toLocaleString()} securely`}
            </button>

            <button
              onClick={() => setStep(1)}
              style={{
                width: "100%", padding: "10px", background: "transparent",
                border: "none", color: "#6b7280", cursor: "pointer",
                fontSize: "13px", marginTop: "8px",
              }}
            >
              ← Edit my details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;