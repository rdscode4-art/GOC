import React, { useState, useEffect } from 'react';

const ICON_MAP = {
  'eco': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 8v1M12 15v1M8 12h1M15 12h1" />
    </svg>
  ),
  'dryclean': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 3h14" />
      <path d="M12 3v4" />
      <path d="M7 7h10l1 12H6L7 7z" />
      <path d="M9 11v4M15 11v4" />
    </svg>
  ),
  'iron': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="10" width="16" height="8" rx="3" />
      <path d="M18 14h2a2 2 0 0 0 0-4h-2" />
      <path d="M6 10V8a2 2 0 0 1 4 0v2" />
      <path d="M7 18v2M11 18v2M15 18v2" />
    </svg>
  ),
  'delivery': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
};

export default function LaundaryFeatures() {
  const [featuresData, setFeaturesData] = useState([
    { iconKey: 'eco', title: 'Eco-Friendly Wash', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'dryclean', title: 'Dry Cleaning Expert', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'iron', title: 'Steam Iron & Press', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'delivery', title: 'Same-Day Delivery', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-laundary' && c.section === 'features');
        if (block && block.data && block.data.features) {
          setFeaturesData(JSON.parse(block.data.features));
        }
      })
      .catch(err => console.error("Error fetching laundry features", err));
  }, []);
  return (
    <>
      <style>{`
        .rlf-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }
        .rlf-container { max-width: 1300px; margin: 0 auto; }
        .rlf-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px 60px; }
        .rlf-card { display: flex; align-items: flex-start; gap: 20px; }
        .rlf-icon-wrap {
          width: 58px; height: 58px; background: #16a34a;
          border-radius: 14px 14px 14px 0;
          display: flex; align-items: center; justify-content: center;
          color: #ffffff; flex-shrink: 0; transition: all 0.3s ease;
        }
        .rlf-card:hover .rlf-icon-wrap { background: #1e293b; transform: scale(1.05); }
        .rlf-icon-wrap svg { width: 26px; height: 26px; }
        .rlf-content { display: flex; flex-direction: column; gap: 6px; }
        .rlf-title { font-size: 18px; font-weight: 800; color: #0f172a; margin: 0; }
        .rlf-desc { font-size: 14px; color: #64748b; line-height: 1.6; margin: 0; font-weight: 500; }
        @media(max-width: 820px) {
          .rlf-section { padding: 50px 20px; }
        }

        @media(max-width: 768px) {
          .rlf-grid { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>
      <section className="rlf-section">
        <div className="rlf-container">
          <div className="rlf-grid">
            {featuresData.map((f, i) => (
              <div key={i} className="rlf-card">
                <div className="rlf-icon-wrap">
                  {ICON_MAP[f.iconKey] || ICON_MAP['eco']}
                </div>
                <div className="rlf-content">
                  <h3 className="rlf-title">{f.title}</h3>
                  <p className="rlf-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
