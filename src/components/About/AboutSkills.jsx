import React, { useState, useEffect } from 'react';
import skillsImg from '../../assets/why_choose_us_2.png'; // Exact high quality matching corporate image asset

export default function AboutSkills() {
  const [skills, setSkills] = useState([]);

  const fallbackSkills = [
    { name: "Successful Digital Campaigns", percentage: 95 },
    { name: "On-Time Ride Booking", percentage: 98 },
    { name: "Laundry Care Accuracy", percentage: 99 },
    { name: "Food Delivery Speed", percentage: 96 }
  ];

  useEffect(() => {
    fetch('http://localhost:5000/api/skills')
      .then(res => {
        if (!res.ok) throw new Error('Unreachable');
        return res.json();
      })
      .then(data => {
        if (data && data.length > 0) {
          setSkills(data);
        } else {
          setSkills(fallbackSkills);
        }
      })
      .catch(() => {
        setSkills(fallbackSkills);
      });
  }, []);

  return (
    <>
      <style>{`
        .about-skills-section {
          background-color: transparent;
          color: #1e293b;
          padding: 45px 40px 80px;
          font-family: 'Outfit', sans-serif;
          position: relative;
        }

        .about-skills-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }

        /* Narrative & Progress Bars Column */
        .about-skills-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Subtitle with vertical green bracket bar on left exactly like mockup */
        .about-skills-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #16a34a; /* Accent corporate green */
          text-transform: uppercase;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          line-height: 1;
        }

        .about-skills-subtitle-bar {
          display: inline-block;
          width: 3.5px;
          height: 18px;
          background-color: #16a34a;
          border-radius: 2px;
        }

        .about-skills-title {
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.25;
          margin-bottom: 22px;
          letter-spacing: -0.8px;
          max-width: 500px;
        }

        .about-skills-desc {
          font-size: 16px;
          line-height: 1.7;
          color: #475569;
          margin-bottom: 40px;
          font-weight: 500;
        }

        /* Progress bars container */
        .about-skills-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .about-skill-item {
          width: 100%;
        }

        .about-skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .about-skill-name {
          font-size: 15px;
          font-weight: 700;
          color: #1e293b;
        }

        .about-skill-percent {
          font-size: 14px;
          font-weight: 700;
          color: #1e293b;
        }

        /* Progress Bar Track */
        .about-skill-track {
          width: 100%;
          height: 6px;
          background-color: rgba(15, 23, 42, 0.08);
          border-radius: 4px;
          overflow: hidden;
        }

        /* Progress Bar Fill */
        .about-skill-fill {
          height: 100%;
          background-color: #16a34a; /* Accent corporate green fill */
          border-radius: 4px;
          transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Media Column with organic blob shape and abstract background rings */
        .about-skills-media {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Top-Left spinning dashed green accent outline ring */
        .skills-blob-accent-tl {
          position: absolute;
          top: -20px;
          left: 10px;
          width: 130px;
          height: 130px;
          border: 2px dashed rgba(16, 185, 129, 0.65);
          border-radius: 50%;
          z-index: 1;
          pointer-events: none;
          animation: spin-slow 25s linear infinite;
        }

        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Bottom-Right Glowing accent blob */
        .skills-blob-accent-br {
          position: absolute;
          bottom: 10px;
          right: 15px;
          width: 320px;
          height: 320px;
          background-color: rgba(16, 185, 129, 0.05);
          border-radius: 40% 60% 70% 30% / 50% 60% 30% 60%;
          z-index: 1;
          filter: blur(10px);
        }

        /* Organic fluid blob shaped image container matching screenshot */
        .skills-blob-image-container {
          width: 100%;
          max-width: 480px;
          position: relative;
          z-index: 2;
          transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.08);
        }

        .skills-blob-image {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
          transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .skills-blob-image-container:hover {
          transform: translateY(-6px);
          box-shadow: 0 25px 50px rgba(16, 185, 129, 0.22);
        }

        .skills-blob-image-container:hover .skills-blob-image {
          transform: scale(1.06);
        }

        /* Responsive Constraints */
        @media (max-width: 1024px) {
          .about-skills-container {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          .skills-blob-image-container {
            max-width: 440px;
          }
        }

        @media (max-width: 820px) {
          .about-skills-section {
            padding: 30px 20px 60px;
          }
        }

        @media (max-width: 600px) {
          .about-skills-title {
            font-size: 32px;
          }
        }
      `}</style>

      <section className="about-skills-section">
        <div className="about-skills-container">
          {/* Narrative & Skills bars */}
          <div className="about-skills-content reveal-left">
            <span className="about-skills-subtitle">
              <span className="about-skills-subtitle-bar"></span>
              Operational Excellence
            </span>
            <h2 className="about-skills-title">Delivering High-Performance Everyday Services</h2>
            <p className="about-skills-desc">
              We monitor our performance metrics constantly to make sure every driver arrives on time, every meal is delivered hot and fresh, every garment receives premium dry-cleaning care, and every digital strategy produces measurable business growth.
            </p>

            {/* Bars List */}
            <div className="about-skills-list">
              {skills.map((skill, idx) => (
                <div key={idx} className="about-skill-item">
                  <div className="about-skill-header">
                    <span className="about-skill-name">{skill.name}</span>
                    <span className="about-skill-percent">{skill.percentage}%</span>
                  </div>
                  <div className="about-skill-track">
                    <div 
                      className="about-skill-fill" 
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Styled Blob Media Column */}
          <div className="about-skills-media reveal-right">
            {/* Top-Left green Wave Badge */}
            <div className="skills-blob-accent-tl"></div>
            {/* Bottom-Right Glow Blob */}
            <div className="skills-blob-accent-br"></div>

            {/* Organic Shaped Container */}
            <div className="skills-blob-image-container">
              <img 
                src={skillsImg} 
                alt="Professional team collaborating" 
                className="skills-blob-image" 
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
