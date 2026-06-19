import React, { useState, useEffect } from 'react';

export default function ContactHero() {
  const [heroData, setHeroData] = useState({
    title: "Contact Us",
    subtitle: "Get In Touch"
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'contact' && c.section === 'hero');
        if (block && block.data) {
          setHeroData({
            title: block.data.title || "Contact Us",
            subtitle: block.data.subtitle || "Get In Touch"
          });
        }
      })
      .catch(err => console.error("Error fetching contact hero content", err));
  }, []);

  return (
    <>
      <style>{`
        .contact-hero-section {
          background-color: #ffffff;
          position: relative;
          padding: 80px 40px 70px;
          font-family: 'Outfit', sans-serif;
          text-align: center;
          border-bottom: 1px solid #e2e8f0;
        }

        .contact-hero-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        .contact-hero-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #5079F7;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 16px;
          display: block;
        }

        .contact-hero-title {
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 20px;
          letter-spacing: -1.5px;
          line-height: 1.1;
        }

        .contact-hero-breadcrumbs {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .contact-hero-crumb-item {
          font-size: 16px;
          font-weight: 600;
        }

        .contact-hero-link {
          color: #64748b;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .contact-hero-link:hover {
          color: #5079F7;
        }

        .contact-hero-separator {
          color: #94a3b8;
          font-weight: 800;
        }

        .contact-hero-active-crumb {
          color: #5079F7;
        }

        @media (max-width: 820px) {
          .contact-hero-section {
            padding: 60px 20px 50px;
          }
          .contact-hero-title {
            font-size: 36px;
          }
        }
      `}</style>

      <section className="contact-hero-section">
        <div className="contact-hero-container">
          <span className="contact-hero-subtitle">{heroData.subtitle}</span>
          <h1 className="contact-hero-title">{heroData.title}</h1>
          <ul className="contact-hero-breadcrumbs">
            <li className="contact-hero-crumb-item">
              <a href="#home" className="contact-hero-link">Home</a>
            </li>
            <li className="contact-hero-separator">/</li>
            <li className="contact-hero-crumb-item contact-hero-active-crumb">Contact Us</li>
          </ul>
        </div>
      </section>
    </>
  );
}
