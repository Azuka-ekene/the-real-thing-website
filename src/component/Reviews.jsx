const Reviews = () => {

  const section = {
    padding: "5px 20px",
    backgroundColor: "#000",
    color: "white",
    textAlign: "center"
  };

  const container = {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
    marginTop: "50px"
  };

  const card = {
    backgroundColor: "#111",
    padding: "30px",
    borderRadius: "16px",
    width: "320px",
    textAlign: "left",
    border: "1px solid rgba(255,255,255,0.05)"
  };

  const name = {
    fontWeight: "bold",
    marginTop: "15px"
  };

  const location = {
    fontSize: "14px",
    color: "#9ca3af"
  };
  return (
    <div style={section}>
      
      {/* TITLE */}
      <h2 style={{ fontSize: "36px", marginBottom: "10px" }}>
   WHAT PEOPLE ARE SAYING
      </h2>
      <p style={{ color: "#9ca3af" }}>
        Real experiences from our customers
      </p>

      {/* CARDS */}
      <div style={container}>

        {/* CARD 1 */}
        <div style={card}>
          <p>
            “I ordered a gift box for my boyfriend and he hasn’t stopped talking about it. Packaging, quality, everything was perfect.”
          </p>
          <div style={name}>Tricia</div>
          <div style={location}>Edo, Benin City.</div>
        </div>

        {/* CARD 2 */}
        <div style={card}>
          <p>
            “I love how they have different bundles options to suit your man's personality. Top Notch service!”
          </p>
          <div style={name}>Ese</div>
          <div style={location}>Lekki, Lagos</div>
        </div>
        {/* CARD 3 */}
        <div style={card}>
          <p>
            “Fast delivery and a luxury feel, did I also mention exquisite packaging? I’ll definitely be ordering again.”
          </p>
          <div style={name}>Mary</div>
          <div style={location}>Port Harcourt</div>
        </div>

      </div>
    </div>
  );
};

export default Reviews;