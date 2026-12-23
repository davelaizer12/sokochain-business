import { useState } from "react";

const DEPTS = ["Farmer", "Miner", "Warehouse + Inputs", "Wholesaler", "Import & Export", "Logistics", "Factory", "Cooperative"];
const COUNTRIES = ["Tanzania - TSH", "Kenya - KES", "Uganda - UGX", "Rwanda - RWF", "Zambia - ZMW", "UAE - AED", "India - INR", "China - CNY", "Netherlands - EUR"];

export default function App() {
  const [view, setView] = useState("market");
  const [dept, setDept] = useState("All");
  const [country, setCountry] = useState("Tanzania - TSH");
  const [license, setLicense] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");
  const [moq, setMoq] = useState("");
  const [products, setProducts] = useState([]);
  const [rfqs, setRfqs] = useState([]);
  const [orders, setOrders] = useState([]);

  // Wallet - Starts at 0, no fake money
  const [balance] = useState(0);
  const [escrowHeld] = useState(0);

  const cur = country.split(" - ")[1] || "TSH";
  const filtered = dept === "All" ? products : products.filter(p => p.dept === dept);

  function postOffer() {
    if (!businessName || !stock || !price) return;
    setProducts([...products, { name: businessName, dept, seller: businessName, price: Number(price), unit: "per Ton", moq: moq || "0", stock, loc: country }]);
    setBusinessName(""); setStock(""); setPrice(""); setMoq("");
    setView("market");
  }

  function requestQuote(p) { setRfqs([...rfqs, p]); setView("rfqs"); }

  return (
    <div style={{ background: "#F9F5EB", minHeight: "100vh", fontFamily: "sans-serif", color: "#0B3D2E" }}>
      <header style={{ background: "#0B3D2E", color: "#fff", padding: "20px", display: "flex", justifyContent: "space-between" }}>
        <b style={{ color: "#C9A24B", fontSize: "22px" }}>SOKOCHAIN</b><span>B2B ONLY</span>
      </header>

      <nav style={{ display: "flex", gap: "8px", padding: "12px", background: "#fff", flexWrap: "wrap" }}>
        <button onClick={() => setView("market")}>Market</button>
        <button onClick={() => setView("post")}>Post Offer</button>
        <button onClick={() => setView("wallet")}>1 Wallet</button>
        <button onClick={() => setView("import")}>Import & Export</button>
        <button onClick={() => setView("rfqs")}>RFQs ({rfqs.length})</button>
        <button onClick={() => setView("escrow")}>Escrow</button>
      </nav>

      {view === "market" && (
        <div style={{ padding: "15px" }}>
          <h2>Live B2B Offers - Wholesale Only</h2>
          <select value={dept} onChange={e => setDept(e.target.value)} style={{ padding: "10px", width: "100%", marginBottom: "12px" }}>
            <option>All</option>{DEPTS.map(d => <option key={d}>{d}</option>)}
          </select>
          {filtered.length === 0 ? (
            <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center" }}>
              <b>No offers yet.</b><br />No users yet. Post your first offer.<br />
              <button onClick={() => setView("post")} style={{ background: "#0B3D2E", color: "#C9A24B", border: "none", padding: "10px 18px", borderRadius: "8px", marginTop: "12px", fontWeight: "bold" }}>Post First Offer</button>
            </div>
          ) : filtered.map((p, i) => (
            <div key={i} style={{ background: "#fff", borderLeft: "5px solid #C9A24B", padding: "15px", marginBottom: "12px", borderRadius: "10px" }}>
              <b>{p.name}</b> <span style={{ fontSize: "12px", background: "#F9F5EB", padding: "3px 8px", borderRadius: "10px" }}>{p.dept}</span>
              <div>{p.seller}</div>
              <div style={{ margin: "8px 0" }}><b>{cur} {p.price.toLocaleString()}</b> {p.unit}</div>
              <div>Min Order: {p.moq} | Stock: {p.stock}</div>
              <button onClick={() => requestQuote(p)} style={{ background: "#0B3D2E", color: "#C9A24B", border: "none", padding: "10px 18px", borderRadius: "8px", marginTop: "10px", fontWeight: "bold" }}>Request Quote</button>
            </div>
          ))}
        </div>
      )}

      {view === "post" && (
        <div style={{ padding: "15px" }}>
          <h2>Post Your Offer - Fill What You Truly Have</h2>
          <div style={{ background: "#fff", padding: "15px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <label>Department</label><select value={dept} onChange={e => setDept(e.target.value)} style={{ padding: "10px" }}>{DEPTS.map(d => <option key={d}>{d}</option>)}</select>
            <label>Product / Business Name</label><input value={businessName} onChange={e => setBusinessName(e.target.value)} placeholder="e.g. Maize" style={{ padding: "10px" }} />
            <label>Stock You Truly Have</label><input value={stock} onChange={e => setStock(e.target.value)} placeholder="e.g. 0 Tons - fill real amount" style={{ padding: "10px" }} />
            <label>Your Wholesale Price ({cur})</label><input value={price} onChange={e => setPrice(e.target.value)} placeholder="0" type="number" style={{ padding: "10px" }} />
            <label>Minimum Order</label><input value={moq} onChange={e => setMoq(e.target.value)} placeholder="e.g. 10 Tons" style={{ padding: "10px" }} />
            <button onClick={postOffer} style={{ background: "#0B3D2E", color: "#C9A24B", border: "none", padding: "12px", borderRadius: "8px", fontWeight: "bold" }}>Post Offer</button>
          </div>
        </div>
      )}

      {view === "wallet" && (
        <div style={{ padding: "15px" }}>
          <h2>1 Wallet - Central For All Departments</h2>
          <div style={{ background: "#0B3D2E", color: "#fff", padding: "20px", borderRadius: "12px" }}>
            <div>Balance</div><b style={{ fontSize: "28px", color: "#C9A24B" }}>{cur} {balance.toLocaleString()}</b>
            <div style={{ fontSize: "13px" }}>TZ Users: TSH Always | Foreign: Your Country Currency</div>
            <div style={{ marginTop: "12px" }}>Escrow Held: {cur} {escrowHeld.toLocaleString()} | Available: {cur} {balance.toLocaleString()}</div>
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}><button style={{ flex: 1, padding: "12px", background: "#0B3D2E", color: "#C9A24B", border: "none", borderRadius: "8px" }}>Add Funds</button><button style={{ flex: 1, padding: "12px", background: "#fff", border: "1px solid #0B3D2E", borderRadius: "8px" }}>Withdraw</button></div>
          <h3 style={{ marginTop: "20px" }}>History</h3>
          {orders.length === 0 ? <p>No transactions yet. Your real orders will appear here.</p> : orders.map((o, i) => <div key={i}>{o.name}</div>)}
        </div>
      )}

      {view === "import" && (
        <div style={{ padding: "15px" }}>
          <h2>Import & Export</h2>
          <label>Your Country</label>
          <select value={country} onChange={e => setCountry(e.target.value)} style={{ padding: "10px", width: "100%", margin: "8px 0 15px" }}>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</select>
          <div style={{ background: "#fff", padding: "15px", borderRadius: "10px" }}>
            <b>Upload Business License - Required For Govt Approval</b><br />
            <input value={license} onChange={e => setLicense(e.target.value)} placeholder="License No" style={{ padding: "10px", width: "95%", marginTop: "8px" }} />
            <div style={{ fontSize: "13px", marginTop: "8px" }}>Status: {license ? "Pending Govt Approval" : "Not Submitted"}</div>
          </div>
          <h3 style={{ marginTop: "15px" }}>Export Orders</h3>
          {orders.length === 0 ? <p>No export orders yet.</p> : orders.map((o, i) => <div key={i}>{o.name}</div>)}
        </div>
      )}

      {view === "rfqs" && (
        <div style={{ padding: "15px" }}><h2>My RFQs ({rfqs.length})</h2>{rfqs.length === 0 ? <p>No RFQs yet.</p> : rfqs.map((p, i) => <div key={i} style={{ background: "#fff", padding: "15px", marginBottom: "10px", borderRadius: "10px" }}><b>{p.name}</b><br />Pending Seller Reply - Escrow Protected</div>)}</div>
      )}

      {view === "escrow" && (
        <div style={{ padding: "15px" }}><h2>Escrow Protection</h2><p>Pay - Hold - Deliver - Release. No direct pay to seller.</p><p>Escrow Held: {cur} {escrowHeld.toLocaleString()}</p></div>
      )}
    </div>
  );
}
