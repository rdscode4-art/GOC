import React, { useState, useEffect } from 'react';

export default function AboutTeam() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [headerData, setHeaderData] = useState({
    title: "Meet Our Executive Team",
    subtitle: "our leaders",
    desc: "We are assembling a dream team of industry leaders, tech visionaries, and creative innovators to build the future of the RiDeal ecosystem."
  });

  const fallbackTeamData = [
    {
      name: "Sarah Jenkins",
      role: "Chief Executive Officer",
      initials: "SJ",
      linkedin: "#linkedin",
      twitter: "#twitter"
    },
    {
      name: "Alex Rivera",
      role: "VP of Engineering",
      initials: "AR",
      linkedin: "#linkedin",
      twitter: "#twitter"
    },
    {
      name: "Emma Chen",
      role: "Head of Cloud Architecture",
      initials: "EC",
      linkedin: "#linkedin",
      twitter: "#twitter"
    }
  ];

  useEffect(() => {
    // Fetch Team Members
    fetch('http://localhost:5000/api/teammembers')
      .then(res => {
        if (!res.ok) throw new Error('Server unreachable');
        return res.json();
      })
      .then(data => {
        if (data && data.length > 0) {
          setTeamMembers(data);
        } else {
          setTeamMembers(fallbackTeamData);
        }
      })
      .catch(() => {
        setTeamMembers(fallbackTeamData);
      });

    // Fetch Section Header
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.page === 'team' && c.section === 'hero');
        if (block && block.data) {
          setHeaderData({
            title: block.data.title || "Meet Our Executive Team",
            subtitle: block.data.subtitle || "our leaders",
            desc: block.data.desc || ""
          });
        }
      })
      .catch(err => console.error("Error fetching team header", err));
  }, []);

  return (
    <>
      <style>{`
        .about-team-section {
          background-color: transparent;
          color: #1e293b;
          padding: 60px 40px 85px;
          font-family: 'Outfit', sans-serif;
          position: relative;
        }

        .about-team-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        .about-team-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .about-team-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #16a34a; /* Accent corporate green */
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 15px;
          display: inline-block;
        }

        .about-team-title {
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -1px;
          margin: 0;
          line-height: 1.2;
        }

        /* Responsive Grid of Cards */
        .about-team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        /* Card wrapper */
        .about-team-card {
          background-color: #ffffff; /* Pure white card background */
          border: 1px solid #e2e8f0; /* Soft slate border */
          border-radius: 12px;
          padding: 40px 30px;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(15, 23, 42, 0.03);
        }

        .about-team-card:hover {
          transform: translateY(-5px);
          border-color: #16a34a;
          box-shadow: 0 15px 35px rgba(16, 185, 129, 0.15);
        }

        /* Glowing highlight mesh in card on hover */
        .about-team-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 60%);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .about-team-card:hover::before {
          opacity: 1;
        }

        /* Monogram Avatar badge placeholder to avoid external image reliance */
        .about-team-avatar {
          width: 90px;
          height: 90px;
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          color: #ffffff;
          font-size: 28px;
          font-weight: 800;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
          border: 4px solid #ffffff;
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.25);
          position: relative;
          z-index: 2;
          transition: transform 0.4s ease;
        }

        .about-team-card:hover .about-team-avatar {
          transform: scale(1.08) rotate(5deg);
        }

        .about-team-name {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a; /* Dark navy text */
          margin-bottom: 6px;
          position: relative;
          z-index: 2;
        }

        .about-team-role {
          font-size: 14px;
          font-weight: 600;
          color: #64748b; /* Slate subtext */
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 24px;
          position: relative;
          z-index: 2;
        }

        /* SVG Social profile buttons */
        .about-team-socials {
          display: flex;
          justify-content: center;
          gap: 12px;
          position: relative;
          z-index: 2;
        }

        .about-team-social-btn {
          width: 36px;
          height: 36px;
          background-color: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .about-team-social-btn:hover {
          background-color: #16a34a;
          border-color: #16a34a;
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        .about-team-social-icon {
          width: 16px;
          height: 16px;
          fill: currentColor;
        }

        @media (max-width: 900px) {
          .about-team-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            max-width: 450px;
            margin: 0 auto;
          }
        }

        .about-team-coming-soon {
          background-color: #ffffff;
          border: 1px dashed #cbd5e1;
          border-radius: 12px;
          padding: 80px 20px;
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          box-shadow: 0 4px 15px rgba(15, 23, 42, 0.02);
        }

        .coming-soon-icon {
          width: 64px;
          height: 64px;
          background: rgba(16, 185, 129, 0.08);
          color: #16a34a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        .coming-soon-icon svg {
          width: 32px;
          height: 32px;
        }

        .about-team-coming-soon h3 {
          font-size: 24px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 12px;
        }

        .about-team-coming-soon p {
          font-size: 16px;
          color: #64748b;
          line-height: 1.6;
        }

        @media (max-width: 600px) {
          .about-team-section {
            padding: 40px 20px 60px;
          }
          .about-team-title {
            font-size: 32px;
          }
        }
      `}</style>

      <section className="about-team-section">
        <div className="about-team-container">
          {/* Section Header */}
          <div className="about-team-header reveal-up">
            <span className="about-team-subtitle">{headerData.subtitle}</span>
            <h2 className="about-team-title">{headerData.title}</h2>
            {headerData.desc && (
              <p style={{ color: '#64748b', fontSize: '16px', marginTop: '12px', maxWidth: '650px', marginLeft: 'auto', marginRight: 'auto', fontWeight: 500, lineHeight: 1.6 }}>
                {headerData.desc}
              </p>
            )}
          </div>

          {/* Coming Soon State */}
          <div className="about-team-coming-soon reveal-up reveal-delay-1">
            <div className="coming-soon-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3>Something big is brewing</h3>
            <p>Our team profiles are currently being updated. Check back soon to meet the visionaries behind RiDeal Group.</p>
          </div>
        </div>
      </section>
    </>
  );
}
