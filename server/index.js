require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

// ── WEBHOOK (must be before express.json()) ──
app.post("/api/webhook", express.raw({ type: "application/json" }), (req, res) => {
  const crypto = require("crypto");
  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_SECRET_KEY)
    .update(req.body)
    .digest("hex");

  if (hash !== req.headers["x-paystack-signature"]) {
    return res.status(401).send("Unauthorized");
  }

  const event = JSON.parse(req.body);
  if (event.event === "charge.success") {
    console.log("✅ Webhook confirmed payment:", event.data.reference);
  }
  res.sendStatus(200);
});

// ── MIDDLEWARE ───
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

// ── GMAIL TRANSPORTER ──
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// ── HELPER: item rows for email tables ──
const itemRows = (cartItems) =>
  cartItems
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #eee;font-size:14px;color:#333;">
          ${item.displayName || item.name}
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #eee;font-size:14px;color:#333;text-align:center;">
          ${item.qty}
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #eee;font-size:14px;color:#333;text-align:right;">
          ₦${(item.price * item.qty).toLocaleString()}
        </td>
      </tr>`
    )
    .join("");

// ── CUSTOMER RECEIPT EMAIL ───────────────────────────────────────────
const buildCustomerEmail = ({
  reference,
  customerName,
  customerEmail,
  customerPhone,
  cartItems,
  selectedLocation,
  subtotal,
  deliveryFee,
  total,
  pinnedCoords,
}) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
<div style="max-width:580px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 20px rgba(0,0,0,0.08);">

  <!-- HEADER -->
  <div style="background:#000;padding:28px 32px;text-align:center;">
    <div style="font-size:22px;font-weight:900;letter-spacing:2px;color:#facc15;">
      THE REAL <span style="color:#fff;">THING</span>
    </div>
    <div style="color:#9ca3af;font-size:13px;margin-top:6px;">Order Confirmed ✅</div>
  </div>

  <!-- BODY -->
  <div style="padding:32px;">
    <h2 style="color:#111;margin:0 0 6px;font-size:20px;">Hi ${customerName}! 🎉</h2>
    <p style="color:#555;margin:0 0 24px;font-size:14px;line-height:1.6;">
      Your payment was successful and your order is confirmed. Here's your receipt:
    </p>

    <!-- ORDER REFERENCE -->
    <div style="background:#f9f9f9;border-left:4px solid #facc15;border-radius:6px;padding:14px 16px;margin-bottom:24px;">
      <div style="color:#888;font-size:11px;letter-spacing:1px;margin-bottom:4px;">ORDER REFERENCE</div>
      <div style="font-family:monospace;font-size:16px;font-weight:bold;color:#111;">${reference}</div>
    </div>

    <!-- ITEMS TABLE -->
    <div style="font-size:12px;font-weight:bold;letter-spacing:1px;color:#888;margin-bottom:10px;">ITEMS ORDERED</div>
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr style="background:#f5f5f5;">
          <th style="padding:10px 8px;text-align:left;font-size:12px;color:#555;">Item</th>
          <th style="padding:10px 8px;text-align:center;font-size:12px;color:#555;">Qty</th>
          <th style="padding:10px 8px;text-align:right;font-size:12px;color:#555;">Price</th>
        </tr>
      </thead>
      <tbody>${itemRows(cartItems)}</tbody>
    </table>

    <!-- TOTALS -->
    <table style="width:100%;margin-top:16px;background:#f9f9f9;border-radius:8px;">
      <tr>
        <td style="padding:12px 16px;font-size:14px;color:#555;">Subtotal</td>
        <td style="padding:12px 16px;font-size:14px;color:#111;text-align:right;">
          ₦${subtotal.toLocaleString()}
        </td>
      </tr>
      <tr>
        <td style="padding:4px 16px 12px;font-size:14px;color:#555;">Delivery</td>
        <td style="padding:4px 16px 12px;font-size:14px;color:#111;text-align:right;">
          ${deliveryFee === 0 ? "Free (Pickup)" : "₦" + deliveryFee.toLocaleString()}
        </td>
      </tr>
      <tr style="border-top:2px solid #eee;">
        <td style="padding:14px 16px;font-size:18px;font-weight:bold;color:#111;">Total Paid</td>
        <td style="padding:14px 16px;font-size:18px;font-weight:bold;color:#111;text-align:right;">
          ₦${total.toLocaleString()}
        </td>
      </tr>
    </table>

    <!-- DELIVERY INFO -->
    <div style="margin-top:20px;padding:14px 16px;background:#fffbeb;border-radius:8px;border:1px solid #fde68a;">
      <div style="font-size:11px;font-weight:bold;letter-spacing:1px;color:#92400e;margin-bottom:8px;">
        📦 DELIVERY DETAILS
      </div>
      <table style="font-size:13px;color:#78350f;width:100%;">
        <tr>
          <td style="padding-bottom:4px;color:#a16207;width:80px;">Location</td>
          <td style="padding-bottom:4px;font-weight:bold;">
            ${selectedLocation?.display || "To be confirmed"}
          </td>
        </tr>
        <tr>
          <td style="color:#a16207;">Phone</td>
          <td>${customerPhone}</td>
        </tr>
        ${
          pinnedCoords
            ? `<tr>
                <td style="color:#a16207;padding-top:4px;">GPS</td>
                <td style="padding-top:4px;">
                  ${pinnedCoords.lat.toFixed(5)}, ${pinnedCoords.lng.toFixed(5)}
                </td>
               </tr>`
            : ""
        }
      </table>
    </div>

    <p style="margin-top:24px;font-size:13px;color:#888;line-height:1.7;">
      Questions? Simply reply to this email or WhatsApp us. We'll be in touch
      shortly with a delivery update. Keep your reference handy:
      <strong>${reference}</strong>
    </p>
  </div>

  <!-- FOOTER -->
  <div style="background:#000;padding:18px;text-align:center;">
    <p style="color:#6b7280;font-size:12px;margin:0;">
      © The Real Thing · Thank you for your order!
    </p>
  </div>

</div>
</body>
</html>`;

