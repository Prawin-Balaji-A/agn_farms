import React from 'react';
import { ShoppingCart } from 'lucide-react';

const PromoBanner = () => {
  const products = [
    {
      title: "குட்டை தென்னைகள் (Coconut Saplings)",
      subtitle: "2.5 வருடத்தில் காய்க்கும்",
      price: "₹180",
      details: "குறைந்தபட்சம் 5 கன்றுகள்",
      image: "🥥",
      color: "#f59e0b"
    },
    {
      title: "மீன் அமிலம் (Fish Amino Acid)",
      subtitle: "5 லிட்டர்",
      price: "₹1000",
      details: "குறைந்தபட்சம் 5 லிட்டர்",
      image: "🐟",
      color: "#3b82f6"
    },
    {
      title: "பஞ்சகவ்யா (Panchakavya)",
      subtitle: "5 லிட்டர்",
      price: "₹1000",
      details: "குறைந்தபட்சம் 5 லிட்டர்",
      image: "🌿",
      color: "#22c55e"
    },
    {
      title: "செறிவூட்டப்பட்ட இயற்கை உரம் (Enriched Compost)",
      subtitle: "மண்புழு உரம், மாட்டு சாணம், வேப்பம் புண்ணாக்கு",
      price: "₹900",
      details: "50 கிலோ மூட்டை",
      image: "🌱",
      color: "#8b5cf6"
    }
  ];

  return (
    <section className="section" style={{ background: 'var(--bg-dark)' }}>
      <div className="container">
        <h2 className="section-title">Special Offers & Products</h2>
        <p className="section-subtitle">நம்மிடம் கிடைக்கும் அருமையான பொருட்கள்! (Courier available)</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {products.map((p, idx) => (
            <div key={idx} className="glass-card" style={{ borderTop: `4px solid ${p.color}`, textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{p.image}</div>
              <h3 style={{ color: 'var(--text-light)', marginBottom: '0.5rem', minHeight: '3.5rem' }}>{p.title}</h3>
              <p style={{ color: '#00ff66', fontWeight: 'bold', marginBottom: '1rem' }}>{p.subtitle}</p>
              
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                <h2 style={{ color: p.color, fontSize: '2.5rem', margin: 0 }}>{p.price}</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>{p.details}</p>
              </div>
              
              <a href="tel:+919443473789" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <ShoppingCart size={20} /> Order Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
