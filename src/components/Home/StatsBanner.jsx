import React, { useState, useEffect } from 'react';

// Custom hook to animate numbers from 0 to end
const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutExpo for smooth deceleration
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return count;
};

const StatItem = ({ end, label, suffix = '' }) => {
  const count = useCounter(end);
  return (
    <div className="stat-banner-item reveal-up">
      <div className="stat-number">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

export default function StatsBanner() {
  return (
    <>
      <style>{`
        .stats-banner-wrapper {
          background-color: #16a34a;
          padding: 12px 0;
          display: flex;
          justify-content: center;
          position: relative;
          z-index: 10;
          border-radius: 0;
          box-shadow: 0 -15px 30px rgba(15, 23, 42, 0.05);
          font-family: 'Outfit', sans-serif;
          overflow: hidden;
        }

        .stats-banner-container {
          display: flex;
          width: 100%;
          max-width: 1300px;
          margin: 0 auto;
        }

        .stats-group {
          display: flex;
          width: 100%;
          justify-content: space-evenly;
          gap: 20px;
          padding-right: 0;
        }

        .marquee-duplicate {
          display: none;
        }

        .stat-banner-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 20px;
          transition: all 0.3s ease;
          border-radius: 12px;
        }

        .stat-banner-item:hover {
          transform: translateY(-4px);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }

        .stat-number {
          font-size: 32px;
          font-weight: 800;
          color: #ffffff;
          line-height: 1;
          letter-spacing: -1px;
          transition: text-shadow 0.3s ease;
        }

        .stat-banner-item:hover .stat-number {
          text-shadow: 0 0 15px rgba(255, 255, 255, 0.5);
        }

        .stat-label {
          font-size: 13px;
          font-weight: 600;
          color: #cbd5e1;
          text-transform: uppercase;
          letter-spacing: 1px;
          transition: color 0.3s ease;
        }

        .stat-banner-item:hover .stat-label {
          color: #ffffff;
        }

        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }

        @media (max-width: 900px) {
          .stats-banner-container {
            width: max-content;
            max-width: none;
          }
          .stats-group {
            width: max-content;
            justify-content: flex-start;
            gap: 50px;
            padding-right: 50px;
            animation: scrollMarquee 20s linear infinite;
          }
          .marquee-duplicate {
            display: flex;
          }
          .stat-banner-item {
            min-width: 160px;
          }
        }

        @media (max-width: 600px) {
          .stats-group {
            gap: 30px;
            padding-right: 30px;
            animation-duration: 15s;
          }
          .stat-banner-item {
            min-width: 150px;
            padding: 8px 5px;
          }
          .stat-number {
            font-size: 26px;
          }
          .stat-label {
            font-size: 11px;
          }
        }
      `}</style>
      <section className="stats-banner-wrapper">
        <div className="stats-banner-container">
          <div className="stats-group">
            <StatItem end={100} suffix="K+" label="Active Users" />
            <StatItem end={4} suffix="+" label="Business Verticals" />
            <StatItem end={99} suffix="%" label="Client Satisfaction" />
            <StatItem end={500} suffix="+" label="Partner Network" />
          </div>
          {/* Duplicates for seamless marquee on mobile */}
          <div className="stats-group marquee-duplicate">
            <StatItem end={100} suffix="K+" label="Active Users" />
            <StatItem end={4} suffix="+" label="Business Verticals" />
            <StatItem end={99} suffix="%" label="Client Satisfaction" />
            <StatItem end={500} suffix="+" label="Partner Network" />
          </div>
          <div className="stats-group marquee-duplicate">
            <StatItem end={100} suffix="K+" label="Active Users" />
            <StatItem end={4} suffix="+" label="Business Verticals" />
            <StatItem end={99} suffix="%" label="Client Satisfaction" />
            <StatItem end={500} suffix="+" label="Partner Network" />
          </div>
          <div className="stats-group marquee-duplicate">
            <StatItem end={100} suffix="K+" label="Active Users" />
            <StatItem end={4} suffix="+" label="Business Verticals" />
            <StatItem end={99} suffix="%" label="Client Satisfaction" />
            <StatItem end={500} suffix="+" label="Partner Network" />
          </div>
        </div>
      </section>
    </>
  );
}
