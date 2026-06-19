import React, { useState, useEffect } from 'react';
import serviceImg from '../../../assets/rifresh_rice_veg_mushroom.png';

const accent = '#1E7D32';

export default function RefreshOverview() {
  const [email, setEmail] = useState('');
  const [overviewData, setOverviewData] = useState({
    title: 'RiFresh India',
    desc1: 'RiFresh India is a comprehensive multi-vendor hyper-local delivery platform dedicated to providing farm-fresh, organic fruits, vegetables, and specialty mushrooms. We partner directly with local organic farmers and trusted vendors to bring the healthiest, chemical-free produce straight to your doorstep.',
    desc2: 'Our crown jewel is our selection of high-quality mushrooms. From everyday button and oyster mushrooms to exotic shiitake and milky mushrooms, we ensure they are cultivated in pristine conditions and delivered with maximum freshness.',
    featuresTitle: 'Key Features:',
    featuresDesc: 'All our farmers and vendors are certified organic, adhering to the highest standards of cultivation. We operate on a hyper-local model, ensuring produce reaches you within hours of harvesting.',
    keyFeatures: [
      'Organic White Button Mushrooms',
      'Gourmet Grey Oyster Mushrooms',
      'Medicinal Assorted Platter',
      'Chemical-Free Orchard Fruits',
      'Fresh Green Vegetables Box',
      '2-Hour Fast Home Delivery'
    ],
    serviceLinks: [
      { label: 'Fresh Button Mushrooms', href: '#contact' },
      { label: 'Gourmet Oyster Mushrooms', href: '#contact' },
      { label: 'Organic Fruits Basket', href: '#contact' },
      { label: 'Fresh Greens Combo', href: '#contact' },
      { label: 'Weekly Family Veggies', href: '#contact' },
      { label: 'Exotic Shiitake Packs', href: '#contact' }
    ],
    updatesTitle: 'Get Updates',
    updatesDesc: 'Subscribe and get latest news, offers and organic farm updates.'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-refresh' && c.section === 'overview');
        if (block && block.data) {
          setOverviewData({
            title: block.data.title || 'RiFresh India',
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
      .catch(err => console.error("Error fetching refresh overview", err));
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
        .rro-section {
          font-family: 'Outfit', sans-serif;
          padding: 80px 40px;
          background: #ffffff;
        }
        .rro-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 40px;
          align-items: start;
        }
        .rro-left { display: flex; flex-direction: column; }
        .rro-img-wrap {
          width: 100%; border-radius: 12px; overflow: hidden;
          margin-bottom: 32px; aspect-ratio: 16/9;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .rro-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.5s ease;
        }
        .rro-img-wrap:hover .rro-img { transform: scale(1.04); }
        .rro-title {
          font-size: clamp(24px, 3vw, 36px); font-weight: 800;
          color: #0f172a; margin: 0 0 10px; line-height: 1.2;
        }
        .rro-bar { display: flex; gap: 5px; margin-bottom: 20px; }
        .rro-bar span {
          display: block; height: 4px; border-radius: 2px;
          background: ${accent};
        }
        .rro-bar span:nth-child(1) { width: 40px; }
        .rro-bar span:nth-child(2) { width: 20px; opacity: 0.5; }
        .rro-bar span:nth-child(3) { width: 12px; opacity: 0.25; }
        .rro-desc {
          font-size: 15px; color: #475569; line-height: 1.8;
          margin-bottom: 16px; font-weight: 500;
        }
        .rro-features-title {
          font-size: 20px; font-weight: 800; color: #0f172a; margin: 24px 0 16px;
        }
        .rro-features-desc {
          font-size: 15px; color: #475569; line-height: 1.7;
          margin-bottom: 20px; font-weight: 500;
        }
        .rro-features-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 12px 24px; list-style: none; padding: 0; margin: 0;
        }
        .rro-feature-item {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px; font-weight: 700; color: #334155;
        }
        .rro-feature-icon {
          width: 22px; height: 22px; background: ${accent};
          border-radius: 50%; display: flex; align-items: center;
          justify-content: center; flex-shrink: 0;
        }
        .rro-feature-icon svg {
          width: 12px; height: 12px; fill: none; stroke: #fff;
          stroke-width: 3; stroke-linecap: round; stroke-linejoin: round;
        }
        .rro-right {
          display: flex; flex-direction: column; gap: 24px;
          position: sticky; top: 100px;
        }
        .rro-services-card {
          background: #f8fafc; border: 1px solid #e2e8f0;
          border-radius: 14px; padding: 28px 24px;
        }
        .rro-services-title {
          font-size: 20px; font-weight: 800; color: #0f172a; margin: 0 0 8px;
        }
        .rro-services-bar {
          width: 40px; height: 3px; background: ${accent};
          border-radius: 2px; margin-bottom: 20px;
        }
        .rro-links {
          display: flex; flex-direction: column; gap: 10px;
          list-style: none; padding: 0; margin: 0;
        }
        .rro-link {
          display: flex; align-items: center; justify-content: space-between;
          padding: 13px 16px; background: #ffffff; border: 1px solid #e2e8f0;
          border-radius: 8px; text-decoration: none; transition: all 0.3s ease; gap: 10px;
        }
        .rro-link:hover {
          background: ${accent}; border-color: ${accent}; transform: translateX(4px);
        }
        .rro-link-label {
          font-size: 14px; font-weight: 700; color: #334155; transition: color 0.3s;
        }
        .rro-link:hover .rro-link-label { color: #ffffff; }
        .rro-link-arrow {
          width: 32px; height: 32px; background: ${accent};
          border-radius: 6px; display: flex; align-items: center;
          justify-content: center; flex-shrink: 0; transition: background 0.3s;
        }
        .rro-link:hover .rro-link-arrow { background: rgba(255,255,255,0.25); }
        .rro-link-arrow svg {
          width: 14px; height: 14px; fill: none; stroke: #fff;
          stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
        }
        .rro-updates-card {
          background: linear-gradient(135deg, #1b5e20 0%, #1E7D32 100%);
          border-radius: 14px; padding: 28px 24px;
        }
        .rro-updates-title {
          font-size: 22px; font-weight: 800; color: #ffffff; margin: 0 0 6px;
        }
        .rro-updates-bar {
          width: 36px; height: 3px; background: #ffffff;
          border-radius: 2px; margin-bottom: 14px; opacity: 0.5;
        }
        .rro-updates-desc {
          font-size: 14px; color: rgba(255,255,255,0.8);
          line-height: 1.6; margin-bottom: 18px; font-weight: 500;
        }
        .rro-updates-form {
          display: flex; border-radius: 8px; overflow: hidden;
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        }
        .rro-updates-input {
          flex: 1; padding: 13px 16px; border: none;
          font-family: 'Outfit', sans-serif; font-size: 14px;
          font-weight: 500; color: #0f172a; background: #ffffff; outline: none;
        }
        .rro-updates-input::placeholder { color: #94a3b8; }
        .rro-updates-btn {
          padding: 13px 20px; background: #0f172a; color: #ffffff;
          font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 700;
          border: none; cursor: pointer; transition: background 0.3s ease; white-space: nowrap;
        }
        .rro-updates-btn:hover { background: ${accent}; }
        @media(max-width: 1024px) {
          .rro-container { grid-template-columns: 1fr; }
          .rro-right { position: static; }
        }
        @media(max-width: 820px) {
          .rro-section { padding: 60px 20px; }
        }
        @media(max-width: 600px) {
          .rro-features-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="rro-section">
        <div className="rro-container">
          <div className="rro-left">
            <div className="rro-img-wrap">
              <img src={serviceImg} alt={overviewData.title} className="rro-img" />
            </div>
            <h2 className="rro-title">{overviewData.title}</h2>
            <div className="rro-bar"><span></span><span></span><span></span></div>
            <p className="rro-desc">{overviewData.desc1}</p>
            <p className="rro-desc">{overviewData.desc2}</p>
            <h3 className="rro-features-title">{overviewData.featuresTitle}</h3>
            <p className="rro-features-desc">{overviewData.featuresDesc}</p>
            <ul className="rro-features-grid">
              {overviewData.keyFeatures.map((f, i) => (
                <li key={i} className="rro-feature-item">
                  <span className="rro-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="rro-right">
            <div className="rro-services-card">
              <h3 className="rro-services-title">Our Services</h3>
              <div className="rro-services-bar"></div>
              <ul className="rro-links">
                {overviewData.serviceLinks.map((s, i) => (
                  <li key={i}>
                    <a href={s.href} className="rro-link">
                      <span className="rro-link-label">{s.label}</span>
                      <span className="rro-link-arrow">
                        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rro-updates-card">
              <h3 className="rro-updates-title">{overviewData.updatesTitle}</h3>
              <div className="rro-updates-bar"></div>
              <p className="rro-updates-desc">{overviewData.updatesDesc}</p>
              <form onSubmit={handleSubscribe} className="rro-updates-form">
                <input
                  type="email"
                  placeholder="Email address..."
                  className="rro-updates-input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="rro-updates-btn">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
