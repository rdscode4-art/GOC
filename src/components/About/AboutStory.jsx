import React, { useState, useEffect } from 'react';
import storyImg from '../../assets/tech_collaboration.png'; 

export default function AboutStory() {
  const [storyData, setStoryData] = useState({
    title: "Pioneering Everyday Convenience & Digital Growth",
    subtitle: "Our Story",
    desc: "RiDeal Group of Companies was founded to bring modern, tech-driven convenience directly to consumers and businesses alike. Through our four specialized businesses—RiDeal Digital Seva, RiDeal Mobility, RiDeal Laundry India, and RiDeal Refresh India—we maintain a premium, customer-first approach. We build smart, reliable services designed to fit seamlessly into your everyday lifestyle.",
    visionTitle: "Our Vision",
    visionDesc: "To build a unified digital and logistics network that serves as India's gold standard for daily convenience and business growth.",
    missionTitle: "Our Mission",
    missionDesc: "To empower brands via Digital Seva while delivering flawless, reliable on-demand rides, fresh food, and laundry care to every doorstep."
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const storyBlock = data.find(c => c.page === 'about' && c.section === 'story');
        if (storyBlock && storyBlock.data) {
          setStoryData({
            title: storyBlock.data.title || "Pioneering Everyday Convenience & Digital Growth",
            subtitle: storyBlock.data.subtitle || "Our Story",
            desc: storyBlock.data.desc || "RiDeal Group of Companies was founded to bring modern...",
            visionTitle: storyBlock.data.visionTitle || "Our Vision",
            visionDesc: storyBlock.data.visionDesc || "To build a unified digital and logistics network...",
            missionTitle: storyBlock.data.missionTitle || "Our Mission",
            missionDesc: storyBlock.data.missionDesc || "To empower brands via Digital Seva..."
          });
        }
      })
      .catch(err => console.error("Error fetching story copy", err));
  }, []);
  return (
    <>
      <style>{`
        .about-story-section {
          background-color: transparent;
          color: #1e293b;
          padding: 70px 40px 35px;
          font-family: 'Outfit', sans-serif;
          position: relative;
        }

        .about-story-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        /* Image Column with premium glowing border */
        .about-story-media {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
        }

        .about-story-media::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px;
          pointer-events: none;
        }

        .about-story-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .about-story-media:hover .about-story-img {
          transform: scale(1.03);
        }

        /* Narrative Column */
        .about-story-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .about-story-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #16a34a; /* Theme corporate green accent */
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .about-story-title {
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.2;
          margin-bottom: 25px;
          letter-spacing: -0.8px;
        }

        .about-story-desc {
          font-size: 16px;
          line-height: 1.7;
          color: #475569;
          margin-bottom: 30px;
          font-weight: 500;
        }

        /* Cards for Vision/Mission */
        .about-story-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          width: 100%;
        }

        .about-story-card {
          background-color: #f8fafc; /* Premium clean off-white */
          border: 1px solid #e2e8f0; /* Soft slate border */
          border-radius: 8px;
          padding: 24px;
          transition: all 0.3s ease;
        }

        .about-story-card:hover {
          transform: translateY(-3px);
          border-color: #16a34a;
          box-shadow: 0 8px 25px rgba(16, 185, 129, 0.15);
        }

        .about-story-card-icon {
          width: 40px;
          height: 40px;
          background-color: rgba(16, 185, 129, 0.12);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #16a34a;
          margin-bottom: 16px;
        }

        .about-story-card-icon svg {
          width: 22px;
          height: 22px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.2;
        }

        .about-story-card-title {
          font-size: 18px;
          font-weight: 700;
          color: #0f172a; /* Dark navy text */
          margin-bottom: 8px;
        }

        .about-story-card-desc {
          font-size: 14px;
          line-height: 1.5;
          color: #475569; /* Slate grey subtext */
          margin: 0;
          font-weight: 500;
        }

        @media (max-width: 1024px) {
          .about-story-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }

        @media (max-width: 820px) {
          .about-story-section {
            padding: 50px 20px 25px;
          }
        }

        @media (max-width: 600px) {
          .about-story-title {
            font-size: 32px;
          }
          .about-story-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="about-story-section">
        <div className="about-story-container">
          {/* Media Column */}
          <div className="about-story-media reveal-left">
            <img src={storyImg} alt="Our narrative illustration" className="about-story-img" />
          </div>

          {/* Narrative Content Column */}
          <div className="about-story-content">
            <span className="about-story-subtitle reveal-up">{storyData.subtitle}</span>
            <h2 className="about-story-title reveal-left">{storyData.title}</h2>
            <p className="about-story-desc reveal-right reveal-delay-1">
              {storyData.desc}
            </p>
 
            {/* Vision and Mission Cards */}
            <div className="about-story-cards">
              <div className="about-story-card reveal-up reveal-delay-2">
                <div className="about-story-card-icon">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="22" y1="12" x2="18" y2="12" />
                    <line x1="6" y1="12" x2="2" y2="12" />
                    <line x1="12" y1="6" x2="12" y2="2" />
                    <line x1="12" y1="22" x2="12" y2="18" />
                  </svg>
                </div>
                <h3 className="about-story-card-title">{storyData.visionTitle}</h3>
                <p className="about-story-card-desc">
                  {storyData.visionDesc}
                </p>
              </div>
 
              <div className="about-story-card reveal-up reveal-delay-3">
                <div className="about-story-card-icon">
                  <svg viewBox="0 0 24 24">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </div>
                <h3 className="about-story-card-title">{storyData.missionTitle}</h3>
                <p className="about-story-card-desc">
                  {storyData.missionDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
