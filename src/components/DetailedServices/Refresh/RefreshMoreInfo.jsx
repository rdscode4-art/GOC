import React, { useState, useEffect } from 'react';
import infoImg from '../../../assets/rifresh_rice_veg_mushroom.png';

export default function RefreshMoreInfo() {
  const [openIdx, setOpenIdx] = useState(0);
  const [title, setTitle] = useState('More information');
  const [faqsData, setFaqsData] = useState([
    {
      q: 'Why choose RiFresh India?',
      a: 'RiFresh India is a dedicated organic produce and mushroom delivery ecosystem. We prioritize fresh, chemical-free crops, direct farm-sourcing, and high hygiene standards to ensure you get the absolute best nature has to offer.',
    },
    {
      q: 'What varieties of mushrooms do you offer?',
      a: 'We specialize in organic mushrooms including white Button mushrooms, nutrient-dense Oyster mushrooms, Milky mushrooms, and exotic Shiitake mushrooms, all harvested daily under strict quality controls.',
    },
    {
      q: 'How fresh is the produce?',
      a: 'Extremely fresh! We operate on a hyper-local multi-vendor model. Once you order, the request is sent to the nearest organic farmer or vendor hub, ensuring crops are harvested and delivered in under 2 hours.',
    },
    {
      q: 'Are your products certified organic?',
      a: 'Yes, all our partner farms and vendors undergo rigorous quality checks and hold certifications for organic farming, ensuring zero synthetic chemicals or pesticide residues.',
    }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-refresh' && c.section === 'moreinfo');
        if (block && block.data) {
          if (block.data.title) setTitle(block.data.title);
          if (block.data.faqs) setFaqsData(JSON.parse(block.data.faqs));
        }
      })
      .catch(err => console.error("Error fetching refresh more info", err));
  }, []);

  return (
    <>
      <style>{`
        .rrmi-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px 80px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }
        .rrmi-container { max-width: 1300px; margin: 0 auto; }
        .rrmi-heading { font-size: 26px; font-weight: 800; color: #0f172a; margin: 0 0 28px; }
        .rrmi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        .rrmi-accordion { display: flex; flex-direction: column; gap: 12px; }
        .rrmi-acc-item { border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0; transition: all 0.3s ease; }
        .rrmi-acc-item.open { border-color: transparent; }
        .rrmi-acc-trigger {
          width: 100%; background: none; border: none; padding: 18px 20px;
          display: flex; justify-content: space-between; align-items: center;
          cursor: pointer; font-family: 'Outfit', sans-serif; font-size: 16px;
          font-weight: 700; text-align: left; transition: all 0.3s ease; gap: 12px;
        }
        .rrmi-acc-item.open .rrmi-acc-trigger { background: #1E7D32; color: #ffffff; }
        .rrmi-acc-item:not(.open) .rrmi-acc-trigger { color: #0f172a; background: #f8fafc; }
        .rrmi-acc-item:not(.open) .rrmi-acc-trigger:hover { background: #f1f5f9; }
        .rrmi-acc-icon {
          width: 28px; height: 28px; border-radius: 50%; display: flex;
          align-items: center; justify-content: center; flex-shrink: 0;
          font-size: 18px; font-weight: 700; transition: all 0.3s ease;
          background: rgba(255,255,255,0.2); color: #ffffff;
        }
        .rrmi-acc-item:not(.open) .rrmi-acc-icon { background: #e2e8f0; color: #64748b; }
        .rrmi-acc-body { max-height: 0; overflow: hidden; transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1); }
        .rrmi-acc-item.open .rrmi-acc-body { max-height: 300px; }
        .rrmi-acc-content {
          padding: 16px 20px 20px; font-size: 14px; color: #475569;
          line-height: 1.75; font-weight: 500; background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }
        .rrmi-img-wrap { border-radius: 14px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); aspect-ratio: 4/3; }
        .rrmi-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
        .rrmi-img-wrap:hover .rrmi-img { transform: scale(1.04); }
        @media(max-width: 1024px) { .rrmi-grid { grid-template-columns: 1fr; } }
        @media(max-width: 820px) { .rrmi-section { padding: 50px 20px 60px; } }
      `}</style>

      <section className="rrmi-section">
        <div className="rrmi-container">
          <h2 className="rrmi-heading">{title}</h2>
          <div className="rrmi-grid">
            <div className="rrmi-accordion">
              {faqsData.map((faq, i) => (
                <div key={i} className={`rrmi-acc-item ${openIdx === i ? 'open' : ''}`}>
                  <button className="rrmi-acc-trigger" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
                    <span>{faq.q}</span>
                    <span className="rrmi-acc-icon">{openIdx === i ? '−' : '∨'}</span>
                  </button>
                  <div className="rrmi-acc-body">
                    <div className="rrmi-acc-content">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rrmi-img-wrap">
              <img src={infoImg} alt="RiFresh India Info" className="rrmi-img" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
