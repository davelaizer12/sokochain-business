import { useState } from "react";

const DEPTS = ["Farmer", "Miner", "Warehouse + Inputs", "Wholesaler", "Import & Export", "Logistics", "Factory", "Cooperative"];
const COUNTRIES = ["Tanzania - TSH", "Kenya - KES", "Uganda - UGX", "Rwanda - RWF", "Zambia - ZMW", "UAE - AED", "India - INR", "China - CNY", "Netherlands - EUR"];

const PRODUCTS = [
  { id: 1, name: "Maize", dept: "Farmer", seller: "Dodoma Farmers Coop", price: 850000, unit: "per Ton", moq: "10 Tons", stock: "240 Tons", loc: "Dodoma" },
  { id: 2, name: "Copper", dept: "Miner", seller: "Geita Miners Group", price: 18500000, unit: "per Ton", moq: "5 Tons", stock: "42 Tons", loc: "Geita" },
  { id: 3, name: "Cashew Nuts", dept: "Farmer", seller: "Mtwara Exporters", price: 3200000, unit: "per Ton", moq: "5 Tons", stock: "68 Tons", loc: "Mtwara" },
  { id: 4, name: "Coffee", dept: "Farmer", seller: "Kilimanjaro Union", price: 9500000, unit: "per Ton", moq: "2 Tons", stock: "15 Tons", loc: "Moshi" },
  { id: 5, name: "Sesame", dept: "Farmer", seller: "Singida Traders", price: 2800000, unit: "per Ton", moq: "5 Tons", stock: "90 Tons", loc: "Singida" },
  { id: 6, name: "Cattle", dept: "Farmer", seller: "Shinyanga Ranch", price: 950000, unit: "per Head", moq: "20 Heads", stock: "350 Heads", loc: "Shinyanga" },
  { id: 7, name: "Maize Flour", dept: "Factory", seller: "Azam Flour Mills", price: 1250000, unit: "per Ton", moq: "20 Tons", stock: "500 Tons", loc: "Dar es Salaam" },
  { id: 8, name: "Fertilizer - UREA", dept: "Warehouse + Inputs", seller: "Amani Warehouse Ltd", price: 1450000, unit: "per Ton", moq: "5 Tons", stock: "120 Tons", loc: "Ilala" },
  { id: 9, name: "Cold Chain Truck", dept: "Logistics", seller: "Dar Logistics Co", price: 850000, unit: "per Trip", moq: "1 Trip", stock: "12 Trucks", loc: "Dar es Salaam" },
];

