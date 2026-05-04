import NavBar from "../component/NavBar";
import Footer from "../component/Footer";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useState } from "react";

import box1 from "../assets/minibox.jpeg";
import box2 from "../assets/classicBox.jpeg";
import box3 from "../assets/premiumBox.jpeg";

    function Boxes() {
    const { addToCart, cartItems, increaseQty, decreaseQty, removeItem } = useContext(CartContext);

    const boxes = [
        { id: 1, name: "Mini Box", price: 7000, img: box1, stock: 200 },
        { id: 2, name: "Classic Box", price: 7000, img: box2, stock: 200 },
        { id: 3, name: "Premium Box", price: 10000, img: box3, stock: 200 },
    ];
    const page = {
        backgroundColor: "#000",
        color: "white",
        minHeight: "100vh"
    };

    const container = {
        display: "flex",
        gap: "30px",
        padding: "80px",
        justifyContent: "center",
        flexWrap: "wrap"
    };

    const card = {
        width: "300px",
        background: "#111",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "0.3s"
    };

    return (
        <div style={page}>
            <NavBar />

            <h1 style={{ textAlign: "center", marginTop: "40px" }}>
                SELECT YOUR BOX
            </h1>

            <div style={container}>
                {boxes.map((box) => (
                    <div key={box.id} style={card}>

                        <img
                            src={box.img}
                            alt={box.name}
                            style={{ width: "100%", height: "250px", objectFit: "cover" }} />

                        <div style={{ padding: "20px" }}>
                            <h3>{box.name}</h3>
                            <p>₦{box.price.toLocaleString()}</p>
                            <p style={{ color: "#9ca3af" }}>
                                {box.stock} left
                            </p>

                            <button onClick={() => addToCart(box)}style={{
                                    marginTop: "10px",
                                    width: "100%",
                                    padding: "12px",
                                    background: "#facc15",
                                    border: "none",
                                    cursor: "cursor",
                                    fontWeight: "bold"
                                }}
                            >
                                Add to Cart
                            </button>
                        </div>

                    </div>
                ))}
            </div>
            <Footer />
        </div>
    );
}
export default Boxes;