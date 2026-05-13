import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

function ProductCard({ name, price, image, inStock }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "12px",
        overflow: "hidden",
        width: "200px",
      }}
    >
      <img
        src={image}
        alt={name}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />
      <div style={{ padding: "12px" }}>
        <p style={{ fontWeight: "bold", fontSize: "16px" }}>{name}</p>
        <p>{price.toLocaleString()} so'm</p>

        {inStock ? (
          <p style={{ color: "green" }}>✅ Mavjud</p>
        ) : (
          <p style={{ color: "red" }}>❌ Tugagan</p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
