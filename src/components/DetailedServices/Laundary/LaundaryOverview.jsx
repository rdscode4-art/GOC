import React, { useState, useEffect } from 'react';
import serviceImg from '../../../assets/laundry_machine_iron.png';

export default function LaundaryOverview() {
  const [email, setEmail] = useState('');
  const [overviewData, setOverviewData] = useState({
    title: 'RiDeal Laundry India',
    desc1: 'RiDeal Laundry India brings professional laundry and dry cleaning services right to your doorstep. We use eco-friendly detergents, advanced fabric care techniques, and offer same-day delivery to keep your clothes fresh and clean.',
    desc2: 'We understand that each fabric needs special care. Our trained laundry professionals handle everything from delicate sarees to corporate uniforms with precision and hygiene.',
    featuresTitle: 'Key Features:',
    featuresDesc: 'Our laundry specialists are available round the clock for pickups, with real-time order tracking and guaranteed next-day delivery on all standard orders.',
    keyFeatures: [
      'Eco-Friendly Wash & Fold',
      'Dry Cleaning for Delicates',
      'Professional Steam Iron & Press',
      'Shoe & Bag Deep Cleaning',
      'Curtain & Carpet Wash',
      'Corporate Bulk Laundry'
    ],
    serviceLinks: [
      { label: 'Wash & Fold', href: '#contact' },
      { label: 'Dry Cleaning Express', href: '#contact' },
      { label: 'Steam Iron & Press', href: '#contact' },
      { label: 'Shoe & Bag Cleaning', href: '#contact' },
      { label: 'Curtain & Carpet Wash', href: '#contact' },
      { label: 'Corporate Bulk Laundry', href: '#contact' }
    ],
    updatesTitle: 'Get Updates',
    updatesDesc: 'Subscribe and get latest news, offers and laundry updates.'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-laundary' && c.section === 'overview');
        if (block && block.data) {
          setOverviewData({
            title: block.data.title || 'RiDeal Laundry India',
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
      .catch(err => console.error("Error fetching laundry overview", err));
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

  const accent = '#0F172B';

  return (
    <>
      <style>{`
        .rlo-section {
          font-family: 'Outfit', sans-serif;
          padding: 80px 40px;
          background: #ffffff;
        }
        .rlo-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 40px;
          align-items: start;
        }
        .rlo-left { display: flex; flex-direction: column; }
        .rlo-img-wrap {
          width: 100%; border-radius: 12px; overflow: hidden;
          margin-bottom: 32px; aspect-ratio: 16/9;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .rlo-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.5s ease;
        }
        .rlo-img-wrap:hover .rlo-img { transform: scale(1.04); }
        .rlo-title {
          font-size: clamp(24px, 3vw, 36px); font-weight: 800;
          color: #0f172a; margin: 0 0 10px; line-height: 1.2;
        }
        .rlo-bar { display: flex; gap: 5px; margin-bottom: 20px; }
        .rlo-bar span {
          display: block; height: 4px; border-radius: 2px;
          background: ${accent};
        }
        .rlo-bar span:nth-child(1) { width: 40px; }
        .rlo-bar span:nth-child(2) { width: 20px; opacity: 0.5; }
        .rlo-bar span:nth-child(3) { width: 12px; opacity: 0.25; }
        .rlo-desc {
          font-size: 15px; color: #475569; line-height: 1.8;
          margin-bottom: 16px; font-weight: 500;
        }
        .rlo-features-title {
          font-size: 20px; font-weight: 800; color: #0f172a; margin: 24px 0 16px;
        }
        .rlo-features-desc {
          font-size: 15px; color: #475569; line-height: 1.7;
          margin-bottom: 20px; font-weight: 500;
        }
        .rlo-features-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 12px 24px; list-style: none; padding: 0; margin: 0;
        }
        .rlo-feature-item {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px; font-weight: 700; color: #334155;
        }
        .rlo-feature-icon {
          width: 22px; height: 22px; background: ${accent};
          border-radius: 50%; display: flex; align-items: center;
          justify-content: center; flex-shrink: 0;
        }
        .rlo-feature-icon svg {
          width: 12px; height: 12px; fill: none; stroke: #fff;
          stroke-width: 3; stroke-linecap: round; stroke-linejoin: round;
        }
        .rlo-right {
          display: flex; flex-direction: column; gap: 24px;
          position: sticky; top: 100px;
        }
        .rlo-services-card {
          background: #f8fafc; border: 1px solid #e2e8f0;
          border-radius: 14px; padding: 28px 24px;
        }
        .rlo-services-title {
          font-size: 20px; font-weight: 800; color: #0f172a; margin: 0 0 8px;
        }
        .rlo-services-bar {
          width: 40px; height: 3px; background: ${accent};
          border-radius: 2px; margin-bottom: 20px;
        }
        .rlo-links {
          display: flex; flex-direction: column; gap: 10px;
          list-style: none; padding: 0; margin: 0;
        }
        .rlo-link {
          display: flex; align-items: center; justify-content: space-between;
          padding: 13px 16px; background: #ffffff; border: 1px solid #e2e8f0;
          border-radius: 8px; text-decoration: none; transition: all 0.3s ease; gap: 10px;
        }
        .rlo-link:hover {
          background: ${accent}; border-color: ${accent}; transform: translateX(4px);
        }
        .rlo-link-label {
          font-size: 14px; font-weight: 700; color: #334155; transition: color 0.3s;
        }
        .rlo-link:hover .rlo-link-label { color: #ffffff; }
        .rlo-link-arrow {
          width: 32px; height: 32px; background: ${accent};
          border-radius: 6px; display: flex; align-items: center;
          justify-content: center; flex-shrink: 0; transition: background 0.3s;
        }
        .rlo-link:hover .rlo-link-arrow { background: rgba(255,255,255,0.25); }
        .rlo-link-arrow svg {
          width: 14px; height: 14px; fill: none; stroke: #fff;
          stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
        }
        .rlo-updates-card {
          background: linear-gradient(135deg, #1e293b 0%, #0F172B 100%);
          border-radius: 14px; padding: 28px 24px;
        }
        .rlo-updates-title {
          font-size: 22px; font-weight: 800; color: #ffffff; margin: 0 0 6px;
        }
        .rlo-updates-bar {
          width: 36px; height: 3px; background: #ffffff;
          border-radius: 2px; margin-bottom: 14px; opacity: 0.5;
        }
        .rlo-updates-desc {
          font-size: 14px; color: rgba(255,255,255,0.8);
          line-height: 1.6; margin-bottom: 18px; font-weight: 500;
        }
        .rlo-updates-form {
          display: flex; border-radius: 8px; overflow: hidden;
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        }
        .rlo-updates-input {
          flex: 1; padding: 13px 16px; border: none;
          font-family: 'Outfit', sans-serif; font-size: 14px;
          font-weight: 500; color: #0f172a; background: #ffffff; outline: none;
        }
        .rlo-updates-input::placeholder { color: #94a3b8; }
        .rlo-updates-btn {
          padding: 13px 20px; background: #0f172a; color: #ffffff;
          font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 700;
          border: none; cursor: pointer; transition: background 0.3s ease; white-space: nowrap;
        }
        .rlo-updates-btn:hover { background: ${accent}; }
        @media(max-width: 1024px) {
          .rlo-container { grid-template-columns: 1fr; }
          .rlo-right { position: static; }
        }
        @media(max-width: 820px) {
          .rlo-section { padding: 60px 20px; }
        }
        @media(max-width: 600px) {
          .rlo-features-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="rlo-section">
        <div className="rlo-container">
          <div className="rlo-left">
            <div className="rlo-img-wrap">
              <img src={serviceImg} alt={overviewData.title} className="rlo-img" />
            </div>
            <h2 className="rlo-title">{overviewData.title}</h2>
            <div className="rlo-bar"><span></span><span></span><span></span></div>
            <p className="rlo-desc">{overviewData.desc1}</p>
            <p className="rlo-desc">{overviewData.desc2}</p>
            <h3 className="rlo-features-title">{overviewData.featuresTitle}</h3>
            <p className="rlo-features-desc">{overviewData.featuresDesc}</p>
            <ul className="rlo-features-grid">
              {overviewData.keyFeatures.map((f, i) => (
                <li key={i} className="rlo-feature-item">
                  <span className="rlo-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="rlo-right">
            <div className="rlo-services-card">
              <h3 className="rlo-services-title">Our Services</h3>
              <div className="rlo-services-bar"></div>
              <ul className="rlo-links">
                {overviewData.serviceLinks.map((s, i) => (
                  <li key={i}>
                    <a href={s.href} className="rlo-link">
                      <span className="rlo-link-label">{s.label}</span>
                      <span className="rlo-link-arrow">
                        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rlo-updates-card">
              <h3 className="rlo-updates-title">{overviewData.updatesTitle}</h3>
              <div className="rlo-updates-bar"></div>
              <p className="rlo-updates-desc">{overviewData.updatesDesc}</p>
              <form onSubmit={handleSubscribe} className="rlo-updates-form">
                <input
                  type="email"
                  placeholder="Email address..."
                  className="rlo-updates-input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="rlo-updates-btn">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