// ── COMPANY ORDER NOTIFICATION EMAIL ───
const buildCompanyEmail = ({
  reference,
  customerName,
  customerEmail,
  customerPhone,
  cartItems,
  selectedLocation,
  subtotal,
  deliveryFee,
  total,
  pinnedCoords,
}) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
<div style="max-width:580px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 20px rgba(0,0,0,0.08);">

  <!-- HEADER -->
  <div style="background:#000;padding:24px;text-align:center;">
    <div style="display:inline-block;background:#facc15;color:#000;font-size:18px;font-weight:bold;padding:12px 28px;border-radius:8px;">
      🛒 NEW ORDER RECEIVED
    </div>
    <div style="color:#9ca3af;font-size:13px;margin-top:10px;">Ref: ${reference}</div>
  </div>

  <!-- CUSTOMER DETAILS -->
  <div style="padding:24px 28px;background:#f9f9f9;border-bottom:1px solid #eee;">
    <div style="font-size:11px;font-weight:bold;letter-spacing:1px;color:#888;margin-bottom:12px;">
      👤 CUSTOMER DETAILS
    </div>
    <table style="font-size:14px;color:#333;width:100%;">
      <tr>
        <td style="color:#888;padding:4px 0;width:90px;">Name</td>
        <td style="font-weight:bold;">${customerName}</td>
      </tr>
      <tr>
        <td style="color:#888;padding:4px 0;">Email</td>
        <td>
          <a href="mailto:${customerEmail}" style="color:#2563eb;">
            ${customerEmail}
          </a>
        </td>
      </tr>
      <tr>
        <td style="color:#888;padding:4px 0;">Phone</td>
        <td>
          <a href="tel:${customerPhone}" style="color:#2563eb;">
            ${customerPhone}
          </a>
        </td>
      </tr>
      <tr>
        <td style="color:#888;padding:4px 0;vertical-align:top;">Delivery</td>
        <td style="font-weight:bold;color:#111;">
          ${selectedLocation?.display || "N/A"}
        </td>
      </tr>
      ${
        pinnedCoords
          ? `<tr>
              <td style="color:#888;padding:4px 0;">GPS</td>
              <td>
                <a href="https://www.openstreetmap.org/?mlat=${pinnedCoords.lat}&mlon=${pinnedCoords.lng}#map=17/${pinnedCoords.lat}/${pinnedCoords.lng}"
                   style="color:#2563eb;" target="_blank">
                  View on map ↗
                </a>
                &nbsp;(${pinnedCoords.lat.toFixed(5)}, ${pinnedCoords.lng.toFixed(5)})
              </td>
             </tr>`
          : ""
      }
    </table>
  </div>

  <!-- ITEMS TO PACK -->
  <div style="padding:24px 28px;">
    <div style="font-size:11px;font-weight:bold;letter-spacing:1px;color:#888;margin-bottom:12px;">
      📦 ITEMS TO PACK
    </div>
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr style="background:#f5f5f5;">
          <th style="padding:10px 8px;text-align:left;font-size:12px;color:#555;">Item</th>
          <th style="padding:10px 8px;text-align:center;font-size:12px;color:#555;">Qty</th>
          <th style="padding:10px 8px;text-align:right;font-size:12px;color:#555;">Price</th>
        </tr>
      </thead>
      <tbody>${itemRows(cartItems)}</tbody>
    </table>

    <!-- TOTALS -->
    <table style="width:100%;margin-top:16px;background:#f9f9f9;border-radius:8px;">
      <tr>
        <td style="padding:10px 16px;font-size:14px;color:#555;">Subtotal</td>
        <td style="padding:10px 16px;font-size:14px;color:#111;text-align:right;">
          ₦${subtotal.toLocaleString()}
        </td>
      </tr>
      <tr>
        <td style="padding:4px 16px 10px;font-size:14px;color:#555;">Delivery Fee</td>
        <td style="padding:4px 16px 10px;font-size:14px;color:#111;text-align:right;">
          ${deliveryFee === 0 ? "FREE (Pickup)" : "₦" + deliveryFee.toLocaleString()}
        </td>
      </tr>
      <tr style="border-top:2px solid #ddd;">
        <td style="padding:14px 16px;font-size:20px;font-weight:bold;color:#111;">
          TOTAL PAID
        </td>
        <td style="padding:14px 16px;font-size:20px;font-weight:bold;color:#16a34a;text-align:right;">
          ₦${total.toLocaleString()} ✅
        </td>
      </tr>
    </table>
  </div>

  <!-- ACTION FOOTER -->
  <div style="background:#facc15;padding:16px;text-align:center;">
    <p style="color:#000;font-weight:bold;margin:0;font-size:15px;">
      ⚡ Process this order immediately!
    </p>
  </div>

