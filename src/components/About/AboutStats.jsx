import React, { useState, useEffect } from 'react';
import bgImage from '../../assets/tech_collaboration.png'; // Using standard high quality corporate background asset

export default function AboutStats() {
  const [stats, setStats] = useState([]);

  const fallbackStats = [
    { value: "10", unit: "K+", label: "Rides Completed" },
    { value: "500", unit: "+", label: "Active Merchants" },
    { value: "5", unit: "K+", label: "Laundry Items Processed" },
    { value: "12", unit: "+", label: "Cities Covered" }
  ];

  useEffect(() => {
    fetch('http://localhost:5000/api/stats')
      .then(res => {
        if (!res.ok) throw new Error('Unreachable');
        return res.json();
      })
      .then(data => {
        if (data && data.length > 0) {
          setStats(data);
        } else {
          setStats(fallbackStats);
        }
      })
      .catch(() => {
        setStats(fallbackStats);
      });
  }, []);

  return (
    <>
      <style>{`
        .stats-banner-section {
          position: relative;
          background-image: 
            linear-gradient(to right, rgba(248, 250, 252, 0.95) 35%, rgba(248, 250, 252, 0.8) 60%, rgba(248, 250, 252, 0.45) 100%), 
            url(${bgImage});
          background-size: cover;
          background-position: center right;
          padding: 60px 40px 70px;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
          color: #0f172a;
          border-top: 1px solid rgba(16, 185, 129, 0.2);
          border-bottom: 1px solid rgba(16, 185, 129, 0.2);
        }

        .stats-banner-container {
          max-width: 1300px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Top Heading - clean, uppercase styled title centered */
        .stats-banner-title {
          font-size: 38px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 50px;
          letter-spacing: -0.5px;
          line-height: 1.25;
          max-width: 100%;
          text-align: center;
        }

        /* Centered row containing stats grid */
        .stats-banner-bottom-row {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        /* Horizontal statistics row centered */
        .stats-banner-grid {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 80px;
          flex-grow: 1;
          flex-wrap: wrap;
        }

        /* Stats individual Box centered */
        .stats-banner-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .stats-banner-number-wrapper {
          display: flex;
          align-items: baseline;
          margin-bottom: 6px;
          line-height: 1;
        }

        /* Big white text value */
        .stats-banner-value {
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.5px;
        }

        /* Sub/Superscript text unit styled white/green exactly like mockup */
        .stats-banner-unit {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          margin-left: 2px;
          text-transform: uppercase;
        }

        /* Small styled sub-label */
        .stats-banner-label {
          font-size: 14px;
          font-weight: 600;
          color: #94a3b8; /* Soft slate gray */
          margin: 0;
          line-height: 1.4;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .stats-banner-grid {
            gap: 40px 20px;
          }
        }

        @media (max-width: 820px) {
          .stats-banner-title {
            font-size: 30px;
            margin-bottom: 40px;
          }
          .stats-banner-section {
            padding: 50px 20px;
            background-image: 
              linear-gradient(to bottom, rgba(248, 250, 252, 0.95) 60%, rgba(248, 250, 252, 0.8) 100%), 
              url(${bgImage});
          }
          .stats-banner-bottom-row {
            flex-direction: column;
            align-items: center;
            gap: 30px;
          }
          .stats-banner-grid {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 30px 20px;
            justify-items: center;
          }
        }

        @media (max-width: 480px) {
          .stats-banner-grid {
            grid-template-columns: 1fr;
            gap: 25px;
          }
        }
      `}</style>

      <section className="stats-banner-section">
        <div className="stats-banner-container">
          {/* Header Title */}
          <h2 className="stats-banner-title">Milestones that Define Our Impact</h2>

          {/* Bottom Controls & Metrics Row */}
          <div className="stats-banner-bottom-row">
            {/* Statistics details */}
            <div className="stats-banner-grid">
              {stats.map((stat, idx) => (
                <div key={idx} className="stats-banner-box">
                  <div className="stats-banner-number-wrapper">
                    <span className="stats-banner-value">{stat.value}</span>
                    <span className="stats-banner-unit">{stat.unit}</span>
                  </div>
                  <h3 className="stats-banner-label">{stat.label}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
