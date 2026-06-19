import React from 'react';

const services = [
  {
    title: 'Daily City Rides',
    badge: 'City Cab',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    price: '₹12/km',
    desc: 'Quick and reliable cab bookings for your everyday city travel. Professional drivers and well-maintained cars ensure a safe commute.',
    features: ['Instant Booking', 'Verified Drivers', 'Sanitized Cabs', 'GPS Tracking']
  },
  {
    title: 'Outstation Rentals',
    badge: 'Travel',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
    price: '₹10/km',
    desc: 'Comfortable intercity travel packages for vacations and out-of-town business trips. Choose from sedans, SUVs, and luxury coaches.',
    features: ['Flexible Packages', 'Toll Included', '24/7 Support', 'Spacious SUVs']
  },
  {
    title: 'Corporate Fleet',
    badge: 'Business',
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80',
    price: 'Custom',
    desc: 'End-to-end employee transportation solutions for businesses. We provide dedicated fleets with monthly billing and route optimization.',
    features: ['Monthly Billing', 'Dedicated Fleet', 'Route Optimization', 'Employee App']
  },
  {
    title: 'EV Rentals',
    badge: 'Eco-Friendly',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80',
    price: '₹8/km',
    desc: 'Rent eco-friendly electric bikes and cars. Save the environment while enjoying silent, smooth rides with zero emissions.',
    features: ['Zero Emissions', 'Silent Rides', 'Low Cost', 'App Unlock']
  },
  {
    title: 'Airport Transfers',
    badge: 'Airport',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    price: '₹599 flat',
    desc: 'Reliable and punctual airport pickup and drop-off services. We track your flight to ensure your cab is ready when you land.',
    features: ['Flight Tracking', 'No Delay Fees', 'Premium Cars', 'Meet & Greet']
  },
  {
    title: 'Luxury Chauffeur',
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    price: '₹2499/day',
    desc: 'Hire luxury sedans with professional uniformed chauffeurs for VIP transport, weddings, and special events.',
    features: ['Luxury Fleet', 'Uniformed Chauffeur', 'VIP Service', 'Hourly Rates']
  }
];

export default function ServiceMobility() {
  return (
    <>
      <style>{`
        /* Hero */
        .svc-hero-section { background-color: #050505; padding: 120px 40px 70px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1); font-family: 'Outfit', sans-serif; }
        .svc-hero-inner { max-width: 1300px; margin: 0 auto; position: relative; z-index: 2; }
        .svc-hero-subt { font-size: 14px; font-weight: 700; color: #06B6D4; text-transform: uppercase; letter-spacing: 1.5px; display: block; margin-bottom: 14px; }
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
          color: #06B6D4; 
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
        .svc-feature-tag { font-size: 12px; font-weight: 600; background: rgba(6, 182, 212, 0.1); color: #67e8f9; padding: 6px 12px; border-radius: 20px; border: 1px solid rgba(6, 182, 212, 0.15); }
        
        .svc-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 20px;
          margin-top: auto;
        }
        .svc-card-price { font-size: 24px; font-weight: 800; color: #06B6D4; }
        .svc-card-btn { 
          background: rgba(6, 182, 212, 0.1); 
          color: #06B6D4; 
          font-size: 14px; 
          font-weight: 700; 
          padding: 10px 18px; 
          border-radius: 8px; 
          text-decoration: none; 
          transition: all 0.3s ease; 
          border: 1px solid rgba(6, 182, 212, 0.2);
        }
        .svc-card-btn:hover { background: #06B6D4; color: #ffffff; }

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
          <span className="svc-hero-subt">RiDeal Mobility</span>
          <h1 className="svc-hero-h1">Smart Ride & Fleet Solutions</h1>
          <p className="svc-hero-desc">Experience seamless travel with our on-demand city cabs, corporate fleet services, and eco-friendly EV rentals.</p>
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
