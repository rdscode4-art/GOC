import React from 'react';
import bgImage from '../../assets/tech_collaboration.png'; // High quality corporate team asset already bundled

export default function AboutCTA() {
  return (
    <>
      <style>{`
        .about-cta-section {
          position: relative;
          background-image: 
            linear-gradient(rgba(16, 185, 129, 0.92), rgba(16, 185, 129, 0.92)), 
            url(${bgImage});
          background-size: cover;
          background-position: center;
          background-attachment: fixed; /* Parallax effect for a high-end visual experience */
          padding: 70px 40px;
          text-align: center;
          color: #ffffff;
          font-family: 'Outfit', sans-serif;
          overflow: hidden;
        }

        .about-cta-container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Subtitle - uppercase styled */
        .about-cta-subtitle {
          font-size: 16px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.9);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 20px;
          display: inline-block;
        }

        /* Large bold main heading */
        .about-cta-title {
          font-size: 46px;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.2;
          margin-bottom: 40px;
          letter-spacing: -1px;
        }

        /* Dark centered contact button matching mockup exactly */
        .about-cta-btn {
          display: inline-block;
          background-color: #0c1524; /* Deep dark navy/black background matching screenshot */
          color: #ffffff;
          font-size: 16px;
          font-weight: 700;
          padding: 16px 36px;
          border-radius: 6px;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 8px 25px rgba(12, 21, 36, 0.3);
          border: 1px solid #0c1524;
          cursor: pointer;
        }

        .about-cta-btn:hover {
          background-color: #ffffff; /* Fills white on hover for premium contrast */
          color: #16a34a; /* Changes text to theme corporate green */
          border-color: #ffffff;
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(255, 255, 255, 0.25);
        }

        .about-cta-btn:active {
          transform: translateY(-1px);
        }

        @media (max-width: 820px) {
          .about-cta-title {
            font-size: 32px;
          }
          .about-cta-section {
            padding: 50px 20px;
            background-attachment: scroll; /* Fallback scroll for tablets/mobile performance */
          }
        }
      `}</style>

      <section className="about-cta-section">
        <div className="about-cta-container">
          {/* Subtitle */}
          <span className="about-cta-subtitle">We are here to answer your questions 24/7</span>
          
          {/* Main Title */}
          <h2 className="about-cta-title">Need for it solution services</h2>

          {/* Centered Button */}
          <a href="#contact" className="about-cta-btn">
            Contact With Us
          </a>
        </div>
      </section>
    </>
  );
}
