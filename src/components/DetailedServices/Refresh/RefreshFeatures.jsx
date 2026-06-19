import React, { useState, useEffect } from 'react';

const ICON_MAP = {
  'fruit': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22c4.97 0 9-3.03 9-8 0-4.5-3-7-9-7s-9 2.5-9 7c0 4.97 4.03 8 9 8z" />
      <path d="M12 7V4c0-1.1.9-2 2-2" />
      <path d="M12 4c-1.1 0-2 .9-2 2" />
    </svg>
  ),
  'carrot': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 2 .5 8.7a7 7 0 0 1-8.5 9.3z" />
      <path d="M9 22l3-6" />
    </svg>
  ),
  'mushroom': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 14c0-4.5 4-8 9-8s9 3.5 9 8c-2 0-4-2-9-2s-7 2-9 2z" />
      <path d="M9 14v5c0 1.7 1.3 3 3 3s3-1.3 3-3v-5" />
    </svg>
  ),
  'delivery-fast': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 22a9 9 0 1 1 9-9" />
      <path d="M13 8v5l3 3" />
      <path d="M2 13h5M2 9h3M2 17h3" />
    </svg>
  )
};

export default function RefreshFeatures() {
  const [featuresData, setFeaturesData] = useState([
    {
      iconKey: 'fruit',
      title: 'Farm Fresh Organic Fruits',
      desc: 'Hand-picked, perfectly ripe, and 100% organic fruits sourced daily from local orchards.'
    },
    {
      iconKey: 'carrot',
      title: 'Chemical-Free Vegetables',
      desc: 'Fresh, nutrient-rich green vegetables grown without any synthetic fertilizers or harmful pesticides.'
    },
    {
      iconKey: 'mushroom',
      title: 'Specialty Mushrooms (Our Pride)',
      desc: 'Grown in state-of-the-art organic facilities. Premium Button, Oyster, Shiitake, and Milky mushrooms.'
    },
    {
      iconKey: 'delivery-fast',
      title: '2-Hour Hyper-local Delivery',
      desc: 'Our advanced multi-vendor delivery fleet ensures your organic produce basket is delivered in under 2 hours.'
    }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-refresh' && c.section === 'features');
        if (block && block.data && block.data.features) {
          setFeaturesData(JSON.parse(block.data.features));
        }
      })
      .catch(err => console.error("Error fetching refresh features", err));
  }, []);

  return (
    <>
      <style>{`
        .rrf-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }
        .rrf-container { max-width: 1300px; margin: 0 auto; }
        .rrf-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px 60px; }
        .rrf-card { display: flex; align-items: flex-start; gap: 20px; }
        .rrf-icon-wrap {
          width: 58px; height: 58px; background: #1E7D32;
          border-radius: 14px 14px 14px 0;
          display: flex; align-items: center; justify-content: center;
          color: #ffffff; flex-shrink: 0; transition: all 0.3s ease;
        }
        .rrf-card:hover .rrf-icon-wrap { background: #145c24; transform: scale(1.05); }
        .rrf-icon-wrap svg { width: 26px; height: 26px; }
        .rrf-content { display: flex; flex-direction: column; gap: 6px; }
        .rrf-title { font-size: 18px; font-weight: 800; color: #0f172a; margin: 0; }
        .rrf-desc { font-size: 14px; color: #64748b; line-height: 1.6; margin: 0; font-weight: 500; }
        @media(max-width: 820px) {
          .rrf-section { padding: 50px 20px; }
        }

        @media(max-width: 768px) {
          .rrf-grid { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>
      <section className="rrf-section">
        <div className="rrf-container">
          <div className="rrf-grid">
            {featuresData.map((f, i) => (
              <div key={i} className="rrf-card">
                <div className="rrf-icon-wrap">{ICON_MAP[f.iconKey] || ICON_MAP['fruit']}</div>
                <div className="rrf-content">
                  <h3 className="rrf-title">{f.title}</h3>
                  <p className="rrf-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
