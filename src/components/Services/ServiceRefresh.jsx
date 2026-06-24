import React from 'react';

const fallbackServices = [
  {
    title: 'Farm Fresh Vegetables',
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=800&q=80',
    price: 'Market Rates',
    desc: 'Daily harvested, pesticide-free vegetables delivered straight from local farms to your kitchen. Retaining maximum nutrition and crunch.',
    features: ['Sourced Daily', 'Zero Pesticides', 'Hand Picked', 'Eco Packaging']
  },
  {
    title: 'Exotic Mushrooms',
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1606859345261-26780c10cc59?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹150/box',
    desc: 'Our specialty! Freshly cultivated oyster, button, and shiitake mushrooms. Rich in protein, organically grown in controlled environments.',
    features: ['Protein Rich', 'Organically Grown', 'Specialty Packs', 'Recipe Guide Included']
  },
  {
    title: 'Seasonal Fruits',
    badge: 'Fresh Picks',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
    price: 'Varies',
    desc: 'Sweet, juicy, and naturally ripened seasonal fruits. From daily apples and bananas to exotic berries and avocados.',
    features: ['Naturally Ripened', 'No Carbide', 'Sweetness Guaranteed', 'Fruit Baskets']
  },
  {
    title: 'Organic Groceries',
    badge: 'Pantry Staples',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    price: 'Competitive',
    desc: 'Complete your pantry with our range of unpolished dals, cold-pressed oils, and organic spices sourced directly from mills.',
    features: ['Unpolished Pulses', 'Cold-Pressed Oils', 'Pure Spices', 'Bulk Orders']
  },
  {
    title: 'Daily Dairy & Eggs',
    badge: 'Essentials',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
    price: 'Daily Subscription',
    desc: 'Start your morning right with farm-fresh A2 milk, artisan paneer, and free-range organic eggs delivered before 7 AM.',
    features: ['A2 Milk', 'Free-Range Eggs', 'Morning Delivery', 'Subscription Model']
  },
  {
    title: 'Healthy Snack Boxes',
    badge: 'Corporate',
    image: 'https://images.unsplash.com/photo-1596450514735-111a2fe02935?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹499/week',
    desc: 'Curated boxes of fresh cut fruits, dry fruits, and roasted seeds. Perfect for office snacking or healthy diet plans.',
    features: ['Cut Fruits', 'Dietician Approved', 'Weekly Subs', 'Zero Preservatives']
  }
];