export default function App() {
  const [view, setView] = useState("market");
  const [dept, setDept] = useState("All");
  const [wallet] = useState(6800000);
  const [country, setCountry] = useState("Tanzania - TSH");
  const [license, setLicense] = useState("");
  const [rfqs, setRfqs] = useState([]);
  const [orders] = useState([
    { name: "Coffee to Rotterdam", amount: 46000000, status: "In Transit" },
    { name: "Cashew to Dubai", amount: 28000000, status: "Escrow Held" },
  ]);

  const filtered = dept === "All" ? PRODUCTS : PRODUCTS.filter(p => p.dept === dept);
  const cur = country.split(" - ")[1] || "TSH";

  function requestQuote(p) { setRfqs([...rfqs, p]); setView("rfqs"); }

  return (
    <div style={{ background: "#F9F5EB", minHeight: "100vh", fontFamily: "sans-serif", color: "#0B3D2E" }}>
      <header style={{ background: "#0B3D2E", color: "#fff", padding: "20px", display: "flex", justifyContent: "space-between" }}>
        <b style={{ color: "#C9A24B", fontSize: "22px" }}>SOKOCHAIN</b><span>B2B ONLY</span>
      </header>

      <nav style={{ display: "flex", gap: "8px", padding: "12px", background: "#fff", flexWrap: "wrap" }}>
        <button onClick={() => setView("market")}>Market</button>
        <button onClick={() => setView("wallet")}>1 Wallet</button>
        <button onClick={() => setView("import")}>Import & Export</button>
        <button onClick={() => setView("rfqs")}>RFQs ({rfqs.length})</button>
        <button onClick={() => setView("escrow")}>Escrow</button>
      </nav>

      {view === "market" && (
        <div style={{ padding: "15px" }}>
          <h2>Live B2B Offers - Wholesale Only - TSH</h2>
          <select value={dept} onChange={e => setDept(e.target.value)} style={{ padding: "10px", width: "100%", marginBottom: "12px" }}>
            <option>All</option>{DEPTS.map(d => <option key={d}>{d}</option>)}
          </select>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
            {DEPTS.map(d => <span key={d} onClick={() => setDept(d)} style={{ background: dept === d ? "#0B3D2E" : "#fff", color: dept === d ? "#C9A24B" : "#0B3D2E", padding: "6px 10px", borderRadius: "20px", fontSize: "12px", cursor: "pointer", border: "1px solid #C9A24B" }}>{d}</span>)}
          </div>
          {filtered.map(p => (
            <div key={p.id} style={{ background: "#fff", borderLeft: "5px solid #C9A24B", padding: "15px", marginBottom: "12px", borderRadius: "10px" }}>
              <b>{p.name}</b> <span style={{ fontSize: "12px", background: "#F9F5EB", padding: "3px 8px", borderRadius: "10px" }}>{p.dept}</span>
              <div>{p.seller} - {p.loc}</div>
              <div style={{ margin: "8px 0" }}><b>{cur} {p.price.toLocaleString()}</b> {p.unit}</div>
              <div>Min Order: {p.moq} | Stock: {p.stock}</div>
              <button onClick={() => requestQuote(p)} style={{ background: "#0B3D2E", color: "#C9A24B", border: "none", padding: "10px 18px", borderRadius: "8px", marginTop: "10px", fontWeight: "bold" }}>Request Quote</button>
            </div>
          ))}
        </div>
      )}

      {view === "wallet" && (
        <div style={{ padding: "15px" }}>
          <h2>1 Wallet - Central For All Departments</h2>
          <div style={{ background: "#0B3D2E", color: "#fff", padding: "20px", borderRadius: "12px" }}>
            <div>Balance</div><b style={{ fontSize: "28px", color: "#C9A24B" }}>{cur} {wallet.toLocaleString()}</b>
            <div style={{ fontSize: "13px" }}>TZ Users: TSH Always | Foreign: Your Country Currency</div>
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}><button style={{ flex: 1, padding: "12px", background: "#0B3D2E", color: "#C9A24B", border: "none", borderRadius: "8px" }}>Add Funds - M-Pesa / Bank / Card</button><button style={{ flex: 1, padding: "12px", background: "#fff", border: "1px solid #0B3D2E", borderRadius: "8px" }}>Withdraw</button></div>
          <h3 style={{ marginTop: "20px" }}>History - All Departments In One Place</h3>
          {orders.map((o, i) => <div key={i} style={{ background: "#fff", padding: "12px", marginBottom: "8px", borderRadius: "8px" }}><b>{o.name}</b><br />{cur} {o.amount.toLocaleString()} - {o.status}</div>)}
          <p style={{ fontSize: "13px" }}>Departments show history only. Money lives in Wallet only.</p>
        </div>
      )}

      {view === "import" && (
        <div style={{ padding: "15px" }}>
          <h2>Import & Export - TSH Settlement For TZ</h2>
          <label>Your Country - Currency Follows Country</label>
          <select value={country} onChange={e => setCountry(e.target.value)} style={{ padding: "10px", width: "100%", margin: "8px 0 15px" }}>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</select>
          <div style={{ background: "#fff", padding: "15px", borderRadius: "10px", marginBottom: "12px" }}>
            <b>Upload Business License - Required For Govt Approval</b><br />
            <input value={license} onChange={e => setLicense(e.target.value)} placeholder="License No / Upload File Name" style={{ padding: "10px", width: "95%", marginTop: "8px" }} />
            <div style={{ fontSize: "13px", marginTop: "8px" }}>Status: {license ? "Pending Govt Approval - No Trade Until Approved" : "Not Submitted - Upload To Unlock Trade"}</div>
            <div style={{ fontSize: "13px" }}>Also Required: Tax ID + Export/Import Permit</div>
          </div>
          <h3>Export Orders</h3>
          {orders.map((o, i) => <div key={i} style={{ background: "#fff", padding: "15px", marginBottom: "10px", borderRadius: "10px", borderLeft: "5px solid #C9A24B" }}><b>{o.name}</b><br /><b>TSH {o.amount.toLocaleString()}</b> - {o.status}<br /><span style={{ fontSize: "12px" }}>TZ Seller Receives TSH Always - Rate Locked At Payment</span></div>)}
          <p style={{ fontSize: "13px" }}>Rule: Buyer pays in own currency - TZ seller receives TSH - Escrow converts, rate shown before pay.</p>
        </div>
      )}

      {view === "rfqs" && (
        <div style={{ padding: "15px" }}><h2>My RFQs</h2>{rfqs.length === 0 ? <p>No RFQs yet.</p> : rfqs.map((p, i) => <div key={i} style={{ background: "#fff", padding: "15px", marginBottom: "10px", borderRadius: "10px" }}><b>{p.name}</b> - {p.seller}<br />Status: Pending Seller Reply - Escrow Protected</div>)}</div>
      )}

      {view === "escrow" && (
        <div style={{ padding: "15px" }}><h2>Escrow Protection</h2><p>Pay - Hold - Deliver - Release. No direct pay to seller.</p><p>TZ: M-Pesa / Tigo / Airtel / Bank - Instant Release. Africa: Same Day. International: After Clearing (1-2 days) - Auto Release, No Manual Delay.</p></div>
      )}
    </div>
  );
}
