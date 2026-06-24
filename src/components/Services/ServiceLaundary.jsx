import React from 'react';

const services = [
  {
const fallbackServices = [
  {
    title: 'Premium Dry Cleaning',
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹99',
    desc: 'Expert care for your delicate fabrics, suits, and ethnic wear. We use eco-friendly solvents that remove tough stains without damaging threads.',
    features: ['Stain Removal', 'Color Preservation', 'Hand Pressed', 'Eco-Friendly']
  },
  {
    title: 'Wash & Fold / Iron',
    badge: 'Daily Needs',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80',
    price: '₹49/kg',
    desc: 'Perfect for your daily wear. Hygienic machine washing, precise tumble drying, and crisp steam ironing delivered right to your doorstep.',
    features: ['Antiseptic Wash', 'Crisp Steam Iron', 'Neat Folding', 'Fragrant Finish']
  },
  {
    title: 'Shoe & Bag Spa',
    badge: 'Specialized',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹299',
    desc: 'Revitalize your favorite sneakers, leather shoes, and luxury handbags. Deep cleaning, conditioning, and color restoration services.',
    features: ['Leather Care', 'Deep Scrubbing', 'Deodorizing', 'Shine Restoration']
  },
  {
    title: 'Carpet & Upholstery',
    badge: 'Home Care',
    image: 'https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹499',
    desc: 'Professional deep extraction cleaning for carpets, sofas, and curtains. We eliminate dust mites, allergens, and stubborn pet stains.',
    features: ['Deep Extraction', 'Allergen Removal', 'Pet Stain Experts', 'On-Site Service']
  },
  {
    title: 'Express 24Hr Delivery',
    badge: 'Fast Track',
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80',
    price: '+₹150',
    desc: 'In a rush? Opt for our express service and get your washed, ironed, or dry-cleaned clothes delivered back within 24 hours.',
    features: ['Priority Processing', 'Dedicated Staff', 'Same Quality', 'Instant Updates']
  },
  {
    title: 'Commercial Laundry',
    badge: 'B2B',
    image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80',
    price: 'Custom Bulk',
    desc: 'Reliable bulk laundry solutions for hotels, hospitals, salons, and hostels. Strict hygiene protocols and daily pickup/drop schedules.',
    features: ['Bulk Discounts', 'Hospital Grade', 'Inventory Tracking', 'Daily Pickups']
  }
];

export default function ServiceLaundary() {
  const [services, setServices] = React.useState(fallbackServices);
  const [headerData, setHeaderData] = React.useState({
    title: 'Professional Care for Your Wardrobe',
    subtitle: 'Laundry India',
    desc: 'Hygienic, eco-friendly, and ultra-convenient laundry and dry-cleaning services. Schedule a pickup, and leave the stains to us.'
  });

  React.useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.sectionId === 'service-laundary');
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
        .svc-hero-subt { font-size: 14px; font-weight: 700; color: #F59E0B; text-transform: uppercase; letter-spacing: 1.5px; display: block; margin-bottom: 14px; }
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
          border-color: rgba(139, 92, 246, 0.5); 
          transform: translateY(-8px); 
          box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(139, 92, 246, 0.15);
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
          color: #F59E0B; 
          padding: 6px 14px; 
          border-radius: 6px; 
          text-transform: uppercase;
          border: 1px solid rgba(139, 92, 246, 0.3);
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
        .svc-feature-tag { font-size: 12px; font-weight: 600; background: rgba(139, 92, 246, 0.1); color: #f97316; padding: 6px 12px; border-radius: 20px; border: 1px solid rgba(139, 92, 246, 0.15); }
        
        .svc-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 20px;
          margin-top: auto;
        }
        .svc-card-price { font-size: 24px; font-weight: 800; color: #F59E0B; }
        .svc-card-btn { 
          background: rgba(139, 92, 246, 0.1); 
          color: #F59E0B; 
          font-size: 14px; 
          font-weight: 700; 
          padding: 10px 18px; 
          border-radius: 8px; 
          text-decoration: none; 
          transition: all 0.3s ease; 
          border: 1px solid rgba(139, 92, 246, 0.2);
        }
        .svc-card-btn:hover { background: #F59E0B; color: #ffffff; }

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
                  <a href="#contact" className="svc-card-btn">Schedule Pickup</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
