import React, { useState, useEffect } from 'react';

const ICON_MAP = {
  'clock-arrow': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
    </svg>
  ),
  'users': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  'map-pin': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  'help': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
};

export default function MobilityFeatures() {
  const [featuresData, setFeaturesData] = useState([
    { iconKey: 'clock-arrow', title: 'On-Time Guarantee', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'users', title: 'Verified Drivers', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'map-pin', title: 'GPS Live Tracking', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'help', title: '24/7 Unlimited Support', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-mobility' && c.section === 'features');
        if (block && block.data && block.data.features) {
          setFeaturesData(JSON.parse(block.data.features));
        }
      })
      .catch(err => console.error("Error fetching mobility features", err));
  }, []);
  return (
    <>
      <style>{`
        .rmf-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }
        .rmf-container { max-width: 1300px; margin: 0 auto; }
        .rmf-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px 60px; }
        .rmf-card { display: flex; align-items: flex-start; gap: 20px; }
        .rmf-icon-wrap {
          width: 58px; height: 58px; background: #16a34a;
          border-radius: 14px 14px 14px 0;
          display: flex; align-items: center; justify-content: center;
          color: #ffffff; flex-shrink: 0; transition: all 0.3s ease;
        }
        .rmf-card:hover .rmf-icon-wrap { background: #16a34a; transform: scale(1.05); }
        .rmf-icon-wrap svg { width: 26px; height: 26px; }
        .rmf-content { display: flex; flex-direction: column; gap: 6px; }
        .rmf-title { font-size: 18px; font-weight: 800; color: #0f172a; margin: 0; }
        .rmf-desc { font-size: 14px; color: #64748b; line-height: 1.6; margin: 0; font-weight: 500; }
        @media(max-width: 820px) {
          .rmf-section { padding: 50px 20px; }
        }

        @media(max-width: 768px) {
          .rmf-grid { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>

      <section className="rmf-section">
        <div className="rmf-container">
          <div className="rmf-grid">
            {featuresData.map((f, i) => (
              <div key={i} className="rmf-card">
                <div className="rmf-icon-wrap">
                  {ICON_MAP[f.iconKey] || ICON_MAP['help']}
                </div>
                <div className="rmf-content">
                  <h3 className="rmf-title">{f.title}</h3>
                  <p className="rmf-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
