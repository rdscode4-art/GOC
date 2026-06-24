import React from 'react';
import whyChooseUsImg from '../../assets/why_choose_us.png';
import WhyChooseUsMirrored from './WhyChooseUsMirrored.jsx';
import WorkProcess from './WorkProcess.jsx';

export default function Services() {
  const fallbackServiceItems = [
    {
      title: 'Digital Seva',
      subtitle: 'DIGITAL MARKETING',
      iconKey: 'digital'
    },
    {
      title: 'Mobility',
      subtitle: 'RIDE BOOKING',
      iconKey: 'mobility'
    },
    {
      title: 'Laundry India',
      subtitle: 'LAUNDRY & DRY-CLEAN',
      iconKey: 'laundry'
    },
    {
      title: 'RiFresh India',
      subtitle: 'ORGANIC & FRESH',
      iconKey: 'refresh'
    },
    {
      title: 'RiDeal Enterprise',
      subtitle: 'CORPORATE BRAND',
      iconKey: 'enterprise'
    }
  ];

  const [serviceItems, setServiceItems] = React.useState(fallbackServiceItems);

  React.useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.sectionId === 'services-grid');
        if (block && block.data && block.data.items) {
          setServiceItems(block.data.items);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const renderIcon = (iconKey) => {
    switch(iconKey) {
      case 'digital': return (
        <svg viewBox="0 0 24 24" className="daltech-service-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21.2 15c.9-1 1.8-2.6 1.8-4.5C23 6 18.5 2 13 2S3 6 3 10.5c0 1.9.9 3.5 1.8 4.5" />
          <path d="M12 13V22" />
          <path d="M8 18h8" />
        </svg>
      );
      case 'mobility': return (
        <svg viewBox="0 0 24 24" className="daltech-service-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="22" height="13" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="16" x2="12" y2="21" />
        </svg>
      );
      case 'laundry': return (
        <svg viewBox="0 0 24 24" className="daltech-service-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <ellipse cx="12" cy="12" rx="3" ry="3" />
        </svg>
      );
      case 'refresh': return (
        <svg viewBox="0 0 24 24" className="daltech-service-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 2 .5 8.7a7 7 0 0 1-8.5 9.3z" />
          <path d="M9 22l3-6" />
        </svg>
      );
      default: return (
        <svg viewBox="0 0 24 24" className="daltech-service-svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M9 21V9a3 3 0 0 1 6 0v12" />
        </svg>
      );
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        .daltech-services-section {
          font-family: 'Outfit', sans-serif;
          margin: 0;
          padding: 80px 40px;
          box-sizing: border-box;
          background-color: transparent;
          position: relative;
          z-index: 5;
        }

        /* Top 2-Column Header Section */
        .daltech-services-header {
          max-width: 1300px;
          margin: 0 auto 50px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 30px;
          align-items: center;
        }

        .daltech-services-header-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .daltech-services-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #16a34a; /* Theme green */
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 12px;
        }

        .daltech-services-title {
          font-size: clamp(26px, 3.2vw, 42px);
          font-weight: 800;
          line-height: 1.15;
          color: #0f172a;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: -0.5px;
        }

        .daltech-services-desc {
          font-size: clamp(14px, 1.5vw, 16px);
          color: #475569;
          line-height: 1.65;
          margin: 0;
          font-weight: 500;
        }

        /* 5-Column Grid */
        .daltech-services-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 24px;
        }

        /* Card Container styling - Dark Navy Base */
        .daltech-service-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 46px 20px;
          text-align: center;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          overflow: hidden;
        }

        /* Centered Faint Circle for Icon Background */
        .daltech-service-icon-bg {
          width: 80px;
          height: 80px;
          background-color: rgba(16, 185, 129, 0.08); /* Faint green circle background */
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 30px;
          color: #16a34a; /* Corporate theme green icon stroke */
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .daltech-service-svg {
          width: 36px;
          height: 36px;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* Card Headings Styling */
        .daltech-service-heading {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .daltech-service-main-title {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          text-transform: uppercase;
          letter-spacing: -0.2px;
        }

        .daltech-service-sub-title {
          font-size: 13px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Small bottom-left square accent revealed on hover */
        .daltech-card-bottom-accent {
          position: absolute;
          bottom: 15px;
          left: 15px;
          width: 10px;
          height: 10px;
          border-radius: 2px;
          background-color: transparent;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* Mouse Hover Transitions */
        .daltech-service-card:hover {
          background-color: #16a34a; /* Corporate theme green */
          border-color: #16a34a;
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(16, 185, 129, 0.08); /* Soft green shadow for matte look */
        }

        .daltech-service-card:hover .daltech-service-icon-bg {
          background-color: rgba(255, 255, 255, 0.15); /* Semi-translucent white circle */
          color: #ffffff; /* Icon swaps to white */
        }

        .daltech-service-card:hover .daltech-service-main-title {
          color: #ffffff; /* Text turns white */
        }

        .daltech-service-card:hover .daltech-service-sub-title {
          color: rgba(255, 255, 255, 0.8); /* Muted white text */
        }

        .daltech-service-card:hover .daltech-card-bottom-accent {
          background-color: #16a34a; /* Matte green square accent fades in */
          box-shadow: 0 0 8px rgba(16, 185, 129, 0.4);
        }

        /* Responsive Layout Grid Settings */
        @media (max-width: 1120px) {
          .daltech-services-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 820px) {
          .daltech-services-header {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 20px;
            margin-bottom: 40px;
          }
          .daltech-services-header-left {
            align-items: center;
          }
          .daltech-services-title {
            text-align: center;
          }
          .daltech-services-desc {
            max-width: 600px;
            margin: 0 auto;
          }
          .daltech-services-section {
            padding: 60px 20px;
          }
        }

        @media (max-width: 720px) {
          .daltech-services-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }

        @media (max-width: 480px) {
          .daltech-services-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .daltech-service-card {
            padding: 36px 20px;
          }
        }

        /* --- Why Choose Us Section --- */
        .daltech-whychoose-section {
          font-family: 'Outfit', sans-serif;
          background-color: transparent;
          padding: 70px 40px;
          position: relative;
          z-index: 6;
          overflow: hidden;
        }

        .daltech-whychoose-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        /* Left Side Content */
        .daltech-whychoose-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .daltech-whychoose-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .daltech-whychoose-subtitle::after {
          content: '';
          display: inline-block;
          width: 40px;
          height: 2px;
          background-color: #16a34a;
        }

        .daltech-whychoose-title {
          font-size: clamp(28px, 3.4vw, 44px);
          font-weight: 800;
          line-height: 1.15;
          color: #0f172a;
          margin: 0 0 24px 0;
          letter-spacing: -0.8px;
        }

        .daltech-whychoose-desc {
          font-size: 16px;
          color: #475569;
          line-height: 1.65;
          margin-bottom: 40px;
          font-weight: 500;
        }

        /* Feature List Items */
        .daltech-whychoose-list {
          display: flex;
          flex-direction: column;
          gap: 32px;
          width: 100%;
        }

        .daltech-whychoose-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }

         .daltech-whychoose-icon-wrapper {
          width: 54px;
          height: 54px;
          background-color: #16a34a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.08);
          position: relative;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        /* Tear/Droplet shape accent overlaying on bottom-right of icon circle */
        .daltech-whychoose-icon-wrapper::after {
          content: '';
          position: absolute;
          bottom: -2px;
          right: -2px;
          width: 16px;
          height: 16px;
          background-color: #16a34a;
          border-radius: 50% 50% 50% 0;
          transform: rotate(45deg);
        }

        .daltech-whychoose-icon-wrapper:hover {
          transform: scale(1.05) translateY(-2px);
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12);
        }

        .daltech-whychoose-icon {
          width: 24px;
          height: 24px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.2;
          z-index: 2;
        }

        .daltech-whychoose-item-content {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .daltech-whychoose-item-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.3px;
        }

        .daltech-whychoose-item-desc {
          font-size: 15px;
          color: #475569;
          line-height: 1.6;
          font-weight: 500;
        }

        /* Right Side Graphics Layout */
        .daltech-whychoose-right {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 520px;
        }

        .daltech-whychoose-graphics-container {
          position: relative;
          width: 90%;
          height: 90%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* green highlight boundary/outline */
        .whychoose-border-outline {
          position: absolute;
          top: -12px;
          left: -12px;
          width: calc(100% + 24px);
          height: calc(100% + 24px);
          border: 3px solid #16a34a;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          pointer-events: none;
          z-index: 1;
          animation: spin-slow 20s linear infinite;
        }

        /* Main Image mask shape container */
        .whychoose-image-main-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          overflow: hidden;
          z-index: 2;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.1);
        }

        .whychoose-image-main {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Zoomed Overlap circular frame */
        .whychoose-image-circle-wrapper {
          position: absolute;
          bottom: -15px;
          left: 20%;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 8px solid #ffffff;
          overflow: hidden;
          z-index: 5;
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.2);
          background-color: #ffffff;
        }

        .whychoose-image-circle-zoom {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.6);
          transform-origin: center bottom;
        }

        /* Floating Accent droplet decoration */
        .whychoose-accent-blob {
          position: absolute;
          z-index: 4;
          filter: drop-shadow(0 6px 12px rgba(15, 98, 254, 0.25));
          pointer-events: none;
        }

        .accent-blob-bottom-right {
          bottom: 20px;
          right: -20px;
          width: 80px;
          height: 80px;
        }

        .accent-blob-circle-bottom {
          bottom: -20px;
          left: 15%;
          width: 60px;
          height: 60px;
          z-index: 6;
        }

        /* Keyframes */
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Responsive Settings for Why Choose Us */
        @media (max-width: 1024px) {
          .daltech-whychoose-container {
            grid-template-columns: 1fr;
            gap: 80px;
          }

          .daltech-whychoose-left {
            align-items: center;
            text-align: center;
          }

          .daltech-whychoose-subtitle {
            align-self: center;
          }

          .daltech-whychoose-desc {
            max-width: 650px;
            margin-left: auto;
            margin-right: auto;
          }

          .daltech-whychoose-right {
            height: 460px;
            max-width: 500px;
            margin: 0 auto;
          }
        }

        @media (max-width: 820px) {
          .daltech-whychoose-section {
            padding: 60px 20px;
          }
        }

        @media (max-width: 480px) {
          .whychoose-image-circle-wrapper {
            width: 160px;
            height: 160px;
            left: 10%;
          }

          .daltech-whychoose-item {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
        }
      `}</style>

      <section className="daltech-services-section">
        {/* Double-Column Header */}
        <div className="daltech-services-header reveal-up">
          <div className="daltech-services-header-left">
            <span className="daltech-services-subtitle">Our Business Verticals</span>
            <h2 className="daltech-services-title">Unified Quality Across Four Companies</h2>
          </div>
          <p className="daltech-services-desc">
            RiDeal Group operates four innovative consumer-focused services. We provide professional digital marketing campaigns, quick daily ride booking, clean modern laundry services, and farm-fresh organic produce and mushroom deliveries.
          </p>
        </div>

        {/* 5-Column Grid Layout */}
        <div className="daltech-services-grid">
          {serviceItems.map((item, idx) => (
            <div key={idx} className={`daltech-service-card reveal-up reveal-delay-${idx + 1}`} aria-label={item.subtitle}>

              {/* Icon with faint circular background */}
              <div className="daltech-service-icon-bg">
                {renderIcon(item.iconKey)}
              </div>

              {/* Headings */}
              <div className="daltech-service-heading">
                <span className="daltech-service-main-title">{item.title}</span>
                <span className="daltech-service-sub-title">{item.subtitle}</span>
              </div>

              {/* Dynamic Bottom-Left Square revealed on hover */}
              <div className="daltech-card-bottom-accent"></div>

            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="daltech-whychoose-section">
        <div className="daltech-whychoose-container">
          {/* Left Side Content */}
          <div className="daltech-whychoose-left reveal-left">
            <span className="daltech-whychoose-subtitle">Why Choose RiDeal</span>
            <h2 className="daltech-whychoose-title">Bridging technology, quality, and daily convenience.</h2>
            <p className="daltech-whychoose-desc">
              Across all our brands, we guarantee premium execution, rapid turnaround times, and professional standards of customer satisfaction.
            </p>

            <div className="daltech-whychoose-list">
              {/* Item 1 */}
              <div className="daltech-whychoose-item">
                <div className="daltech-whychoose-icon-wrapper">
                  <svg className="daltech-whychoose-icon" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 11l2 2 4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="daltech-whychoose-item-content">
                  <span className="daltech-whychoose-item-title">Integrated Tech Ecosystem</span>
                  <span className="daltech-whychoose-item-desc">
                    Book cabs, order meals, schedule laundry pick-ups or track campaigns under one secure account.
                  </span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="daltech-whychoose-item">
                <div className="daltech-whychoose-icon-wrapper">
                  <svg className="daltech-whychoose-icon" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" fill="none" strokeWidth="2" />
                    <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="daltech-whychoose-item-content">
                  <span className="daltech-whychoose-item-title">24/7 Verified Support</span>
                  <span className="daltech-whychoose-item-desc">
                    Direct access to round-the-clock help desks for rides, order resolutions, and dry-cleaning services.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Graphics Layout */}
          <div className="daltech-whychoose-right reveal-right">
            <div className="daltech-whychoose-graphics-container">
              {/* Boundary green rotating outline */}
              <div className="whychoose-border-outline"></div>

              {/* Main Teardrop image */}
              <div className="whychoose-image-main-wrapper">
                <img src={whyChooseUsImg} alt="Creative team collaboration" className="whychoose-image-main" />
              </div>

              {/* Zoomed overlapping circular frame */}
              <div className="whychoose-image-circle-wrapper">
                <img src={whyChooseUsImg} alt="Creative team collaboration close-up" className="whychoose-image-circle-zoom" />
              </div>

              {/* Floating accent liquid blobs */}
              <svg className="whychoose-accent-blob accent-blob-bottom-right" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0 C75 0 90 25 90 55 C90 85 65 100 35 100 C5 100 0 80 0 55 C0 25 25 0 50 0 Z" fill="#16a34a" />
              </svg>

              <svg className="whychoose-accent-blob accent-blob-circle-bottom" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10 C20 30 0 60 0 80 C0 95 15 100 35 100 C65 100 100 70 100 40 C100 10 70 0 50 10 Z" fill="#16a34a" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Mirrored Why Choose Us Section */}
      <WhyChooseUsMirrored />

      {/* Work Process Section */}
      <WorkProcess />
    </>
  );
}
