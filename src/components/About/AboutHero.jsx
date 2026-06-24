import React, { useState, useEffect } from 'react';

export default function AboutHero() {
  const [heroData, setHeroData] = useState({
    title: "About Our Company",
    subtitle: "Who We Are"
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'about' && c.section === 'hero');
        if (block && block.data) {
          setHeroData({
            title: block.data.title || "About Our Company",
            subtitle: block.data.subtitle || "Who We Are"
          });
        }
      })
      .catch(err => console.error("Error fetching about hero content", err));
  }, []);

  return (
    <>
      <style>{`
        .about-hero-section {
          background-color: #ffffff;
          position: relative;
          padding: 80px 40px 70px;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
          text-align: center;
          border-bottom: 1px solid #e2e8f0;
        }

        .about-hero-container {
          position: relative;
          z-index: 2;
          max-width: 1300px;
          margin: 0 auto;
        }

        .about-hero-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 16px;
          display: block;
        }

        .about-hero-title {
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 20px;
          letter-spacing: -1.5px;
          line-height: 1.1;
        }

        /* Breadcrumb styling */
        .about-hero-breadcrumbs {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .about-hero-crumb-item {
          font-size: 16px;
          font-weight: 600;
        }

        .about-hero-link {
          color: #64748b;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .about-hero-link:hover {
          color: #16a34a;
        }

        .about-hero-separator {
          color: #94a3b8;
          font-weight: 800;
        }

        .about-hero-active-crumb {
          color: #16a34a;
        }

        @media (max-width: 820px) {
          .about-hero-title {
            font-size: 36px;
          }
          .about-hero-section {
            padding: 60px 20px 50px;
          }
        }
      `}</style>

      <section className="about-hero-section">
        <div className="about-hero-container">
          <span className="about-hero-subtitle">{heroData.subtitle}</span>
          <h1 className="about-hero-title">{heroData.title}</h1>
          <ul className="about-hero-breadcrumbs">
            <li className="about-hero-crumb-item">
              <a href="#home" className="about-hero-link">Home</a>
            </li>
            <li className="about-hero-separator">/</li>
            <li className="about-hero-crumb-item about-hero-active-crumb">About Us</li>
          </ul>
        </div>
      </section>
    </>
  );
}
