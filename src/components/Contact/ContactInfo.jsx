import React from 'react';

export default function ContactInfo() {
  const infoCards = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: 'Our Location',
      line1: '3rd floor, No. 59/60, E Block',
      line2: 'Sector 3, Noida, UP 201301'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.57a.98.98 0 00-1.01.24l-2.2 2.2a15.045 15.045 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1A11.36 11.36 0 018.7 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.58c0-.56-.45-1.04-1-1.04z" />
        </svg>
      ),
      title: 'Phone Number',
      line1: '+91 90279 53810',
      line2: '9040545756'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      title: 'Email Address',
      line1: 'info@ridealdigitalseva.com',
      line2: 'support@ridealdigitalseva.com'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: 'Working Hours',
      line1: 'Mon - Sat: 9:00 to 18:00',
      line2: 'Sunday: Closed'
    }
  ];

  return (
    <>
      <style>{`
        .contact-info-section {
          padding: 80px 40px;
          font-family: 'Outfit', sans-serif;
          background-color: transparent;
        }

        .contact-info-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        .contact-info-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .contact-info-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 36px 28px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
          position: relative;
          overflow: hidden;
        }

        .contact-info-card::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 3px;
          background-color: #5079F7;
          transition: width 0.35s ease;
        }

        .contact-info-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
          border-color: #5079F7;
        }

        .contact-info-card:hover::after {
          width: 100%;
        }

        .contact-info-icon {
          width: 52px;
          height: 52px;
          background-color: #5079F7;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .contact-info-card:hover .contact-info-icon {
          background-color: #3861df;
          transform: scale(1.05);
        }

        .contact-info-icon svg {
          width: 24px;
          height: 24px;
        }

        .contact-info-title {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 4px 0;
        }

        .contact-info-line {
          font-size: 15px;
          color: #475569;
          font-weight: 500;
          margin: 0;
          line-height: 1.6;
        }

        .contact-info-line a {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .contact-info-line a:hover {
          color: #5079F7;
        }

        @media (max-width: 1024px) {
          .contact-info-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 820px) {
          .contact-info-section {
            padding: 60px 20px;
          }
        }

        @media (max-width: 600px) {
          .contact-info-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="contact-info-section">
        <div className="contact-info-container">
          <div className="contact-info-grid">
            {infoCards.map((card, idx) => (
              <div key={idx} className="contact-info-card">
                <div className="contact-info-icon">{card.icon}</div>
                <div>
                  <h3 className="contact-info-title">{card.title}</h3>
                  {card.title === 'Phone Number' ? (
                    <>
                      <p className="contact-info-line">
                        <a href={`tel:${card.line1.replace(/\s+/g, '')}`}>{card.line1}</a>
                      </p>
                      <p className="contact-info-line">
                        <a href={`tel:${card.line2.replace(/\s+/g, '')}`}>{card.line2}</a>
                      </p>
                    </>
                  ) : card.title === 'Email Address' ? (
                    <>
                      <p className="contact-info-line">
                        <a href={`mailto:${card.line1}`}>{card.line1}</a>
                      </p>
                      <p className="contact-info-line">
                        <a href={`mailto:${card.line2}`}>{card.line2}</a>
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="contact-info-line">{card.line1}</p>
                      <p className="contact-info-line">{card.line2}</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
