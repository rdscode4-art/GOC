import React, { useState, useEffect } from 'react';
import heroBg from '../../../assets/Hero3.jpg';

export default function LaundaryHero() {
  const [heroData, setHeroData] = useState({
    subtitle: 'Professional Care',
    title: 'RiDeal Laundry India'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-laundary' && c.section === 'hero');
        if (block && block.data) {
          setHeroData({
            subtitle: block.data.subtitle || 'Professional Care',
            title: block.data.title || 'RiDeal Laundry India'
          });
        }
      })
      .catch(err => console.error("Error fetching laundry hero", err));
  }, []);

  return (
    <>
      <style>{`
        .rlh-section {
          position: relative;
          width: 100%;
          height: 400px;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
          display: flex;
          align-items: center;
        }
        .rlh-bg {
          position: absolute;
          inset: 0;
          background-image: url(${heroBg});
          background-size: cover;
          background-position: center;
          z-index: 1;
          transform: scale(1.04);
          transition: transform 8s ease;
        }
        .rlh-section:hover .rlh-bg { transform: scale(1); }
        .rlh-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(100deg, rgba(8,16,40,0.90) 0%, rgba(8,16,40,0.70) 60%, rgba(8,16,40,0.45) 100%);
          z-index: 2;
        }
        .rlh-accent-bar {
          position: absolute;
          left: 0; top: 0;
          width: 5px; height: 100%;
          background-color: #16a34a;
          z-index: 3;
        }
        .rlh-container {
          position: relative;
          z-index: 4;
          max-width: 1300px;
          width: 100%;
          margin: 0 auto;
          padding: 0 40px;
        }
        .rlh-subt {
          font-size: 13px;
          font-weight: 700;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 3px;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .rlh-subt-line {
          display: inline-block;
          width: 30px; height: 2px;
          background: #16a34a;
          border-radius: 2px;
        }
        .rlh-title {
          font-size: clamp(34px, 5vw, 60px);
          font-weight: 800;
          color: #ffffff;
          line-height: 1.05;
          letter-spacing: -1.5px;
          margin: 0 0 24px;
        }
        .rlh-crumbs {
          display: flex;
          align-items: center;
          gap: 10px;
          list-style: none;
          padding: 0; margin: 0;
        }
        .rlh-crumbs li { font-size: 14px; font-weight: 600; }
        .rlh-crumbs a { color: rgba(255,255,255,0.6); text-decoration: none; transition: color 0.25s; }
        .rlh-crumbs a:hover { color: #fff; }
        .rlh-sep { color: rgba(255,255,255,0.3); }
        .rlh-active { color: #16a34a; font-weight: 700; }
        @media(max-width:820px) {
          .rlh-section { height: 280px; }
          .rlh-container { padding: 0 20px; }
        }
      `}</style>

      <section className="rlh-section">
        <div className="rlh-bg"></div>
        <div className="rlh-overlay"></div>
        <div className="rlh-accent-bar"></div>
        <div className="rlh-container">
          <p className="rlh-subt">
            <span className="rlh-subt-line"></span>
            {heroData.subtitle}
          </p>
          <h1 className="rlh-title">{heroData.title}</h1>
          <ul className="rlh-crumbs">
            <li><a href="#home">Home</a></li>
            <li className="rlh-sep">/</li>
            <li><a href="#services">Services</a></li>
            <li className="rlh-sep">/</li>
            <li className="rlh-active">{heroData.title}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
