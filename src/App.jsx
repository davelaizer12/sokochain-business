import { useState } from "react";

export default function App() {
  const [view, setView] = useState("market");
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");

  function postOffer() {
    if (!name) return;
    setProducts([...products, { name, stock, price }]);
    setName(""); setStock(""); setPrice("");
    setView("market");
  }

  return (
    <div style={{ background: "#F9F5EB", minHeight: "100vh", fontFamily: "sans-serif", color: "#0B3D2E", padding: "0" }}>
      <div style={{ background: "#0B3D2E", color: "#fff", padding: "20px", display: "flex", justifyContent: "space-between" }}>
        <b style={{ color: "#C9A24B", fontSize: "22px" }}>SOKOCHAIN</b><span>B2B ONLY</span>
      </div>
      <div style={{ display: "flex", gap: "8px", padding: "12px", background: "#fff" }}>
        <button onClick={() => setView("market")}>Market</button>
        <button onClick={() => setView("post")}>Post Offer</button>
        <button onClick={() => setView("wallet")}>1 Wallet</button>
      </div>

      {view === "market" && (
        <div style={{ padding: "15px" }}>
          <h2>Live B2B Offers</h2>
          {products.length === 0 ? (
            <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
              <b>No offers yet.</b><br />No users yet. Post your first offer.<br />
              <button onClick={() => setView("post")} style={{ background: "#0B3D2E", color: "#C9A24B", border: "none", padding: "10px 18px", borderRadius: "8px", marginTop: "12px" }}>Post First Offer</button>
            </div>
          ) : products.map((p, i) => (
            <div key={i} style={{ background: "#fff", padding: "15px", marginBottom: "10px", borderRadius: "10px", borderLeft: "5px solid #C9A24B" }}>
              <b>{p.name}</b><br />Stock: {p.stock}<br />TSH {p.price} per Ton
            </div>
          ))}
        </div>
      )}

      {view === "post" && (
        <div style={{ padding: "15px" }}>
          <h2>Post Your Offer</h2>
          <div style={{ background: "#fff", padding: "15px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Product e.g. Maize" style={{ padding: "10px" }} />
            <input value={stock} onChange={e => setStock(e.target.value)} placeholder="Real Stock e.g. 50 Tons" style={{ padding: "10px" }} />
            <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price TSH e.g. 850000" type="number" style={{ padding: "10px" }} />
            <button onClick={postOffer} style={{ background: "#0B3D2E", color: "#C9A24B", border: "none", padding: "12px", borderRadius: "8px" }}>Post Offer</button>
          </div>
        </div>
      )}

      {view === "wallet" && (
        <div style={{ padding: "15px" }}>
          <h2>1 Wallet - Central</h2>
          <div style={{ background: "#0B3D2E", color: "#fff", padding: "20px", borderRadius: "12px" }}>
            <div>Balance</div><b style={{ fontSize: "28px", color: "#C9A24B" }}>TSH 0</b>
            <div>Escrow Held: TSH 0</div>
          </div>
          <p>No transactions yet.</p>
        </div>
      )}
    </div>
  );
}
