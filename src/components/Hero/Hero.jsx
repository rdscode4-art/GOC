import React, { useState, useEffect } from 'react';
import heroImgDefault from '../../assets/01.png';
import heroImgMobility from '../../assets/mobility_cabs_bikes.png';
import heroImgLaundry from '../../assets/laundry_machine_iron.png';
import heroImgDigital from '../../assets/tech_collaboration.png';
import heroImgFood from '../../assets/rifresh_rice_veg_mushroom.png';
import heroImg2 from '../../assets/Hero2.jpg';
import heroImg3 from '../../assets/Hero3.jpg';

export default function Hero() {
  const [heroData, setHeroData] = useState({
    title: "One Vision.",
    highlight: "Four Businesses.",
    subtitle: "Endless Possibilities.",
    desc: "RiDeal Group brings innovation, technology, and convenience directly to your fingertips. From scaling your digital presence to daily cab bookings, modern laundry care, and premium food delivery, we power your everyday needs."
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const heroBlock = data.find(c => c.page === 'home' && c.section === 'hero');
        if (heroBlock && heroBlock.data) {
          setHeroData({
            title: heroBlock.data.title || "One Vision.",
            highlight: "Four Businesses.",
            subtitle: "Endless Possibilities.",
            desc: heroBlock.data.desc || "RiDeal Group brings innovation, technology, and convenience directly to your fingertips."
          });
        }
      })
      .catch(err => console.error("Error fetching hero copy", err));
  }, []);

  const [dynamicText, setDynamicText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  const wordsToRotate = [
    { text: "Four Businesses.", img: heroImgDefault },
    { text: "Smart Mobility.", img: heroImgMobility },
    { text: "Laundry Care.", img: heroImgLaundry },
    { text: "Digital Seva.", img: heroImgDigital },
    { text: "Food Delivery.", img: heroImgFood }
  ];

  useEffect(() => {
    const currentWord = wordsToRotate[wordIndex].text;
    const typingDelay = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && dynamicText === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && dynamicText === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % wordsToRotate.length);
      } else {
        const nextText = isDeleting
          ? currentWord.substring(0, dynamicText.length - 1)
          : currentWord.substring(0, dynamicText.length + 1);
        setDynamicText(nextText);
      }
    }, typingDelay);

    return () => clearTimeout(timeout);
  }, [dynamicText, isDeleting, wordIndex]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        .hero-premium-section {
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
          width: 100%;
          background-color: #ffffff;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: 120px 40px 60px;
          z-index: 1;
        }

        /* Ambient Mesh Gradients */
        .ambient-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(140px);
          z-index: -1;
          opacity: 0.03; /* Reduced from 0.6 to make background truly white */
          animation: floatGlow 12s infinite alternate ease-in-out;
        }
        .glow-1 {
          width: 600px;
          height: 600px;
          background: #5079F7;
          top: -10%;
          left: -10%;
        }
        .glow-2 {
          width: 500px;
          height: 500px;
          background: #8B5CF6;
          bottom: -10%;
          right: 10%;
          animation-delay: -5s;
        }
        .glow-3 {
          width: 400px;
          height: 400px;
          background: #06B6D4;
          top: 30%;
          right: -5%;
          animation-delay: -2s;
        }

        @keyframes floatGlow {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(40px, -40px) scale(1.1); }
        }

        /* Tech Grid Overlay */
        .premium-grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(to right, rgba(0, 0, 0, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          z-index: -1;
          mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
        }

        .hero-premium-container {
          max-width: 1350px;
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        /* Left Content */
        .hero-premium-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .trust-stats-pill {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          background: rgba(0, 0, 0, 0.02);
          border: 1px solid rgba(0, 0, 0, 0.05);
          backdrop-filter: blur(12px);
          padding: 8px 20px;
          border-radius: 40px;
          margin-bottom: 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #475569;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .stat-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #06B6D4;
          box-shadow: 0 0 10px #06B6D4;
        }
        .stat-dot.purple { background: #8B5CF6; box-shadow: 0 0 10px #8B5CF6; }
        .stat-dot.blue { background: #5079F7; box-shadow: 0 0 10px #5079F7; }

        .stat-divider {
          width: 1px;
          height: 14px;
          background: rgba(0, 0, 0, 0.1);
        }

        .premium-title {
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 800;
          color: #1e293b;
          line-height: 1.1;
          letter-spacing: -1.5px;
          margin-bottom: 24px;
        }

        .premium-gradient-text {
          background: linear-gradient(135deg, #5079F7 0%, #06B6D4 50%, #8B5CF6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
          filter: drop-shadow(0 0 20px rgba(80, 121, 247, 0.3));
          position: relative;
        }

        .typing-cursor {
          display: inline-block;
          width: 4px;
          height: 1.1em;
          background-color: #5079F7;
          vertical-align: middle;
          animation: blink 1s step-end infinite;
          margin-left: 4px;
          border-radius: 2px;
          -webkit-text-fill-color: #5079F7; /* override gradient transparency */
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .premium-desc {
          font-size: clamp(16px, 1.5vw, 18px);
          color: #475569;
          line-height: 1.7;
          max-width: 540px;
          margin-bottom: 40px;
        }

        .premium-actions {
          display: flex;
          gap: 20px;
          align-items: center;
        }

        .btn-premium-primary {
          background: linear-gradient(135deg, #5079F7 0%, #3b5ccc 100%);
          color: #ffffff;
          padding: 16px 36px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 25px rgba(80, 121, 247, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .btn-premium-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(80, 121, 247, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .btn-premium-secondary {
          background: rgba(0, 0, 0, 0.02);
          color: #1e293b;
          padding: 16px 36px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          border: 1px solid rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(10px);
        }

        .btn-premium-secondary:hover {
          background: rgba(0, 0, 0, 0.05);
          border-color: rgba(0, 0, 0, 0.15);
          transform: translateY(-3px);
        }

        /* Right Visual - Image Showcase */
        .hero-premium-right {
          position: relative;
          width: 100%;
          height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-image-showcase {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-img-main-wrapper {
          width: 75%;
          height: 75%;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(15, 23, 42, 0.15);
          border: 8px solid #ffffff;
          position: relative;
          z-index: 2;
          animation: floatSlow 8s infinite alternate ease-in-out;
        }

        .hero-img-main {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .hero-img-main-wrapper:hover .hero-img-main {
          transform: scale(1.05);
        }

        .hero-img-float {
          position: absolute;
          width: 220px;
          height: 260px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(15, 23, 42, 0.2);
          border: 6px solid #ffffff;
          z-index: 3;
          transition: transform 0.3s ease;
        }

        .hero-img-float:hover {
          transform: scale(1.05) translateY(-10px) !important;
          z-index: 10;
        }

        .float-top-right {
          top: 0;
          right: 0;
          animation: floatFloat 6s infinite alternate ease-in-out reverse;
        }

        .float-bottom-left {
          bottom: 20px;
          left: -20px;
          animation: floatFloat 7s infinite alternate ease-in-out;
        }

        .hero-img-secondary {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-showcase-badge {
          position: absolute;
          bottom: 60px;
          right: -30px;
          background: #ffffff;
          border-radius: 16px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 15px 35px rgba(80, 121, 247, 0.15);
          z-index: 5;
          animation: popIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 1s;
          opacity: 0;
          transform: translateY(20px);
        }

        @keyframes popIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .badge-icon {
          width: 48px;
          height: 48px;
          background: rgba(80, 121, 247, 0.1);
          color: #5079F7;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .badge-text {
          display: flex;
          flex-direction: column;
        }

        .badge-text span {
          font-size: 12px;
          color: #64748b;
          font-weight: 700;
          text-transform: uppercase;
        }

        .badge-text strong {
          font-size: 15px;
          color: #0f172a;
          font-weight: 800;
        }

        @keyframes floatSlow {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(-15px) rotate(1.5deg); }
        }

        @keyframes floatFloat {
          0% { transform: translateY(0); }
          100% { transform: translateY(-20px); }
        }

        @media (max-width: 1024px) {
          .hero-premium-section {
            padding-top: 100px;
            padding-left: 20px;
            padding-right: 20px;
          }
          .hero-premium-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-premium-left {
            align-items: center;
          }
          .premium-desc {
            margin: 0 auto 40px;
          }
          .hero-premium-right {
            margin-top: 40px;
            height: 500px;
          }
        }

        @media (max-width: 600px) {
          .premium-title {
            font-size: 38px;
          }
          .premium-actions {
            flex-direction: column;
            width: 100%;
          }
          .btn-premium-primary, .btn-premium-secondary {
            width: 100%;
            justify-content: center;
          }
          .hero-premium-right {
            height: 380px;
            margin-top: 20px;
          }
          .hero-img-main-wrapper {
            width: 90%;
            height: 90%;
            border-width: 4px;
          }
          .hero-img-float {
            width: 120px;
            height: 140px;
            border-width: 3px;
          }
          .hero-showcase-badge {
            bottom: 20px;
            right: 0;
            padding: 10px 14px;
          }
          .badge-icon {
            width: 32px;
            height: 32px;
          }
          .badge-icon svg {
            width: 18px;
            height: 18px;
          }
          .badge-text span {
            font-size: 10px;
          }
          .badge-text strong {
            font-size: 12px;
          }
        }
      `}</style>

      <section className="hero-premium-section">
        {/* Ambient Backgrounds */}
        <div className="ambient-glow glow-1"></div>
        <div className="ambient-glow glow-2"></div>
        <div className="ambient-glow glow-3"></div>
        <div className="premium-grid-overlay"></div>

        <div className="hero-premium-container">
          {/* Left Content */}
          <div className="hero-premium-left">
            <div className="trust-stats-pill">
              <div className="stat-item">
                <div className="stat-dot blue"></div>
                100K+ Users
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-dot purple"></div>
                4 Verticals
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-dot"></div>
                99.9% Uptime
              </div>
            </div>

            <h1 className="premium-title">
              {heroData.title} <br />
              <span className="premium-gradient-text">
                {dynamicText}
                <span className="typing-cursor"></span>
              </span> <br />
              {heroData.subtitle}
            </h1>

            <p className="premium-desc">
              {heroData.desc}
            </p>

            <div className="premium-actions">
              <a href="#services" className="btn-premium-primary">
                Explore Companies
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#contact" className="btn-premium-secondary">
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Visual - Image Showcase */}
          <div className="hero-premium-right reveal-right">
             <div className="hero-image-showcase">
               <div className="hero-img-main-wrapper">
                 <img src={wordsToRotate[wordIndex].img} alt="RiDeal Group Dashboard" className="hero-img-main" />
               </div>
               <div className="hero-img-float float-top-right">
                 <img src={heroImg2} alt="RiDeal Cab Service" className="hero-img-secondary" />
               </div>
               <div className="hero-img-float float-bottom-left">
                 <img src={heroImg3} alt="RiDeal Logistics" className="hero-img-secondary" />
               </div>

               {/* Decorative elements */}
               <div className="hero-showcase-badge">
                 <div className="badge-icon">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                   </svg>
                 </div>
                 <div className="badge-text">
                   <span>Premium Quality</span>
                   <strong>Integrated Solutions</strong>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>
    </>
  );
}