</div>
</body>
</html>`;

// ── VERIFY PAYMENT & SEND EMAILS ───
app.post("/api/verify-payment", async (req, res) => {
  const {
    reference,
    customerName,
    customerEmail,
    customerPhone,
    cartItems,
    selectedLocation,
    subtotal,
    deliveryFee,
    total,
    pinnedCoords,
  } = req.body;

  try {
    // 1. Verify with Paystack
    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );
    const verifyData = await verifyRes.json();

    if (!verifyData.data || verifyData.data.status !== "success") {
      console.error("❌ Payment not verified:", verifyData.message);
      return res.status(400).json({ error: "Payment not verified by Paystack" });
    }

    const payload = {
      reference,
      customerName,
      customerEmail,
      customerPhone,
      cartItems,
      selectedLocation,
      subtotal,
      deliveryFee,
      total,
      pinnedCoords,
    };

    // 2. Send receipt to customer
    await transporter.sendMail({
      from: `"The Real Thing" <${process.env.GMAIL_USER}>`,
      to: customerEmail,
      subject: `✅ Order Confirmed — ${reference}`,
      html: buildCustomerEmail(payload),
    });

    // 3. Send order alert to company
    await transporter.sendMail({
      from: `"The Real Thing Store" <${process.env.GMAIL_USER}>`,
      to: process.env.COMPANY_EMAIL,
      subject: `🛒 NEW ORDER — ₦${total.toLocaleString()} — ${reference}`,
      html: buildCompanyEmail(payload),
    });

    console.log(`✅ Order processed: ${reference} — ₦${total.toLocaleString()}`);
    res.json({ success: true, reference });

  } catch (err) {
    console.error("❌ Server error:", err.message);
    res.status(500).json({ error: "Server error", detail: err.message });
  }
});

// ── HEALTH CHECK (useful for deployment) ───
app.get("/", (req, res) => {
  res.json({ status: "The Real Thing server is running ✅" });
});

// ── START SERVER ───
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});