import { useState } from "react";
const DEPTS=["Farmer","Miner","Warehouse + Inputs","Wholesaler","Import & Export","Logistics","Factory","Cooperative"];
const COUNTRIES=["Tanzania - TSH","Kenya - KES","Uganda - UGX","UAE - AED","China - CNY","Netherlands - EUR"];
export default function App(){
const [view,setView]=useState("market");
const [dept,setDept]=useState("Farmer");
const [filter,setFilter]=useState("All");
const [country,setCountry]=useState("Tanzania - TSH");
const [license,setLicense]=useState("");
const [name,setName]=useState("");
const [stock,setStock]=useState("");
const [price,setPrice]=useState("");
const [moq,setMoq]=useState("");
const [products,setProducts]=useState([]);
const [rfqs,setRfqs]=useState([]);
const cur=country.split(" - ")[1];
const list=filter==="All"?products:products.filter(p=>p.dept===filter);
function post(){if(!name||!stock||!price)return;setProducts([...products,{name,dept,stock,price,moq}]);setName("");setStock("");setPrice("");setMoq("");setView("market");}
const btn={background:"#0B3D2E",color:"#C9A24B",border:"none",padding:"10px 18px",borderRadius:"8px",fontWeight:"bold"};
const inp={padding:"10px",width:"100%",boxSizing:"border-box"};
const card={background:"#fff",padding:"15px",marginBottom:"12px",borderRadius:"10px",borderLeft:"5px solid #C9A24B"};
return(
<div style={{background:"#F9F5EB",minHeight:"100vh",fontFamily:"sans-serif",color:"#0B3D2E"}}>
<div style={{background:"#0B3D2E",color:"#fff",padding:"20px",display:"flex",justifyContent:"space-between"}}><b style={{color:"#C9A24B",fontSize:"22px"}}>SOKOCHAIN</b><span>B2B ONLY</span></div>
<div style={{display:"flex",gap:"8px",padding:"12px",background:"#fff",flexWrap:"wrap"}}>
<button onClick={()=>setView("market")}>Market</button>
<button onClick={()=>setView("post")}>Post Offer</button>
<button onClick={()=>setView("wallet")}>1 Wallet</button>
<button onClick={()=>setView("import")}>Import & Export</button>
<button onClick={()=>setView("rfqs")}>RFQs ({rfqs.length})</button>
<button onClick={()=>setView("escrow")}>Escrow</button>
</div>
{view==="market"&&<div style={{padding:"15px"}}><h2>Live B2B Offers</h2>
<select value={filter} onChange={e=>setFilter(e.target.value)} style={inp}><option>All</option>{DEPTS.map(d=><option key={d}>{d}</option>)}</select>
<div style={{marginTop:"12px"}}>{list.length===0?<div style={{background:"#fff",padding:"20px",borderRadius:"10px",textAlign:"center"}}><b>No offers yet.</b><br/>Post your first offer.<br/><button onClick={()=>setView("post")} style={{...btn,marginTop:"12px"}}>Post First Offer</button></div>:list.map((p,i)=><div key={i} style={card}><b>{p.name}</b> - {p.dept}<br/>Stock: {p.stock}<br/><b>{cur} {p.price}</b> per Ton<br/>Min Order: {p.moq||"0"}<br/><button onClick={()=>{setRfqs([...rfqs,p]);setView("rfqs");}} style={{...btn,marginTop:"10px"}}>Request Quote</button></div>)}</div></div>}
{view==="post"&&<div style={{padding:"15px"}}><h2>Post Offer - Real Stock Only</h2><div style={{background:"#fff",padding:"15px",borderRadius:"10px",display:"flex",flexDirection:"column",gap:"10px"}}>
<select value={dept} onChange={e=>setDept(e.target.value)} style={inp}>{DEPTS.map(d=><option key={d}>{d}</option>)}</select>
<input value={name} onChange={e=>setName(e.target.value)} placeholder="Product e.g. Maize" style={inp}/>
<input value={stock} onChange={e=>setStock(e.target.value)} placeholder="Real Stock e.g. 50 Tons" style={inp}/>
<input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price 0" type="number" style={inp}/>
<input value={moq} onChange={e=>setMoq(e.target.value)} placeholder="Min Order e.g. 10 Tons" style={inp}/>
<button onClick={post} style={btn}>Post Offer</button></div></div>}
{view==="wallet"&&<div style={{padding:"15px"}}><h2>1 Wallet Central</h2><div style={{background:"#0B3D2E",color:"#fff",padding:"20px",borderRadius:"12px"}}>Balance<br/><b style={{fontSize:"28px",color:"#C9A24B"}}>{cur} 0</b><br/>TZ: TSH Always<br/>Escrow Held: {cur} 0</div><p>No transactions yet.</p></div>}
{view==="import"&&<div style={{padding:"15px"}}><h2>Import & Export</h2>
<select value={country} onChange={e=>setCountry(e.target.value)} style={inp}>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select>
<div style={{background:"#fff",padding:"15px",borderRadius:"10px",marginTop:"12px"}}><b>Upload License - Govt Approval</b><input value={license} onChange={e=>setLicense(e.target.value)} placeholder="License No" style={{...inp,marginTop:"8px"}}/><div>Status: {license?"Pending Govt Approval":"Not Submitted"}</div></div>
<p>No export orders yet. TZ seller receives TSH always.</p></div>}
{view==="rfqs"&&<div style={{padding:"15px"}}><h2>RFQs ({rfqs.length})</h2>{rfqs.length===0?<p>No RFQs yet.</p>:rfqs.map((p,i)=><div key={i} style={card}><b>{p.name}</b> - Pending - Escrow Protected</div>)}</div>}
{view==="escrow"&&<div style={{padding:"15px"}}><h2>Escrow</h2><p>Pay - Hold - Deliver - Release</p><p>Escrow Held: {cur} 0</p></div>}
</div>
);
}
