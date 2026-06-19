import React, { useState, useEffect } from 'react';
import serviceImg from '../../../assets/Hero2.jpg';

export default function DigitalOverview() {
  const [email, setEmail] = useState('');
  const [overviewData, setOverviewData] = useState({
    title: 'RiDeal Digital Seva',
    desc1: 'RiDeal Digital Seva provides complete end-to-end digital marketing solutions to help businesses grow online. From building a strong social media presence to dominating Google search results, our expert team crafts data-driven strategies that deliver measurable results.',
    desc2: 'We understand that each business is unique, so we offer tailored solutions that meet your specific requirements. Our team of experienced professionals ensures maximum ROI and long-term brand growth for every client.',
    featuresTitle: 'Key Features:',
    featuresDesc: 'Our digital marketing specialists have years of experience in designing and executing campaigns across multiple industries. We are available around the clock to monitor and optimize your campaigns for peak performance.',
    keyFeatures: [
      'Social Media Management & Content Creation',
      'Technical SEO Audit & Keyword Optimization',
      'Google Ads & Meta Ads Campaign Management',
      'Custom Logo, Brand Identity & Graphic Design',
      'Local SEO & Google Business Profile',
      'Influencer Marketing & PR Campaigns'
    ],
    serviceLinks: [
      { label: 'Social Media & Branding', href: '#contact' },
      { label: 'SEO Optimization', href: '#contact' },
      { label: 'Google & Meta Ads', href: '#contact' },
      { label: 'Logo & Brand Design', href: '#contact' },
      { label: 'Local SEO', href: '#contact' },
      { label: 'Influencer Marketing', href: '#contact' }
    ],
    updatesTitle: 'Get Updates',
    updatesDesc: 'Subscribe email and get recent news and updates or offers.'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-digital' && c.section === 'overview');
        if (block && block.data) {
          setOverviewData({
            title: block.data.title || 'RiDeal Digital Seva',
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
      .catch(err => console.error("Error fetching digital overview", err));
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
        .rdo-section {
          font-family: 'Outfit', sans-serif;
          padding: 80px 40px;
          background: #ffffff;
        }
        .rdo-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 40px;
          align-items: start;
        }

        /* LEFT */
        .rdo-left {
          display: flex;
          flex-direction: column;
        }
        .rdo-img-wrap {
          width: 100%;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 32px;
          aspect-ratio: 16/9;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .rdo-img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .rdo-img-wrap:hover .rdo-img { transform: scale(1.04); }

        .rdo-title {
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 10px;
          line-height: 1.2;
        }
        .rdo-bar {
          display: flex; gap: 5px;
          margin-bottom: 20px;
        }
        .rdo-bar span {
          display: block; height: 4px; border-radius: 2px;
          background: #083878;
        }
        .rdo-bar span:nth-child(1) { width: 40px; }
        .rdo-bar span:nth-child(2) { width: 20px; opacity: 0.5; }
        .rdo-bar span:nth-child(3) { width: 12px; opacity: 0.25; }

        .rdo-desc {
          font-size: 15px;
          color: #475569;
          line-height: 1.8;
          margin-bottom: 16px;
          font-weight: 500;
        }

        .rdo-features-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          margin: 24px 0 16px;
        }

        .rdo-features-desc {
          font-size: 15px;
          color: #475569;
          line-height: 1.7;
          margin-bottom: 20px;
          font-weight: 500;
        }

        .rdo-features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px 24px;
          list-style: none;
          padding: 0; margin: 0;
        }

        .rdo-feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: 700;
          color: #334155;
        }

        .rdo-feature-icon {
          width: 22px; height: 22px;
          background: #083878;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .rdo-feature-icon svg {
          width: 12px; height: 12px;
          fill: none;
          stroke: #fff;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* RIGHT */
        .rdo-right {
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: sticky;
          top: 100px;
        }

        /* Services list card */
        .rdo-services-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 28px 24px;
        }

        .rdo-services-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 8px;
        }

        .rdo-services-bar {
          width: 40px; height: 3px;
          background: #083878;
          border-radius: 2px;
          margin-bottom: 20px;
        }

        .rdo-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
          list-style: none;
          padding: 0; margin: 0;
        }

        .rdo-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 16px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.3s ease;
          gap: 10px;
        }

        .rdo-link:hover {
          background: #083878;
          border-color: #083878;
          transform: translateX(4px);
        }

        .rdo-link-label {
          font-size: 14px;
          font-weight: 700;
          color: #334155;
          transition: color 0.3s;
        }

        .rdo-link:hover .rdo-link-label { color: #ffffff; }

        .rdo-link-arrow {
          width: 32px; height: 32px;
          background: #083878;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background 0.3s;
        }

        .rdo-link:hover .rdo-link-arrow { background: rgba(255,255,255,0.25); }

        .rdo-link-arrow svg {
          width: 14px; height: 14px;
          fill: none; stroke: #fff;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* Get Updates card */
        .rdo-updates-card {
          background: linear-gradient(135deg, #083878 0%, #062b5c 100%);
          border-radius: 14px;
          padding: 28px 24px;
        }

        .rdo-updates-title {
          font-size: 22px;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 6px;
        }

        .rdo-updates-bar {
          width: 36px; height: 3px;
          background: #5079F7;
          border-radius: 2px;
          margin-bottom: 14px;
        }

        .rdo-updates-desc {
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          margin-bottom: 18px;
          font-weight: 500;
        }

        .rdo-updates-form {
          display: flex;
          gap: 0;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        }

        .rdo-updates-input {
          flex: 1;
          padding: 13px 16px;
          border: none;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #0f172a;
          background: #ffffff;
          outline: none;
        }

        .rdo-updates-input::placeholder { color: #94a3b8; }

        .rdo-updates-btn {
          padding: 13px 20px;
          background: #0f172a;
          color: #ffffff;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: background 0.3s ease;
          white-space: nowrap;
        }

        .rdo-updates-btn:hover { background: #083878; }

        @media(max-width: 1024px) {
          .rdo-container { grid-template-columns: 1fr; }
          .rdo-right { position: static; }
        }
        @media(max-width: 820px) {
          .rdo-section { padding: 60px 20px; }
        }
        @media(max-width: 600px) {
          .rdo-features-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="rdo-section">
        <div className="rdo-container">

          {/* LEFT */}
          <div className="rdo-left">
            <div className="rdo-img-wrap">
              <img src={serviceImg} alt={overviewData.title} className="rdo-img" />
            </div>

            <h2 className="rdo-title">{overviewData.title}</h2>
            <div className="rdo-bar">
              <span></span><span></span><span></span>
            </div>

            <p className="rdo-desc">{overviewData.desc1}</p>
            <p className="rdo-desc">{overviewData.desc2}</p>

            <h3 className="rdo-features-title">{overviewData.featuresTitle}</h3>
            <p className="rdo-features-desc">{overviewData.featuresDesc}</p>

            <ul className="rdo-features-grid">
              {overviewData.keyFeatures.map((f, i) => (
                <li key={i} className="rdo-feature-item">
                  <span className="rdo-feature-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT */}
          <div className="rdo-right">

            {/* Services List */}
            <div className="rdo-services-card">
              <h3 className="rdo-services-title">Our Services</h3>
              <div className="rdo-services-bar"></div>
              <ul className="rdo-links">
                {overviewData.serviceLinks.map((s, i) => (
                  <li key={i}>
                    <a href={s.href} className="rdo-link">
                      <span className="rdo-link-label">{s.label}</span>
                      <span className="rdo-link-arrow">
                        <svg viewBox="0 0 24 24">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get Updates */}
            <div className="rdo-updates-card">
              <h3 className="rdo-updates-title">{overviewData.updatesTitle}</h3>
              <div className="rdo-updates-bar"></div>
              <p className="rdo-updates-desc">{overviewData.updatesDesc}</p>
              <form onSubmit={handleSubscribe} className="rdo-updates-form">
                <input
                  type="email"
                  placeholder="Email address..."
                  className="rdo-updates-input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="rdo-updates-btn">Subscribe</button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
