import React from 'react';

const fallbackServices = [
  {
    title: 'City Rides (Cab/Auto)',
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹50',
    desc: 'Quick, safe, and affordable point-to-point city rides. Choose from economical hatchbacks, premium sedans, or quick auto-rickshaws for daily commutes.',
    features: ['Verified Drivers', 'Live GPS Tracking', 'SOS Button', 'Cashless Payments']
  },
  {
    title: 'Outstation Travel',
    badge: 'Long Distance',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹10/km',
    desc: 'Comfortable outstation cabs for weekend getaways and intercity travel. Choose one-way drops or round trips with expert highway drivers.',
    features: ['Flexible Stops', 'Toll Integrated', 'Spacious SUVs', '24/7 Road Support']
  },
  {
    title: 'Bike Taxis',
    badge: 'Fastest',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹20',
    desc: 'Beat the city traffic with our swift and economical bike taxis. Perfect for solo travelers needing to reach destinations quickly.',
    features: ['Helmets Provided', 'Traffic Beater', 'Eco-friendly Options', 'Lowest Fares']
  },
  {
    title: 'Corporate Fleet Rentals',
    badge: 'B2B',
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=800&q=80',
    price: 'Custom',
    desc: 'Dedicated fleet solutions for corporate employee transportation. Reliable daily pickups, drops, and bulk event transportation.',
    features: ['Monthly Billing', 'Dedicated Account Mgr', 'Compliance Assured', 'Employee Dashboard']
  },
  {
    title: 'Luxury Rentals',
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹1999',
    desc: 'Arrive in style for special occasions, weddings, or VIP client pickups. Choose from our fleet of luxury sedans and premium vehicles.',
    features: ['Chauffeur Driven', 'Pristine Interiors', 'Refreshments', 'Red Carpet Service']
  },
  {
    title: 'Logistics & Deliveries',
    badge: 'B2B/B2C',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    price: 'From ₹100',
    desc: 'Same-day parcel deliveries and light-commercial vehicles (LCV) for shifting goods securely across the city.',
    features: ['Live Parcel Tracking', 'Secure Handling', 'Instant Quotes', 'Proof of Delivery']
  }
];

export default function ServiceMobility() {
  const [services, setServices] = React.useState(fallbackServices);
  const [headerData, setHeaderData] = React.useState({
    title: 'Smart City Rides & Logistics',
    subtitle: 'RiDeal Mobility',
    desc: 'Safe, reliable, and affordable transportation. Whether it is a quick bike ride across town or a luxury outstation trip, we move you better.'
  });

  React.useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.sectionId === 'service-mobility');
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
        .svc-hero-subt { font-size: 14px; font-weight: 700; color: #D97706; text-transform: uppercase; letter-spacing: 1.5px; display: block; margin-bottom: 14px; }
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
          border-color: rgba(6, 182, 212, 0.5); 
          transform: translateY(-8px); 
          box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(6, 182, 212, 0.15);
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
          color: #D97706; 
          padding: 6px 14px; 
          border-radius: 6px; 
          text-transform: uppercase;
          border: 1px solid rgba(6, 182, 212, 0.3);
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
        .svc-feature-tag { font-size: 12px; font-weight: 600; background: rgba(6, 182, 212, 0.1); color: #fbbf24; padding: 6px 12px; border-radius: 20px; border: 1px solid rgba(6, 182, 212, 0.15); }
        
        .svc-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 20px;
          margin-top: auto;
        }
        .svc-card-price { font-size: 24px; font-weight: 800; color: #D97706; }
        .svc-card-btn { 
          background: rgba(6, 182, 212, 0.1); 
          color: #D97706; 
          font-size: 14px; 
          font-weight: 700; 
          padding: 10px 18px; 
          border-radius: 8px; 
          text-decoration: none; 
          transition: all 0.3s ease; 
          border: 1px solid rgba(6, 182, 212, 0.2);
        }
        .svc-card-btn:hover { background: #D97706; color: #ffffff; }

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
                  <a href="#contact" className="svc-card-btn">Book Ride</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