export default function ServiceRefresh() {
  const [services, setServices] = React.useState(fallbackServices);
  const [headerData, setHeaderData] = React.useState({
    title: 'Fresh Organic Produce Delivered',
    subtitle: 'RiDeal Refresh',
    desc: 'From farm-fresh vegetables and exotic mushrooms to daily dairy essentials, get nature’s best delivered safely to your doorstep.'
  });

  React.useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.sectionId === 'service-refresh');
        if (block && block.data) {
          if (block.data.items) setServices(block.data.items);
          if (block.data.header) setHeaderData(block.data.header);
        }
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <style>{`
        /* Hero */
        .svc-hero-section { background-color: #050505; padding: 120px 40px 70px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1); font-family: 'Outfit', sans-serif; }
        .svc-hero-inner { max-width: 1300px; margin: 0 auto; position: relative; z-index: 2; }
        .svc-hero-subt { font-size: 14px; font-weight: 700; color: #16a34a; text-transform: uppercase; letter-spacing: 1.5px; display: block; margin-bottom: 14px; }
        .svc-hero-h1 { font-size: clamp(34px, 5vw, 54px); font-weight: 800; color: #ffffff; letter-spacing: -1.5px; line-height: 1.1; margin: 0 0 20px; }
        .svc-hero-desc { color: #94a3b8; max-width: 600px; margin: 0 auto 30px; font-size: 16px; line-height: 1.6; }
        
        /* Cards */
        .svc-page { font-family: 'Outfit', sans-serif; padding: 80px 40px; background-color: #0A0F1C; }
        .svc-grid { max-width: 1300px; margin: 0 auto; display: grid; grid-template-columns: repeat(3,1fr); gap: 32px; }
        .svc-card { 
          background: rgba(15,23,42,0.6); 
          border: 1px solid rgba(255,255,255,0.08); 
          border-radius: 16px; 
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
          display: flex;
          flex-direction: column;
        }
        .svc-card:hover { 
          border-color: rgba(16, 185, 129, 0.5); 
          transform: translateY(-8px); 
          box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(16, 185, 129, 0.15);
        }
        
        /* Image Thumbnail */
        .svc-card-image-wrap {
          width: 100%;
          height: 200px;
          overflow: hidden;
          position: relative;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .svc-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .svc-card:hover .svc-card-img {
          transform: scale(1.08);
        }
        .svc-card-badge-overlay {
          position: absolute;
          top: 16px;
          right: 16px;
          font-size: 11px; 
          font-weight: 700; 
          background: rgba(15,23,42,0.85); 
          backdrop-filter: blur(8px);
          color: #16a34a; 
          padding: 6px 14px; 
          border-radius: 6px; 
          text-transform: uppercase;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .svc-card-content {
          padding: 30px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .svc-card-title { font-size: 22px; font-weight: 800; color: #ffffff; margin: 0 0 14px; letter-spacing: -0.5px; }
        .svc-card-desc { font-size: 14px; color: #94a3b8; line-height: 1.6; margin-bottom: 24px; flex: 1; }
        
        .svc-card-features { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
        .svc-feature-tag { font-size: 12px; font-weight: 600; background: rgba(16, 185, 129, 0.1); color: #34d399; padding: 6px 12px; border-radius: 20px; border: 1px solid rgba(16, 185, 129, 0.15); }
        
        .svc-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 20px;
          margin-top: auto;
        }
        .svc-card-price { font-size: 24px; font-weight: 800; color: #16a34a; }
        .svc-card-btn { 
          background: rgba(16, 185, 129, 0.1); 
          color: #16a34a; 
          font-size: 14px; 
          font-weight: 700; 
          padding: 10px 18px; 
          border-radius: 8px; 
          text-decoration: none; 
          transition: all 0.3s ease; 
          border: 1px solid rgba(16, 185, 129, 0.2);
        }
        .svc-card-btn:hover { background: #16a34a; color: #ffffff; }

        @media(max-width:1024px){ .svc-grid{ grid-template-columns: repeat(2,1fr); } }
        @media(max-width:768px){ 
          .svc-grid{ grid-template-columns: 1fr; } 
          .svc-page{ padding: 60px 20px; } 
          .svc-hero-section{ padding: 100px 20px 50px; } 
        }
      `}</style>

      {/* Hero */}
      <section className="svc-hero-section">
        <div className="svc-hero-inner">
          <span className="svc-hero-subt">{headerData.subtitle}</span>
          <h1 className="svc-hero-h1">{headerData.title}</h1>
          <p className="svc-hero-desc">{headerData.desc}</p>
        </div>
      </section>

      {/* Cards */}
      <div className="svc-page">
        <div className="svc-grid">
          {services.map((s, i) => (
            <div key={i} className="svc-card">
              <div className="svc-card-image-wrap">
                <img src={s.image} alt={s.title} className="svc-card-img" />
                <span className="svc-card-badge-overlay">{s.badge}</span>
              </div>
              <div className="svc-card-content">
                <h3 className="svc-card-title">{s.title}</h3>
                <p className="svc-card-desc">{s.desc}</p>
                <div className="svc-card-features">
                  {s.features.map((f, fi) => <span key={fi} className="svc-feature-tag">{f}</span>)}
                </div>
                <div className="svc-card-footer">
                  <div className="svc-card-price">{s.price}</div>
                  <a href="#contact" className="svc-card-btn">Order Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
