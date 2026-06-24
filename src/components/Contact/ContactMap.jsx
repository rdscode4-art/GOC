import React from 'react';

export default function ContactMap() {
  const contactDetails = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: 'Office Time',
      value: 'Mon-Fri: 10:00Am-09:00Pm'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.57a.98.98 0 00-1.01.24l-2.2 2.2a15.045 15.045 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1A11.36 11.36 0 018.7 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.58c0-.56-.45-1.04-1-1.04z" />
        </svg>
      ),
      title: 'Call Us Any Time',
      value: '+91 90279 53810, 9040545756'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      title: 'Email Address',
      value: 'info@ridealdigitalseva.com'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: 'Office Address',
      value: '3rd floor, No. 59/60, E Block, Noida Sector 3, Noida, UP 201301'
    }
  ];

  return (
    <>
      <style>{`
        .contact-map-section {
          padding: 0 40px 80px;
          font-family: 'Outfit', sans-serif;
        }

        .contact-map-container {
          max-width: 1300px;
          margin: 0 auto;
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(15, 23, 42, 0.15);
        }

        /* Google Map iframe */
        .contact-map-iframe {
          width: 100%;
          height: 480px;
          border: none;
          display: block;
          filter: brightness(0.92) saturate(1.1);
        }

        /* Overlay card on top-left of map */
        .contact-map-overlay {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 320px;
          background: #ffffff;
          border-right: 1px solid #e2e8f0;
          padding: 40px 32px;
          display: flex;
          flex-direction: column;
          z-index: 10;
          overflow: hidden;
        }

        /* Decorative dot grid pattern */
        .contact-map-overlay::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(rgba(16, 185, 129, 0.08) 1px, transparent 1px);
          background-size: 22px 22px;
          pointer-events: none;
          z-index: 0;
        }

        /* Glowing orb top-right */
        .contact-map-overlay::after {
          content: '';
          position: absolute;
          top: -60px;
          right: -60px;
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .contact-map-overlay-title {
          font-size: 26px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 36px;
          line-height: 1.2;
          position: relative;
          z-index: 2;
          letter-spacing: -0.5px;
        }

        .contact-map-overlay-title span {
          color: #16a34a;
        }

        /* Info items list */
        .contact-map-info-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
          z-index: 2;
        }

        .contact-map-info-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .contact-map-info-icon {
          width: 44px;
          height: 44px;
          background-color: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #16a34a;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .contact-map-info-item:hover .contact-map-info-icon {
          background-color: #16a34a;
          color: #ffffff;
          transform: scale(1.05);
        }

        .contact-map-info-icon svg {
          width: 20px;
          height: 20px;
        }

        .contact-map-info-text {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .contact-map-info-title {
          font-size: 13px;
          font-weight: 700;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }

        .contact-map-info-value {
          font-size: 14px;
          font-weight: 500;
          color: #475569;
          line-height: 1.5;
        }

        .contact-map-info-value a {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .contact-map-info-value a:hover {
          color: #16a34a;
        }

        /* Bottom gold accent bar */
        .contact-map-overlay-bar {
          margin-top: auto;
          height: 3px;
          background: linear-gradient(to right, #16a34a, transparent);
          border-radius: 2px;
          position: relative;
          z-index: 2;
        }

        @media (max-width: 900px) {
          .contact-map-overlay {
            position: relative;
            width: 100%;
            height: auto;
            border-radius: 0;
          }
          .contact-map-iframe {
            height: 350px;
          }
          .contact-map-container {
            display: flex;
            flex-direction: column;
          }
        }

        @media (max-width: 820px) {
          .contact-map-section {
            padding: 0 20px 60px;
          }
        }

        @media (max-width: 600px) {
          .contact-map-iframe {
            height: 280px;
          }
          .contact-map-overlay {
            padding: 30px 24px;
          }
        }
      `}</style>

      <section className="contact-map-section">
        <div className="contact-map-container">

          {/* Dark green Overlay Card */}
          <div className="contact-map-overlay">
            <h3 className="contact-map-overlay-title">
              Let's Get In <span>Touch!</span>
            </h3>

            <div className="contact-map-info-list">
              {contactDetails.map((item, idx) => (
                <div key={idx} className="contact-map-info-item">
                  <div className="contact-map-info-icon">{item.icon}</div>
                  <div className="contact-map-info-text">
                    <span className="contact-map-info-title">{item.title}</span>
                    <span className="contact-map-info-value">
                      {item.title === 'Call Us Any Time' ? (
                        <>
                          <a href="tel:+919027953810">+91 90279 53810</a>,{' '}
                          <a href="tel:+919040545756">9040545756</a>
                        </>
                      ) : item.title === 'Email Address' ? (
                        <a href={`mailto:${item.value}`}>{item.value}</a>
                      ) : (
                        item.value
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-map-overlay-bar"></div>
          </div>

          {/* Google Map */}
          <iframe
            className="contact-map-iframe"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.261298835848!2d77.311749!3d28.5919639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4f62ca96bdf%3A0x60df43ff6cd90ff8!2sSector%203%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1700000000000"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location Map"
          ></iframe>
        </div>
      </section>
    </>
  );
}
