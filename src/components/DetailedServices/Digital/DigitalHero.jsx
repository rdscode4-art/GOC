import React, { useState, useEffect } from 'react';
import heroBg from '../../../assets/Hero3.jpg';

export default function DigitalHero() {
  const [heroData, setHeroData] = useState({
    subtitle: 'Digital Marketing',
    title: 'RiDeal Digital Seva'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'service-digital' && c.section === 'hero');
        if (block && block.data) {
          setHeroData({
            subtitle: block.data.subtitle || 'Digital Marketing',
            title: block.data.title || 'RiDeal Digital Seva'
          });
        }
      })
      .catch(err => console.error("Error fetching digital hero", err));
  }, []);

  return (
    <>
      <style>{`
        .rdh-section {
          position: relative;
          width: 100%;
          height: 400px;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
          display: flex;
          align-items: center;
        }
        .rdh-bg {
          position: absolute;
          inset: 0;
          background-image: url(${heroBg});
          background-size: cover;
          background-position: center;
          z-index: 1;
          transform: scale(1.04);
          transition: transform 8s ease;
        }
        .rdh-section:hover .rdh-bg { transform: scale(1); }
        .rdh-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(100deg, rgba(8,16,40,0.90) 0%, rgba(8,16,40,0.70) 60%, rgba(8,16,40,0.45) 100%);
          z-index: 2;
        }
        .rdh-accent-bar {
          position: absolute;
          left: 0; top: 0;
          width: 5px; height: 100%;
          background-color: #16a34a;
          z-index: 3;
        }
        .rdh-container {
          position: relative;
          z-index: 4;
          max-width: 1300px;
          width: 100%;
          margin: 0 auto;
          padding: 0 40px;
        }
        .rdh-subt {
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
        .rdh-subt-line {
          display: inline-block;
          width: 30px; height: 2px;
          background: #16a34a;
          border-radius: 2px;
        }
        .rdh-title {
          font-size: clamp(34px, 5vw, 60px);
          font-weight: 800;
          color: #ffffff;
          line-height: 1.05;
          letter-spacing: -1.5px;
          margin: 0 0 24px;
        }
        .rdh-crumbs {
          display: flex;
          align-items: center;
          gap: 10px;
          list-style: none;
          padding: 0; margin: 0;
        }
        .rdh-crumbs li { font-size: 14px; font-weight: 600; }
        .rdh-crumbs a { color: rgba(255,255,255,0.6); text-decoration: none; transition: color 0.25s; }
        .rdh-crumbs a:hover { color: #fff; }
        .rdh-sep { color: rgba(255,255,255,0.3); }
        .rdh-active { color: #16a34a; font-weight: 700; }
        @media(max-width:820px) {
          .rdh-section { height: 280px; }
          .rdh-container { padding: 0 20px; }
        }
      `}</style>

      <section className="rdh-section">
        <div className="rdh-bg"></div>
        <div className="rdh-overlay"></div>
        <div className="rdh-accent-bar"></div>
        <div className="rdh-container">
          <p className="rdh-subt">
            <span className="rdh-subt-line"></span>
            {heroData.subtitle}
          </p>
          <h1 className="rdh-title">{heroData.title}</h1>
          <ul className="rdh-crumbs">
            <li><a href="#home">Home</a></li>
            <li className="rdh-sep">/</li>
            <li><a href="#services">Services</a></li>
            <li className="rdh-sep">/</li>
            <li className="rdh-active">{heroData.title}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
