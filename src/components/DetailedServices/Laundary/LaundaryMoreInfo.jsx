import React, { useState, useEffect } from 'react';
import infoImg from '../../../assets/laundry_machine_iron.png';

export default function LaundaryMoreInfo() {
  const [openIdx, setOpenIdx] = useState(0);
  const [title, setTitle] = useState('More information');
  const [faqsData, setFaqsData] = useState([
    {
      q: 'Why choose RiDeal Laundary?',
      a: 'RiDeal Laundary India uses eco-friendly detergents, advanced fabric care, and trained professionals to deliver fresh, clean clothes right to your doorstep — every single time.',
    },
    {
      q: 'What fabrics do you handle?',
      a: 'We handle all types of fabrics including cotton, silk, wool, synthetic, and delicate materials like sarees and suits with specialized care techniques.',
    },
    {
      q: 'How does pickup & delivery work?',
      a: 'Simply schedule a pickup online or via phone. Our team collects your clothes, cleans them, and delivers back within 24-48 hours with real-time order tracking.',
    },
    {
      q: 'Do you offer corporate plans?',
      a: 'Yes, we offer weekly bulk laundary plans for hotels, hospitals, restaurants, and corporates with dedicated pickups and sanitized packaging.',
    }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-laundary' && c.section === 'moreinfo');
        if (block && block.data) {
          if (block.data.title) setTitle(block.data.title);
          if (block.data.faqs) setFaqsData(JSON.parse(block.data.faqs));
        }
      })
      .catch(err => console.error("Error fetching laundary more info", err));
  }, []);

  return (
    <>
      <style>{`
        .rlmi-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px 80px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }
        .rlmi-container { max-width: 1300px; margin: 0 auto; }
        .rlmi-heading { font-size: 26px; font-weight: 800; color: #0f172a; margin: 0 0 28px; }
        .rlmi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        .rlmi-accordion { display: flex; flex-direction: column; gap: 12px; }
        .rlmi-acc-item { border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0; transition: all 0.3s ease; }
        .rlmi-acc-item.open { border-color: transparent; }
        .rlmi-acc-trigger {
          width: 100%; background: none; border: none; padding: 18px 20px;
          display: flex; justify-content: space-between; align-items: center;
          cursor: pointer; font-family: 'Outfit', sans-serif; font-size: 16px;
          font-weight: 700; text-align: left; transition: all 0.3s ease; gap: 12px;
        }
        .rlmi-acc-item.open .rlmi-acc-trigger { background: #16a34a; color: #ffffff; }
        .rlmi-acc-item:not(.open) .rlmi-acc-trigger { color: #0f172a; background: #f8fafc; }
        .rlmi-acc-item:not(.open) .rlmi-acc-trigger:hover { background: #f1f5f9; }
        .rlmi-acc-icon {
          width: 28px; height: 28px; border-radius: 50%; display: flex;
          align-items: center; justify-content: center; flex-shrink: 0;
          font-size: 18px; font-weight: 700; transition: all 0.3s ease;
          background: rgba(255,255,255,0.2); color: #ffffff;
        }
        .rlmi-acc-item:not(.open) .rlmi-acc-icon { background: #e2e8f0; color: #64748b; }
        .rlmi-acc-body { max-height: 0; overflow: hidden; transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1); }
        .rlmi-acc-item.open .rlmi-acc-body { max-height: 300px; }
        .rlmi-acc-content {
          padding: 16px 20px 20px; font-size: 14px; color: #475569;
          line-height: 1.75; font-weight: 500; background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }
        .rlmi-img-wrap { border-radius: 14px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); aspect-ratio: 4/3; }
        .rlmi-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
        .rlmi-img-wrap:hover .rlmi-img { transform: scale(1.04); }
        @media(max-width: 1024px) { .rlmi-grid { grid-template-columns: 1fr; } }
        @media(max-width: 820px) { .rlmi-section { padding: 50px 20px 60px; } }
      `}</style>

      <section className="rlmi-section">
        <div className="rlmi-container">
          <h2 className="rlmi-heading">{title}</h2>
          <div className="rlmi-grid">
            <div className="rlmi-accordion">
              {faqsData.map((faq, i) => (
                <div key={i} className={`rlmi-acc-item ${openIdx === i ? 'open' : ''}`}>
                  <button className="rlmi-acc-trigger" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
                    <span>{faq.q}</span>
                    <span className="rlmi-acc-icon">{openIdx === i ? '−' : '∨'}</span>
                  </button>
                  <div className="rlmi-acc-body">
                    <div className="rlmi-acc-content">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rlmi-img-wrap">
              <img src={infoImg} alt="RiDeal Laundary Info" className="rlmi-img" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
