import React, { useState, useEffect } from 'react';

const ICON_MAP = {
  'signal': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
    </svg>
  ),
  'users': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  'clock': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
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

export default function DigitalFeatures() {
  const [featuresData, setFeaturesData] = useState([
    { iconKey: 'signal', title: 'Flexible Solutions', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'users', title: 'Flexible Solutions', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'clock', title: '24/7 Unlimited Support', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' },
    { iconKey: 'help', title: '24/7 Unlimited Support', desc: 'Maecenas tempus, tellus eget condime honcus sem quam semper' }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-digital' && c.section === 'features');
        if (block && block.data && block.data.features) {
          setFeaturesData(JSON.parse(block.data.features));
        }
      })
      .catch(err => console.error("Error fetching digital features", err));
  }, []);
  return (
    <>
      <style>{`
        .rdf-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }

        .rdf-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        .rdf-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px 60px;
        }

        .rdf-card {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }

        .rdf-icon-wrap {
          width: 58px;
          height: 58px;
          background: #16a34a;
          border-radius: 14px 14px 14px 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .rdf-card:hover .rdf-icon-wrap {
          background: #16a34a;
          transform: scale(1.05);
        }

        .rdf-icon-wrap svg {
          width: 26px;
          height: 26px;
        }

        .rdf-content { display: flex; flex-direction: column; gap: 6px; }

        .rdf-title {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
        }

        .rdf-desc {
          font-size: 14px;
          color: #64748b;
          line-height: 1.6;
          margin: 0;
          font-weight: 500;
        }

        @media(max-width: 820px) {
          .rdf-section { padding: 50px 20px; }
        }

        @media(max-width: 768px) {
          .rdf-grid { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>

      <section className="rdf-section">
        <div className="rdf-container">
          <div className="rdf-grid">
            {featuresData.map((f, i) => (
              <div key={i} className="rdf-card">
                <div className="rdf-icon-wrap">
                  {ICON_MAP[f.iconKey] || ICON_MAP['help']}
                </div>
                <div className="rdf-content">
                  <h3 className="rdf-title">{f.title}</h3>
                  <p className="rdf-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
