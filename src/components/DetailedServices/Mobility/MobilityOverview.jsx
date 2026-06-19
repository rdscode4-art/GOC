import React, { useState, useEffect } from 'react';
import serviceImg from '../../../assets/mobility_cabs_bikes.png';

export default function MobilityOverview() {
  const [email, setEmail] = useState('');
  const [overviewData, setOverviewData] = useState({
    title: 'RiDeal Mobility',
    desc1: 'RiDeal Mobility offers safe, reliable, and affordable transportation solutions across India. Whether you need a daily city commute, airport transfer, or corporate fleet leasing, we\'ve got you covered with professional drivers and modern vehicles.',
    desc2: 'We understand that each journey matters. Our fleet of well-maintained vehicles, trained drivers, and 24/7 support ensures a seamless travel experience every time you ride with us.',
    featuresTitle: 'Key Features:',
    featuresDesc: 'Our mobility specialists are available round the clock to assist you with bookings, route planning, and real-time tracking — ensuring you reach your destination safely and on time.',
    keyFeatures: [
      'AC Cab Rides Across City & Outstation',
      'On-Time Airport Pick-Up & Drop-Off',
      'Corporate Fleet with Dedicated Drivers',
      'Zero-Emission EV Rides',
      'Tempo Traveller for Group Tours',
      '24/7 Customer Support & GPS Tracking'
    ],
    serviceLinks: [
      { label: 'City & Outstation Rides', href: '#contact' },
      { label: 'Airport Transfers', href: '#contact' },
      { label: 'Corporate Fleet Leasing', href: '#contact' },
      { label: 'EV Green Rides', href: '#contact' },
      { label: 'Tempo Traveller Booking', href: '#contact' },
      { label: 'Package Tours', href: '#contact' }
    ],
    updatesTitle: 'Get Updates',
    updatesDesc: 'Subscribe email and get recent news and updates or offers.'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-mobility' && c.section === 'overview');
        if (block && block.data) {
          setOverviewData({
            title: block.data.title || 'RiDeal Mobility',
            desc1: block.data.desc1 || '',
            desc2: block.data.desc2 || '',
            featuresTitle: block.data.featuresTitle || 'Key Features:',
            featuresDesc: block.data.featuresDesc || '',
            keyFeatures: block.data.keyFeatures ? JSON.parse(block.data.keyFeatures) : [],
            serviceLinks: block.data.serviceLinks ? JSON.parse(block.data.serviceLinks) : [],
            updatesTitle: block.data.updatesTitle || 'Get Updates',
            updatesDesc: block.data.updatesDesc || ''
          });
        }
      })
      .catch(err => console.error("Error fetching mobility overview", err));
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return alert('Please enter your email');
    try {
      const res = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter', email })
      });
      if (res.ok) {
        alert('Subscribed successfully!');
        setEmail('');
      } else {
        alert('Subscription failed');
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <>
      <style>{`
        .rmo-section {
          font-family: 'Outfit', sans-serif;
          padding: 80px 40px;
          background: #ffffff;
        }
        .rmo-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 40px;
          align-items: start;
        }
        .rmo-left { display: flex; flex-direction: column; }
        .rmo-img-wrap {
          width: 100%; border-radius: 12px; overflow: hidden;
          margin-bottom: 32px; aspect-ratio: 16/9;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .rmo-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.5s ease;
        }
        .rmo-img-wrap:hover .rmo-img { transform: scale(1.04); }
        .rmo-title {
          font-size: clamp(24px, 3vw, 36px); font-weight: 800;
          color: #0f172a; margin: 0 0 10px; line-height: 1.2;
        }
        .rmo-bar { display: flex; gap: 5px; margin-bottom: 20px; }
        .rmo-bar span {
          display: block; height: 4px; border-radius: 2px;
          background: #178547;
        }
        .rmo-bar span:nth-child(1) { width: 40px; }
        .rmo-bar span:nth-child(2) { width: 20px; opacity: 0.5; }
        .rmo-bar span:nth-child(3) { width: 12px; opacity: 0.25; }
        .rmo-desc {
          font-size: 15px; color: #475569; line-height: 1.8;
          margin-bottom: 16px; font-weight: 500;
        }
        .rmo-features-title {
          font-size: 20px; font-weight: 800; color: #0f172a; margin: 24px 0 16px;
        }
        .rmo-features-desc {
          font-size: 15px; color: #475569; line-height: 1.7;
          margin-bottom: 20px; font-weight: 500;
        }
        .rmo-features-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 12px 24px; list-style: none; padding: 0; margin: 0;
        }
        .rmo-feature-item {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px; font-weight: 700; color: #334155;
        }
        .rmo-feature-icon {
          width: 22px; height: 22px; background: #178547;
          border-radius: 50%; display: flex; align-items: center;
          justify-content: center; flex-shrink: 0;
        }
        .rmo-feature-icon svg {
          width: 12px; height: 12px; fill: none; stroke: #fff;
          stroke-width: 3; stroke-linecap: round; stroke-linejoin: round;
        }
        .rmo-right {
          display: flex; flex-direction: column; gap: 24px;
          position: sticky; top: 100px;
        }
        .rmo-services-card {
          background: #f8fafc; border: 1px solid #e2e8f0;
          border-radius: 14px; padding: 28px 24px;
        }
        .rmo-services-title {
          font-size: 20px; font-weight: 800; color: #0f172a; margin: 0 0 8px;
        }
        .rmo-services-bar {
          width: 40px; height: 3px; background: #178547;
          border-radius: 2px; margin-bottom: 20px;
        }
        .rmo-links {
          display: flex; flex-direction: column; gap: 10px;
          list-style: none; padding: 0; margin: 0;
        }
        .rmo-link {
          display: flex; align-items: center; justify-content: space-between;
          padding: 13px 16px; background: #ffffff; border: 1px solid #e2e8f0;
          border-radius: 8px; text-decoration: none; transition: all 0.3s ease; gap: 10px;
        }
        .rmo-link:hover { background: #178547; border-color: #178547; transform: translateX(4px); }
        .rmo-link-label {
          font-size: 14px; font-weight: 700; color: #334155; transition: color 0.3s;
        }
        .rmo-link:hover .rmo-link-label { color: #ffffff; }
        .rmo-link-arrow {
          width: 32px; height: 32px; background: #178547;
          border-radius: 6px; display: flex; align-items: center;
          justify-content: center; flex-shrink: 0; transition: background 0.3s;
        }
        .rmo-link:hover .rmo-link-arrow { background: rgba(255,255,255,0.25); }
        .rmo-link-arrow svg {
          width: 14px; height: 14px; fill: none; stroke: #fff;
          stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
        }
        .rmo-updates-card {
          background: linear-gradient(135deg, #0a4223 0%, #178547 100%);
          border-radius: 14px; padding: 28px 24px;
        }
        .rmo-updates-title {
          font-size: 22px; font-weight: 800; color: #ffffff; margin: 0 0 6px;
        }
        .rmo-updates-bar {
          width: 36px; height: 3px; background: #178547;
          border-radius: 2px; margin-bottom: 14px;
        }
        .rmo-updates-desc {
          font-size: 14px; color: rgba(255,255,255,0.8);
          line-height: 1.6; margin-bottom: 18px; font-weight: 500;
        }
        .rmo-updates-form {
          display: flex; border-radius: 8px; overflow: hidden;
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        }
        .rmo-updates-input {
          flex: 1; padding: 13px 16px; border: none;
          font-family: 'Outfit', sans-serif; font-size: 14px;
          font-weight: 500; color: #0f172a; background: #ffffff; outline: none;
        }
        .rmo-updates-input::placeholder { color: #94a3b8; }
        .rmo-updates-btn {
          padding: 13px 20px; background: #0f172a; color: #ffffff;
          font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 700;
          border: none; cursor: pointer; transition: background 0.3s ease; white-space: nowrap;
        }
        .rmo-updates-btn:hover { background: #178547; }
        @media(max-width: 1024px) {
          .rmo-container { grid-template-columns: 1fr; }
          .rmo-right { position: static; }
        }
        @media(max-width: 820px) {
          .rmo-section { padding: 60px 20px; }
        }
        @media(max-width: 600px) {
          .rmo-features-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="rmo-section">
        <div className="rmo-container">
          <div className="rmo-left">
            <div className="rmo-img-wrap">
              <img src={serviceImg} alt={overviewData.title} className="rmo-img" />
            </div>
            <h2 className="rmo-title">{overviewData.title}</h2>
            <div className="rmo-bar"><span></span><span></span><span></span></div>
            <p className="rmo-desc">{overviewData.desc1}</p>
            <p className="rmo-desc">{overviewData.desc2}</p>
            <h3 className="rmo-features-title">{overviewData.featuresTitle}</h3>
            <p className="rmo-features-desc">{overviewData.featuresDesc}</p>
            <ul className="rmo-features-grid">
              {overviewData.keyFeatures.map((f, i) => (
                <li key={i} className="rmo-feature-item">
                  <span className="rmo-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="rmo-right">
            <div className="rmo-services-card">
              <h3 className="rmo-services-title">Our Services</h3>
              <div className="rmo-services-bar"></div>
              <ul className="rmo-links">
                {overviewData.serviceLinks.map((s, i) => (
                  <li key={i}>
                    <a href={s.href} className="rmo-link">
                      <span className="rmo-link-label">{s.label}</span>
                      <span className="rmo-link-arrow">
                        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rmo-updates-card">
              <h3 className="rmo-updates-title">{overviewData.updatesTitle}</h3>
              <div className="rmo-updates-bar"></div>
              <p className="rmo-updates-desc">{overviewData.updatesDesc}</p>
              <form onSubmit={handleSubscribe} className="rmo-updates-form">
                <input
                  type="email"
                  placeholder="Email address..."
                  className="rmo-updates-input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="rmo-updates-btn">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
