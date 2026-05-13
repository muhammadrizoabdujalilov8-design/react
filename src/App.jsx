import { useState } from "react";

// // 1-topshiriq //
// function ProductCard({ name, price, image, inStock }) {
//   return (
//     <div
//       style={{
//         background: "var(--color-background-primary)",
//         border: "0.5px solid var(--color-border-tertiary)",
//         borderRadius: "var(--border-radius-lg)",
//         overflow: "hidden",
//         width: "220px",
//         transition: "transform 0.2s, box-shadow 0.2s",
//         cursor: "default",
//       }}
//       onMouseEnter={(e) =>
//         (e.currentTarget.style.transform = "translateY(-4px)")
//       }
//       onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
//     >
//       {/* Rasm */}
//       <div
//         style={{
//           height: "180px",
//           overflow: "hidden",
//           background: "var(--color-background-secondary)",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//         }}
//       >
//         <img
//           src={image}
//           alt={name}
//           style={{ width: "100%", height: "100%", objectFit: "cover" }}
//           onError={(e) => {
//             e.target.style.display = "none";
//             e.target.parentNode.innerHTML = `<span style="font-size:48px">📦</span>`;
//           }}
//         />
//       </div>

//       {/* Kontent */}
//       <div style={{ padding: "14px 16px 16px" }}>
//         <p
//           style={{
//             margin: "0 0 4px",
//             fontSize: "15px",
//             fontWeight: 500,
//             color: "var(--color-text-primary)",
//             whiteSpace: "nowrap",
//             overflow: "hidden",
//             textOverflow: "ellipsis",
//           }}
//         >
//           {name}
//         </p>

//         <p
//           style={{
//             margin: "0 0 14px",
//             fontSize: "17px",
//             fontWeight: 500,
//             color: "var(--color-text-primary)",
//           }}
//         >
//           {price.toLocaleString()} so'm
//         </p>

//         {/* Holat badge */}
//         {inStock ? (
//           <span
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: "5px",
//               fontSize: "12px",
//               fontWeight: 500,
//               padding: "4px 10px",
//               borderRadius: "var(--border-radius-md)",
//               background: "var(--color-background-success)",
//               color: "var(--color-text-success)",
//             }}
//           >
//             <i
//               className="ti ti-circle-check"
//               aria-hidden="true"
//               style={{ fontSize: "14px" }}
//             />
//             Mavjud
//           </span>
//         ) : (
//           <span
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: "5px",
//               fontSize: "12px",
//               fontWeight: 500,
//               padding: "4px 10px",
//               borderRadius: "var(--border-radius-md)",
//               background: "var(--color-background-danger)",
//               color: "var(--color-text-danger)",
//             }}
//           >
//             <i
//               className="ti ti-circle-x"
//               aria-hidden="true"
//               style={{ fontSize: "14px" }}
//             />
//             Tugagan
//           </span>
//         )}
//       </div>
//     </div>
//   );
// }
// const products = [
//   {
//     id: 1,
//     name: "Apple iPhone 15 Pro",
//     price: 14_500_000,
//     image:
//       "https://images.unsplash.com/photo-1697556793823-4ac785d20f28?w=400&q=80",
//     inStock: true,
//   },
//   {
//     id: 2,
//     name: "Samsung Galaxy S24",
//     price: 10_200_000,
//     image:
//       "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80",
//     inStock: false,
//   },
//   {
//     id: 3,
//     name: "Sony WH-1000XM5",
//     price: 3_800_000,
//     image:
//       "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80",
//     inStock: true,
//   },
// ];

// export default function App() {
//   return (
//     <div style={{ padding: "2rem 1.5rem" }}>
//       <h2 style={{ sr: "only" }}>ProductCard — props namoyishi</h2>

//       {/* Sarlavha */}
//       <p
//         style={{
//           fontSize: "11px",
//           fontWeight: 500,
//           letterSpacing: "0.08em",
//           textTransform: "uppercase",
//           color: "var(--color-text-tertiary)",
//           margin: "0 0 6px",
//         }}
//       >
//         Props namoyishi
//       </p>
//       <p
//         style={{
//           fontSize: "20px",
//           fontWeight: 500,
//           color: "var(--color-text-primary)",
//           margin: "0 0 1.5rem",
//         }}
//       >
//         ProductCard komponenti
//       </p>

//       {/* Kartalar */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "16px",
//         }}
//       >
//         {products.map((p) => (
//           <ProductCard
//             key={p.id}
//             name={p.name}
//             price={p.price}
//             image={p.image}
//             inStock={p.inStock}
//           />
//         ))}
//       </div>

//       {/* Props jadvali */}
//       <div
//         style={{
//           marginTop: "2.5rem",
//           background: "var(--color-background-secondary)",
//           borderRadius: "var(--border-radius-lg)",
//           padding: "1rem 1.25rem",
//         }}
//       >
//         <p
//           style={{
//             margin: "0 0 12px",
//             fontSize: "13px",
//             fontWeight: 500,
//             color: "var(--color-text-primary)",
//           }}
//         >
//           Qabul qilinayotgan props'lar
//         </p>
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "auto auto 1fr",
//             gap: "6px 20px",
//             fontSize: "13px",
//           }}
//         >
//           {[
//             ["name", "string", "Mahsulot nomi"],
//             ["price", "number", "Narxi (so'm)"],
//             ["image", "string", "Rasm URL manzili"],
//             ["inStock", "boolean", "Omborda bormi yoki yo'qmi"],
//           ].map(([prop, type, desc]) => (
//             <>
//               <code
//                 key={prop + "n"}
//                 style={{
//                   color: "var(--color-text-info)",
//                   fontFamily: "var(--font-mono)",
//                 }}
//               >
//                 {prop}
//               </code>
//               <span
//                 key={prop + "t"}
//                 style={{
//                   color: "var(--color-text-warning)",
//                   fontFamily: "var(--font-mono)",
//                   fontSize: "12px",
//                   alignSelf: "center",
//                 }}
//               >
//                 {type}
//               </span>
//               <span
//                 key={prop + "d"}
//                 style={{ color: "var(--color-text-secondary)" }}
//               >
//                 {desc}
//               </span>
//             </>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // 2-topshiriq //

// function ProductCard({ name, price, image, inStock }) {
//   return (
//     <div
//       style={{
//         border: "1px solid #ccc",
//         borderRadius: "12px",
//         overflow: "hidden",
//         width: "200px",
//       }}
//     >
//       {/* Rasm */}
//       <img
//         src={image}
//         alt={name}
//         style={{ width: "100%", height: "180px", objectFit: "cover" }}
//       />

//       {/* Kontent */}
//       <div style={{ padding: "12px" }}>
//         <p style={{ fontWeight: "bold", fontSize: "16px" }}>{name}</p>
//         <p>{price.toLocaleString()} so'm</p>

//         {/* Shartli render */}
//         {inStock ? (
//           <p style={{ color: "green" }}>✅ Mavjud</p>
//         ) : (
//           <p style={{ color: "red" }}>❌ Tugagan</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProductCard;

// 3-topshiriq //

import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <ProductCard
        name="iPhone 15"
        price={12500000}
        image="https://via.placeholder.com/200"
        inStock={true}
      />
      <ProductCard
        name="Samsung Galaxy S24"
        price={9800000}
        image="https://via.placeholder.com/200"
        inStock={false}
      />
      <ProductCard
        name="Xiaomi 14"
        price={7600000}
        image="https://via.placeholder.com/200"
        inStock={true}
      />
    </div>
  );
}

export default App;
