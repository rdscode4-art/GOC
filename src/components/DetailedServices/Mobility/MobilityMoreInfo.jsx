import React, { useState, useEffect } from 'react';
import infoImg from '../../../assets/mobility_cabs_bikes.png';

export default function MobilityMoreInfo() {
  const [openIdx, setOpenIdx] = useState(0);
  const [title, setTitle] = useState('More information');
  const [faqsData, setFaqsData] = useState([
    {
      q: 'Why choose RiDeal Mobility?',
      a: 'RiDeal Mobility provides verified drivers, GPS-tracked vehicles, and transparent pricing — ensuring a safe, comfortable, and reliable ride every time you travel.',
    },
    {
      q: 'What areas do you cover?',
      a: 'We operate across 50+ cities in India including Delhi, Mumbai, Bangalore, Pune, and more. Outstation services are available pan-India.',
    },
    {
      q: 'How do I book a ride?',
      a: 'You can book a ride through our website, mobile app, or by calling our 24/7 helpline. Advance bookings are available for airport transfers and outstation trips.',
    },
    {
      q: 'Are corporate packages available?',
      a: 'Yes, we offer customized corporate fleet leasing packages with dedicated drivers, fuel management, and detailed monthly MIS reports for businesses.',
    }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-mobility' && c.section === 'moreinfo');
        if (block && block.data) {
          if (block.data.title) setTitle(block.data.title);
          if (block.data.faqs) setFaqsData(JSON.parse(block.data.faqs));
        }
      })
      .catch(err => console.error("Error fetching mobility more info", err));
  }, []);

  return (
    <>
      <style>{`
        .rmmi-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px 80px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }
        .rmmi-container { max-width: 1300px; margin: 0 auto; }
        .rmmi-heading { font-size: 26px; font-weight: 800; color: #0f172a; margin: 0 0 28px; }
        .rmmi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        .rmmi-accordion { display: flex; flex-direction: column; gap: 12px; }
        .rmmi-acc-item { border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0; transition: all 0.3s ease; }
        .rmmi-acc-item.open { border-color: transparent; }
        .rmmi-acc-trigger {
          width: 100%; background: none; border: none; padding: 18px 20px;
          display: flex; justify-content: space-between; align-items: center;
          cursor: pointer; font-family: 'Outfit', sans-serif; font-size: 16px;
          font-weight: 700; text-align: left; transition: all 0.3s ease; gap: 12px;
        }
        .rmmi-acc-item.open .rmmi-acc-trigger { background: #16a34a; color: #ffffff; }
        .rmmi-acc-item:not(.open) .rmmi-acc-trigger { color: #0f172a; background: #f8fafc; }
        .rmmi-acc-item:not(.open) .rmmi-acc-trigger:hover { background: #f1f5f9; }
        .rmmi-acc-icon {
          width: 28px; height: 28px; border-radius: 50%; display: flex;
          align-items: center; justify-content: center; flex-shrink: 0;
          font-size: 18px; font-weight: 700; transition: all 0.3s ease;
          background: rgba(255,255,255,0.2); color: #ffffff;
        }
        .rmmi-acc-item:not(.open) .rmmi-acc-icon { background: #e2e8f0; color: #64748b; }
        .rmmi-acc-body { max-height: 0; overflow: hidden; transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1); }
        .rmmi-acc-item.open .rmmi-acc-body { max-height: 300px; }
        .rmmi-acc-content {
          padding: 16px 20px 20px; font-size: 14px; color: #475569;
          line-height: 1.75; font-weight: 500; background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }
        .rmmi-img-wrap { border-radius: 14px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); aspect-ratio: 4/3; }
        .rmmi-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
        .rmmi-img-wrap:hover .rmmi-img { transform: scale(1.04); }
        @media(max-width: 1024px) { .rmmi-grid { grid-template-columns: 1fr; } }
        @media(max-width: 820px) { .rmmi-section { padding: 50px 20px 60px; } }
      `}</style>

      <section className="rmmi-section">
        <div className="rmmi-container">
          <h2 className="rmmi-heading">{title}</h2>
          <div className="rmmi-grid">
            <div className="rmmi-accordion">
              {faqsData.map((faq, i) => (
                <div key={i} className={`rmmi-acc-item ${openIdx === i ? 'open' : ''}`}>
                  <button className="rmmi-acc-trigger" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
                    <span>{faq.q}</span>
                    <span className="rmmi-acc-icon">{openIdx === i ? '−' : '∨'}</span>
                  </button>
                  <div className="rmmi-acc-body">
                    <div className="rmmi-acc-content">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rmmi-img-wrap">
              <img src={infoImg} alt="RiDeal Mobility Info" className="rmmi-img" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
