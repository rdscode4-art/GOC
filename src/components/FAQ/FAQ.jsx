import React, { useState, useEffect } from 'react';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [faqData, setFaqData] = useState([]);
  const [headerData, setHeaderData] = useState({
    title: "Frequently Asked Questions",
    subtitle: "faqs"
  });

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Close if already open
    } else {
      setActiveIndex(index); // Open clicked index
    }
  };

  const fallbackFaqData = [
    {
      question: "What is the RiDeal Group of Companies?",
      answer: "RiDeal Group is a consolidated ecosystem designed to meet your everyday digital and lifestyle needs. We encompass four major brands: RiDeal Digital Seva (digital marketing & growth solutions), RiDeal Mobility (convenient ride-booking), RiDeal Laundry India (professional dry cleaning & laundry), and RiDeal Refresh India (comprehensive multi-vendor hyper-local delivery platform dedicated to providing fresh, organic fruits, vegetables, and mushrooms)."
    },
    {
      question: "Can I use a single account across all RiDeal apps?",
      answer: "Yes! The RiDeal ecosystem is fully integrated. You can access ride bookings, fresh organic delivery, and laundry care using the same login credentials, and manage your payments from a unified wallet or card profile."
    },
    {
      question: "Where are RiDeal services currently available?",
      answer: "RiDeal Digital Seva provides digital marketing and branding services globally. Our consumer services—Mobility, Laundry India, and RiFresh India—are operating in major cities across India with ongoing expansions to new regions."
    },
    {
      question: "How do I partner with RiDeal as a driver, organic vendor, or farmer?",
      answer: "We welcome drivers, fleet owners, local laundromats, and organic growers, vendors, or farmers to grow with us. You can submit an inquiry through our Contact page, and our team will get in touch with you within 24 hours to begin onboarding."
    }
  ];

  useEffect(() => {
    // Fetch FAQs list
    fetch('http://localhost:5000/api/faqs')
      .then(res => {
        if (!res.ok) throw new Error('Server unreachable');
        return res.json();
      })
      .then(data => {
        if (data && data.length > 0) {
          setFaqData(data);
        } else {
          setFaqData(fallbackFaqData);
        }
      })
      .catch(() => {
        setFaqData(fallbackFaqData);
      });

    // Fetch header content
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'about' && c.section === 'faq');
        if (block && block.data) {
          setHeaderData({
            title: block.data.title || "Frequently Asked Questions",
            subtitle: block.data.subtitle || "faqs"
          });
        }
      })
      .catch(err => console.error("Error fetching FAQ header", err));
  }, []);

  return (
    <>
      <style>{`
        .daltech-faq-section {
          background-color: transparent;
          color: #1e293b;
          padding: 60px 40px 85px;
          font-family: 'Outfit', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .daltech-faq-container {
          max-width: 1300px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Top Header Styling */
        .daltech-faq-header {
          text-align: center;
          margin-bottom: 60px;
        }

        /* Small styled subtitle with brackets like mockup */
        .daltech-faq-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #16a34a; /* Theme corporate green accent */
          text-transform: uppercase;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .daltech-faq-subtitle-bracket {
          color: #16a34a;
          font-weight: 800;
          font-size: 16px;
        }

        .daltech-faq-title {
          font-size: 44px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -1px;
          margin: 0;
          line-height: 1.2;
        }

        /* Accordion List styling */
        .daltech-faq-list {
          max-width: 950px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* Individual Accordion Row */
        .daltech-faq-item {
          background-color: #ffffff; /* White card */
          border: 1px solid #e2e8f0; /* Soft slate border */
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 15px rgba(15, 23, 42, 0.04);
        }

        .daltech-faq-item:hover {
          transform: translateY(-2px);
          border-color: #16a34a; /* Highlight border on hover */
          box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
        }

        /* Active Item highlights */
        .daltech-faq-item.active {
          border-color: #16a34a;
          background-color: #ffffff;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
        }

        /* Question Header (Button wrapper) */
        .daltech-faq-trigger {
          width: 100%;
          background: none;
          border: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 30px;
          text-align: left;
          cursor: pointer;
          color: #0f172a;
          font-family: 'Outfit', sans-serif;
          transition: all 0.3s ease;
        }

        .daltech-faq-question {
          font-size: 18px;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.4;
          transition: color 0.3s ease;
        }

        .daltech-faq-item:hover .daltech-faq-question {
          color: #16a34a; /* Corporate green color on hover */
        }

        .daltech-faq-item.active .daltech-faq-question {
          color: #16a34a;
        }

        /* Arrow Box Container */
        .daltech-faq-icon-box {
          width: 44px;
          height: 44px;
          background-color: #16a34a; /* Accent corporate green matching mockup */
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .daltech-faq-item:hover .daltech-faq-icon-box {
          background-color: #15803d;
          transform: scale(1.05);
        }

        .daltech-faq-item.active .daltech-faq-icon-box {
          background-color: #16a34a;
          transform: rotate(180deg);
        }

        /* Double Chevron SVG to match mockup */
        .daltech-faq-arrow-svg {
          width: 18px;
          height: 18px;
          fill: none;
          stroke: #ffffff;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          transition: stroke 0.3s ease;
        }

        .daltech-faq-item.active .daltech-faq-arrow-svg {
          stroke: #ffffff;
        }

        /* Answer content area with dynamic expanding animation */
        .daltech-faq-content-wrapper {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .daltech-faq-content {
          padding: 0 30px 28px;
          font-size: 15px;
          line-height: 1.6;
          color: #475569; /* Muted slate text for readability */
          font-weight: 500;
          border-top: 1px solid #e2e8f0;
          padding-top: 20px;
        }

        /* Responsive scaling */
        @media (max-width: 820px) {
          .daltech-faq-section {
            padding: 40px 20px 60px;
          }
          .daltech-faq-title {
            font-size: 32px;
          }
          .daltech-faq-trigger {
            padding: 20px 24px;
          }
          .daltech-faq-question {
            font-size: 16px;
          }
          .daltech-faq-icon-box {
            width: 38px;
            height: 38px;
          }
        }
      `}</style>

      <section className="daltech-faq-section">
        <div className="daltech-faq-container">
          {/* Section Header */}
          <div className="daltech-faq-header reveal-up">
            <span className="daltech-faq-subtitle">
              <span className="daltech-faq-subtitle-bracket">&#8810;</span>
              {headerData.subtitle}
              <span className="daltech-faq-subtitle-bracket">&#8811;</span>
            </span>
            <h2 className="daltech-faq-title">{headerData.title}</h2>
          </div>

          {/* Accordion List */}
          <div className="daltech-faq-list">
            {faqData.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={index} 
                  className={`daltech-faq-item reveal-up reveal-delay-${(index % 4) + 1} ${isActive ? 'active' : ''}`}
                >
                  <button 
                    className="daltech-faq-trigger"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isActive}
                    aria-label={`Toggle FAQ: ${item.question}`}
                  >
                    <span className="daltech-faq-question">{item.question}</span>
                    <div className="daltech-faq-icon-box">
                      {/* Double Chevron down SVG to match mockup double chevron */}
                      <svg className="daltech-faq-arrow-svg" viewBox="0 0 24 24">
                        <path d="M7 13l5 5 5-5M7 7l5 5 5-5" />
                      </svg>
                    </div>
                  </button>

                  <div 
                    className="daltech-faq-content-wrapper"
                    style={{ maxHeight: isActive ? '300px' : '0px' }}
                  >
                    <div className="daltech-faq-content">
                      <p style={{ margin: 0 }}>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
