import React, { useState, useEffect } from 'react';
import infoImg from '../../../assets/tech_collaboration.png';

export default function DigitalMoreInfo() {
  const [openIdx, setOpenIdx] = useState(0);
  const [title, setTitle] = useState('More information');
  const [faqsData, setFaqsData] = useState([
    {
      q: 'Why we are?',
      a: 'Maecenas tempus, tellus eget condime honcus sem quam semper libero sit amet adipiscingem neque sed ipsum. amquam nunc'
    },
    {
      q: 'What we do for you?',
      a: 'We provide complete digital marketing services including SEO, social media management, Google Ads, brand design, and more — all tailored to grow your business online.'
    },
    {
      q: 'How do we work?',
      a: 'We start with a detailed consultation to understand your goals, then craft a custom strategy, execute campaigns with precision, and provide monthly performance reports.'
    },
    {
      q: 'What results can you expect?',
      a: 'Our clients typically see a 3x increase in ROI, higher search rankings, improved brand awareness, and a steady flow of quality leads within 3 months.'
    }
  ]);

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-digital' && c.section === 'moreinfo');
        if (block && block.data) {
          if (block.data.title) setTitle(block.data.title);
          if (block.data.faqs) setFaqsData(JSON.parse(block.data.faqs));
        }
      })
      .catch(err => console.error("Error fetching digital more info", err));
  }, []);

  return (
    <>
      <style>{`
        .rdmi-section {
          font-family: 'Outfit', sans-serif;
          padding: 60px 40px 80px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
        }

        .rdmi-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        .rdmi-heading {
          font-size: 26px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 28px;
        }

        .rdmi-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: start;
        }

        /* LEFT — Accordion */
        .rdmi-accordion {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .rdmi-acc-item {
          border-radius: 10px;
          overflow: hidden;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .rdmi-acc-item.open {
          border-color: transparent;
        }

        .rdmi-acc-trigger {
          width: 100%;
          background: none;
          border: none;
          padding: 18px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          font-family: 'Outfit', sans-serif;
          font-size: 16px;
          font-weight: 700;
          text-align: left;
          transition: all 0.3s ease;
          gap: 12px;
        }

        .rdmi-acc-item.open .rdmi-acc-trigger {
          background: #083878;
          color: #ffffff;
        }

        .rdmi-acc-item:not(.open) .rdmi-acc-trigger {
          color: #0f172a;
          background: #f8fafc;
        }

        .rdmi-acc-item:not(.open) .rdmi-acc-trigger:hover {
          background: #f1f5f9;
        }

        .rdmi-acc-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 18px;
          font-weight: 700;
          transition: all 0.3s ease;
          background: rgba(255,255,255,0.2);
          color: #ffffff;
        }

        .rdmi-acc-item:not(.open) .rdmi-acc-icon {
          background: #e2e8f0;
          color: #64748b;
        }

        .rdmi-acc-body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .rdmi-acc-item.open .rdmi-acc-body {
          max-height: 300px;
        }

        .rdmi-acc-content {
          padding: 0 20px 20px;
          font-size: 14px;
          color: #475569;
          line-height: 1.75;
          font-weight: 500;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
          padding-top: 16px;
        }

        /* RIGHT — Image */
        .rdmi-img-wrap {
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          aspect-ratio: 4/3;
        }

        .rdmi-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .rdmi-img-wrap:hover .rdmi-img {
          transform: scale(1.04);
        }

        @media(max-width: 1024px) {
          .rdmi-grid { grid-template-columns: 1fr; }
        }

        @media(max-width: 820px) {
          .rdmi-section { padding: 50px 20px 60px; }
        }
      `}</style>

      <section className="rdmi-section">
        <div className="rdmi-container">
          <h2 className="rdmi-heading">{title}</h2>

          <div className="rdmi-grid">

            {/* LEFT — Accordion */}
            <div className="rdmi-accordion">
              {faqsData.map((faq, i) => (
                <div
                  key={i}
                  className={`rdmi-acc-item ${openIdx === i ? 'open' : ''}`}
                >
                  <button
                    className="rdmi-acc-trigger"
                    onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                    aria-expanded={openIdx === i}
                  >
                    <span>{faq.q}</span>
                    <span className="rdmi-acc-icon">
                      {openIdx === i ? '−' : '∨'}
                    </span>
                  </button>
                  <div className="rdmi-acc-body">
                    <div className="rdmi-acc-content">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT — Image */}
            <div className="rdmi-img-wrap">
              <img src={infoImg} alt="More Information" className="rdmi-img" />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
