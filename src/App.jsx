import React, { useState } from 'react';
export default function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState('home');
  const products = [
    { id: 1, name: 'Fresh Tomatoes (1kg)', price: 3000, seller: 'Mama Ntilie - Morogoro', img: '🍅' },
    { id: 2, name: 'Rice - Mbeya (5kg)', price: 18000, seller: 'Shamba Fresh - Mbeya', img: '🍚' },
    { id: 3, name: 'Avocado (1kg)', price: 5000, seller: 'Kilimo Bora - Arusha', img: '🥑' },
    { id: 4, name: 'Chicken - Kienyeji (1)', price: 15000, seller: 'Kuku Bora - Pwani', img: '🍗' },
    { id: 5, name: 'Bananas - Ndizi (1 bunch)', price: 8000, seller: 'Mama Ntilie - Morogoro', img: '🍌' },
    { id: 6, name: 'Fresh Fish - Samaki (1kg)', price: 12000, seller: 'Samaki Fresh - Mwanza', img: '🐟' },
  ];
  const addToCart = (p) => setCart([...cart, p]);
  const total = cart.reduce((s, i) => s + i.price, 0);
  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 480, margin: '0 auto', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ background: '#16a34a', color: 'white', padding: 16, position: 'sticky', top: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 22 }}>🛒 SokoChain</h1>
          <button onClick={() => setPage('cart')} style={{ background: 'white', border: 'none', padding: '8px 14px', borderRadius: 20, fontWeight: 'bold' }}>🛒 Cart ({cart.length})</button>
        </div>
        <p style={{ margin: '4px 0 0', fontSize: 13 }}>From Shamba to Your Door - Dar es Salaam</p>
      </div>
      {page === 'home' ? (
        <div style={{ padding: 14 }}>
          <div style={{ background: 'white', padding: 16, borderRadius: 12, marginBottom: 14 }}>
            <h2 style={{ margin: '0 0 6px' }}>Karibu SokoChain! 👋</h2>
            <p style={{ margin: 0, color: '#475569', fontSize: 14 }}>Fresh food direct from Tanzanian farmers. No middlemen. Fair prices.</p>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {products.map(p => (
              <div key={p.id} style={{ background: 'white', padding: 14, borderRadius: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ fontSize: 42 }}>{p.img}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{p.seller}</div>
                  <div style={{ color: '#16a34a', fontWeight: 'bold', marginTop: 4 }}>TZS {p.price.toLocaleString()}</div>
                </div>
                <button onClick={() => addToCart(p)} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '10px 14px', borderRadius: 8, fontWeight: 'bold' }}>+ Add</button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ padding: 14 }}>
          <button onClick={() => setPage('home')} style={{ border: 'none', background: 'none', fontWeight: 'bold' }}>← Back to Shop</button>
          <h2>Your Cart</h2>
          {cart.length === 0 ? <p>Cart is empty. Add some fresh food!</p> : (
            <>
              {cart.map((c, i) => <div key={i} style={{ background: 'white', padding: 12, borderRadius: 10, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}><span>{c.img} {c.name}</span><b>TZS {c.price.toLocaleString()}</b></div>)}
              <div style={{ background: 'white', padding: 14, borderRadius: 12, marginTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: 18 }}><span>Total:</span><span>TZS {total.toLocaleString()}</span></div>
                <button onClick={() => alert('Order placed! We will call you. Asante!')} style={{ width: '100%', background: '#16a34a', color: 'white', border: 'none', padding: 14, borderRadius: 10, fontWeight: 'bold', marginTop: 12, fontSize: 16 }}>Checkout - Pay on Delivery</button>
                <button onClick={() => setCart([])} style={{ width: '100%', background: 'none', border: 'none', color: '#dc2626', padding: 10, marginTop: 6 }}>Clear Cart</button>
              </div>
            </>
          )}
        </div>
      )}
      <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 12, padding: 16 }}>SokoChain © 2026 - Made in Tanzania 🇹🇿</p>
    </div>
  );
}
