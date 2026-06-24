import React from 'react';

export default function WhyChooseUsMirrored() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        /* --- Mirrored Why Choose Us Section --- */
        .daltech-mirrored-section {
          font-family: 'Outfit', sans-serif;
          background-color: transparent;
          padding: 70px 40px;
          position: relative;
          z-index: 6;
          overflow: hidden;
          border-top: 1px solid rgba(212,175,55,0.15);
        }

        .daltech-mirrored-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        /* Left Side Graphics Layout */
        .daltech-mirrored-left {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 520px;
        }

        .daltech-mirrored-graphics-container {
          position: relative;
          width: 90%;
          height: 90%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* green rotating outline */
        .mirrored-border-outline {
          position: absolute;
          top: -12px;
          left: -12px;
          width: calc(100% + 24px);
          height: calc(100% + 24px);
          border: 3px solid #16a34a;
          border-radius: 70% 30% 30% 70% / 30% 70% 70% 30%; /* Mirrored teardrop shape */
          pointer-events: none;
          z-index: 1;
          animation: spin-slow-reverse 20s linear infinite;
        }

        /* Main Image mask shape container */
        .mirrored-image-main-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 70% 30% 30% 70% / 30% 70% 70% 30%; /* Mirrored shape */
          overflow: hidden;
          z-index: 2;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.1);
        }

        .mirrored-image-main {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Zoomed Overlap circular frame positioned on bottom-right of image on left side */
        .mirrored-image-circle-wrapper {
          position: absolute;
          bottom: -15px;
          right: 15%;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 8px solid #ffffff;
          overflow: hidden;
          z-index: 5;
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.2);
          background-color: #ffffff;
        }

        .mirrored-image-circle-zoom {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.6);
          transform-origin: center center;
        }

        /* Floating Accent droplet decoration */
        .mirrored-accent-blob {
          position: absolute;
          z-index: 4;
          filter: drop-shadow(0 6px 12px rgba(16, 185, 129, 0.25));
          pointer-events: none;
        }

        .mirrored-blob-bottom-left {
          bottom: 20px;
          left: -20px;
          width: 80px;
          height: 80px;
        }

        .mirrored-blob-circle-bottom-right {
          bottom: -20px;
          right: 10%;
          width: 60px;
          height: 60px;
          z-index: 6;
        }

        /* Right Side Content */
        .daltech-mirrored-right {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .daltech-mirrored-subtitle {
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

        .daltech-mirrored-subtitle::after {
          content: '';
          display: inline-block;
          width: 40px;
          height: 2px;
          background-color: #16a34a;
        }

        .daltech-mirrored-title {
          font-size: clamp(28px, 3.4vw, 44px);
          font-weight: 800;
          line-height: 1.15;
          color: #0f172a;
          margin: 0 0 24px 0;
          letter-spacing: -0.8px;
        }

        .daltech-mirrored-desc {
          font-size: 16px;
          color: #475569;
          line-height: 1.65;
          margin-bottom: 40px;
          font-weight: 500;
        }

        /* Feature List Items */
        .daltech-mirrored-list {
          display: flex;
          flex-direction: column;
          gap: 32px;
          width: 100%;
        }

        .daltech-mirrored-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }

        .daltech-mirrored-icon-wrapper {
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
        .daltech-mirrored-icon-wrapper::after {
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

        .daltech-mirrored-icon-wrapper:hover {
          transform: scale(1.05) translateY(-2px);
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12);
        }

        .daltech-mirrored-icon {
          width: 24px;
          height: 24px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.2;
          z-index: 2;
        }

        .daltech-mirrored-item-content {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .daltech-mirrored-item-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.3px;
        }

        .daltech-mirrored-item-desc {
          font-size: 15px;
          color: #475569;
          line-height: 1.6;
          font-weight: 500;
        }

        /* Keyframes */
        @keyframes spin-slow-reverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }

        /* Responsive Settings for Mirrored Section */
        @media (max-width: 1024px) {
          .daltech-mirrored-container {
            grid-template-columns: 1fr;
            gap: 80px;
          }

          .daltech-mirrored-right {
            align-items: center;
            text-align: center;
          }

          .daltech-mirrored-subtitle {
            align-self: center;
          }

          .daltech-mirrored-desc {
            max-width: 650px;
            margin-left: auto;
            margin-right: auto;
          }

          .daltech-mirrored-left {
            height: 460px;
            max-width: 500px;
            margin: 0 auto;
            grid-row: 2; /* Move graphic below content on stacked tablet layouts */
          }
        }

        @media (max-width: 820px) {
          .daltech-mirrored-section {
            padding: 60px 20px;
          }
        }

        @media (max-width: 480px) {
          .mirrored-image-circle-wrapper {
            width: 160px;
            height: 160px;
            right: 5%;
          }

          .daltech-mirrored-item {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
        }
      `}</style>

      <section className="daltech-mirrored-section">
        <div className="daltech-mirrored-container">
          {/* Left Side Graphics Layout */}
          <div className="daltech-mirrored-left">
            <div className="daltech-mirrored-graphics-container">
              {/* Boundary green rotating outline */}
              <div className="mirrored-border-outline"></div>

              {/* Main Teardrop image */}
              <div className="mirrored-image-main-wrapper">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="Diverse technology team collaboration" className="mirrored-image-main" />
              </div>

              {/* Zoomed overlapping circular frame */}
              <div className="mirrored-image-circle-wrapper">
                <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80" alt="Diverse technology team close-up" className="mirrored-image-circle-zoom" />
              </div>

              {/* Floating accent liquid blobs */}
              <svg className="mirrored-accent-blob mirrored-blob-bottom-left" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0 C75 0 90 25 90 55 C90 85 65 100 35 100 C5 100 0 80 0 55 C0 25 25 0 50 0 Z" fill="#16a34a" />
              </svg>

              <svg className="mirrored-accent-blob mirrored-blob-circle-bottom-right" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10 C20 30 0 60 0 80 C0 95 15 100 35 100 C65 100 100 70 100 40 C100 10 70 0 50 10 Z" fill="#16a34a" />
              </svg>
            </div>
          </div>

          {/* Right Side Content */}
          <div className="daltech-mirrored-right">
            <span className="daltech-mirrored-subtitle">Our Core Strengths</span>
            <h2 className="daltech-mirrored-title">Why Customers Trust the RiDeal Ecosystem</h2>
            <p className="daltech-mirrored-desc">
              At RiDeal Group, we merge cutting-edge technology with everyday convenience. Whether booking a ride, delivering fresh organic produce and mushrooms, managing your digital growth, or arranging dry cleaning, we provide a unified experience focused on reliability and speed.
            </p>

            <div className="daltech-mirrored-list">
              {/* Item 1 */}
              <div className="daltech-mirrored-item">
                <div className="daltech-mirrored-icon-wrapper">
                  <svg className="daltech-mirrored-icon" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="daltech-mirrored-item-content">
                  <span className="daltech-mirrored-item-title">Unified Ecosystem Integration</span>
                  <span className="daltech-mirrored-item-desc">
                    Access ride booking, fresh organic delivery, and smart laundry services with a single account and secure, hassle-free payment options.
                  </span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="daltech-mirrored-item">
                <div className="daltech-mirrored-icon-wrapper">
                  <svg className="daltech-mirrored-icon" viewBox="0 0 24 24">
                    <path d="M18 10h-1.26A5 5 0 0 0 7.5 10H7a5 5 0 0 0 0 10h11a4 4 0 0 0 0-8z" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="daltech-mirrored-item-content">
                  <span className="daltech-mirrored-item-title">RiDeal Digital Seva Growth</span>
                  <span className="daltech-mirrored-item-desc">
                    Scale your enterprise with performance-driven marketing campaigns, social branding, and premium digital solutions designed for modern growth.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
