import { useState } from "react";

const DEPTS = ["Farmer", "Miner", "Warehouse + Inputs", "Wholesaler", "Import & Export", "Logistics", "Factory", "Cooperative"];
const COUNTRIES = ["Tanzania - TSH", "Kenya - KES", "Uganda - UGX", "Rwanda - RWF", "Zambia - ZMW", "UAE - AED", "India - INR", "China - CNY", "Netherlands - EUR"];

export default function App() {
  const [view, setView] = useState("market");
  const [dept, setDept] = useState("Farmer");
  const [filter, setFilter] = useState("All");
  const [country, setCountry] = useState("Tanzania - TSH");
  const [license, setLicense] = useState("");
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");
  const [moq, setMoq] = useState("");
  const [products, setProducts] = useState([]);
  const [rfqs, setRfqs] = useState([]);
  const [balance] = useState(0);
  const [escrow] = useState(0);

  const cur = country.split(" - ")[1];
  const list = filter === "All" ? products : products.filter((p) => p.dept === filter);

  function postOffer() {
    if (!name || !stock || !price) return;
    setProducts([...products, { name: name, dept: dept, stock: stock, price: price, moq: moq }]);
    setName(""); setStock(""); setPrice(""); setMoq("");
    setView("market");
  }

  function requestQuote(p) {
    setRfqs([...rfqs, p]);
    setView("rfqs");
  }

  const btn = { background: "#0B3D2E", color: "#C9A24B", border: "none", padding: "10px 18px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" };
  const input = { padding: "10px", width: "100%", boxSizing: "border-box" };
  const card = { background: "#fff", padding: "15px", marginBottom: "12px", borderRadius: "10px", borderLeft: "5px solid #C9A24B" };

  return (
    <div style={{ background: "#F9F5EB", minHeight: "100vh", fontFamily: "sans-serif", color: "#0B3D2E" }}>
      <div style={{ background: "#0B3D2E", color: "#fff", padding: "20px", display: "flex", justifyContent: "space-between" }}>
        <b style={{ color: "#C9A24B", fontSize: "22px" }}>SOKOCHAIN</b>
        <span>B2B ONLY</span>
      </div>

      <div style={{ display: "flex", gap: "8px", padding: "12px", background: "#fff", flexWrap: "wrap" }}>
        <button onClick={() => setView("market")}>Market</button>
        <button onClick={() => setView("post")}>Post Offer</button>
        <button onClick={() => setView("wallet")}>1 Wallet</button>
        <button onClick={() => setView("import")}>Import & Export</button>
        <button onClick={() => setView("rfqs")}>RFQs ({rfqs.length})</button>
        <button onClick={() => setView("escrow")}>Escrow</button>
      </div>

      {view === "market" && (
        <div style={{ padding: "15px" }}>
          <h2>Live B2B Offers - Wholesale Only</h2>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={input}>
            <option>All</option>
            {DEPTS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <div style={{ marginTop: "12px" }}>
            {list.length === 0 ? (
              <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
                <b>No offers yet.</b><br />No users yet. Post your first offer.<br />
                <button onClick={() => setView("post")} style={{ ...btn, marginTop: "12px" }}>Post First Offer</button>
              </div>
            ) : list.map((p, i) => (
              <div key={i} style={card}>
                <b>{p.name}</b> - {p.dept}<br />
                Stock: {p.stock}<br />
                <b>{cur} {p.price}</b> per Ton<br />
                Min Order: {p.moq || "0"}<br />
                <button onClick={() => requestQuote(p)} style={{ ...btn, marginTop: "10px" }}>Request Quote</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === "post" && (
        <div style={{ padding: "15px" }}>
          <h2>Post Your Offer - Fill What You Truly Have</h2>
          <div style={{ background: "#fff", padding: "15px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <label>Department</label>
            <select value={dept} onChange={(e) => setDept(e.target.value)} style={input}>
              {DEPTS.map((d) => <option key={d}>{d}</option>)}
            </select>
            <label>Product Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Maize" style={input} />
            <label>Real Stock</label>
            <input value={stock} onChange={(e) => setStock(e.target.value)} placeholder="e.g. 50 Tons" style={input} />
            <label>Wholesale Price ({cur})</label>
            <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0" type="number" style={input} />
            <label>Minimum Order</label>
            <input value={moq} onChange={(e) => setMoq(e.target.value)} placeholder="e.g. 10 Tons" style={input} />
            <button onClick={postOffer} style={btn}>Post Offer</button>
          </div>
        </div>
      )}

      {view === "wallet" && (
        <div style={{ padding: "15px" }}>
          <h2>1 Wallet - Central For All Departments</h2>
          <div style={{ background: "#0B3D2E", color: "#fff", padding: "20px", borderRadius: "12px" }}>
            <div>Balance</div>
            <b style={{ fontSize: "28px", color: "#C9A24B" }}>{cur} {balance}</b>
            <div style={{ fontSize: "13px" }}>TZ Users: TSH Always - Foreign: Your Country Currency</div>
            <div style={{ marginTop: "12px" }}>Escrow Held: {cur} {escrow} | Available: {cur} {balance}</div>
          </div>
          <p style={{ marginTop: "15px" }}>No transactions yet. Departments show history only, money lives in Wallet only.</p>
        </div>
      )}

      {view === "import" && (
        <div style={{ padding: "15px" }}>
          <h2>Import & Export</h2>
          <label>Your Country - Currency Follows Country</label>
          <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ ...input, margin: "8px 0 15px" }}>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <div style={{ background: "#fff", padding: "15px", borderRadius: "10px" }}>
