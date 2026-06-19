import React from 'react';

export default function HomeCTA() {
  return (
    <>
      <style>{`
        .home-cta-section {
          padding: 80px 40px 100px;
          background-color: #ffffff;
          font-family: 'Outfit', sans-serif;
          position: relative;
          z-index: 5;
        }

        .home-cta-container {
          max-width: 1200px;
          margin: 0 auto;
          background: linear-gradient(135deg, #0c3875 0%, #5079F7 100%);
          border-radius: 32px;
          padding: 80px 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 40px 80px rgba(80, 121, 247, 0.2);
        }

        .cta-bg-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%);
          top: -200px;
          right: -200px;
          border-radius: 50%;
          pointer-events: none;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .home-cta-title {
          font-size: clamp(32px, 4vw, 56px);
          font-weight: 800;
          color: #ffffff;
          margin: 0;
          letter-spacing: -1px;
          line-height: 1.1;
        }

        .home-cta-desc {
          font-size: clamp(16px, 1.5vw, 18px);
          color: rgba(255, 255, 255, 0.9);
          max-width: 600px;
          margin: 0;
          line-height: 1.6;
          font-weight: 400;
        }

        .home-cta-buttons {
          display: flex;
          gap: 20px;
          margin-top: 20px;
        }

        .btn-cta-primary {
          background-color: #ffffff;
          color: #0c3875;
          padding: 18px 40px;
          border-radius: 100px;
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .btn-cta-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        }

        .btn-cta-secondary {
          background-color: transparent;
          color: #ffffff;
          padding: 18px 40px;
          border-radius: 100px;
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .btn-cta-secondary:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: #ffffff;
        }

        @media (max-width: 600px) {
          .home-cta-container {
            padding: 50px 20px;
            border-radius: 24px;
          }
          .home-cta-buttons {
            flex-direction: column;
            width: 100%;
          }
          .btn-cta-primary, .btn-cta-secondary {
            width: 100%;
          }
        }
      `}</style>
      <section className="home-cta-section reveal-up">
        <div className="home-cta-container">
          <div className="cta-bg-glow"></div>
          <div className="cta-content">
            <h2 className="home-cta-title">Ready to Transform Your Daily Needs?</h2>
            <p className="home-cta-desc">Join thousands of satisfied users who trust the RiDeal Group ecosystem for their digital, mobility, laundry, and fresh food requirements.</p>
            <div className="home-cta-buttons">
              <a href="#contact" className="btn-cta-primary">Get Started Now</a>
              <a href="#about" className="btn-cta-secondary">Learn More</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
