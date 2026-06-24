import React from 'react';

export default function ComingSoon() {
  return (
    <>
      <style>{`
        .daltech-coming-soon-section {
          background-color: #f8fafc;
          padding: 120px 40px;
          font-family: 'Outfit', sans-serif;
          position: relative;
          overflow: hidden;
          text-align: center;
          min-height: calc(100vh - 180px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .daltech-coming-soon-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Section Header */
        .daltech-coming-soon-header {
          max-width: 800px;
          margin: 0 auto 50px;
        }

        .daltech-coming-soon-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .daltech-coming-soon-subtitle-bracket {
          color: #16a34a;
          font-weight: 800;
          font-size: 16px;
        }

        .daltech-coming-soon-title {
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -1.5px;
          margin: 0 0 20px 0;
          text-transform: uppercase;
          line-height: 1.15;
        }

        .daltech-coming-soon-desc {
          font-size: 18px;
          color: #475569;
          max-width: 650px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 500;
        }

        /* Coming Soon Banner & Grid Container */
        .daltech-coming-soon-content {
          margin-top: 40px;
          position: relative;
        }

        /* Floating background glow */
        .daltech-coming-soon-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(255, 255, 255, 0) 70%);
          pointer-events: none;
          z-index: 1;
        }

        /* Grid of Placeholders */
        .daltech-coming-soon-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          position: relative;
          z-index: 2;
          margin-bottom: 50px;
        }

        @media (max-width: 950px) {
          .daltech-coming-soon-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 650px) {
          .daltech-coming-soon-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Card Base with Glassmorphism and Blur */
        .daltech-coming-soon-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(226, 232, 240, 0.8);
          border-radius: 16px;
          padding: 35px 25px;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.03);
        }

        .daltech-coming-soon-card:hover {
          transform: translateY(-8px);
          border-color: #16a34a;
          box-shadow: 0 20px 40px rgba(16, 185, 129, 0.1);
        }

        /* Avatar Container with Blur */
        .daltech-coming-soon-avatar-wrapper {
          position: relative;
          width: 130px;
          height: 130px;
          margin: 0 auto 25px;
          border-radius: 50%;
          padding: 4px;
          background: linear-gradient(135deg, #16a34a, #86efac);
        }

        .daltech-coming-soon-avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #e2e8f0;
          overflow: hidden;
          filter: blur(8px);
          opacity: 0.7;
          transition: transform 0.4s ease;
        }

        .daltech-coming-soon-card:hover .daltech-coming-soon-avatar {
          transform: scale(1.1);
        }

        .daltech-coming-soon-avatar svg {
          width: 100%;
          height: 100%;
          fill: #94a3b8;
        }

        /* Floating Coming Soon Badge over Avatar */
        .daltech-coming-soon-avatar-badge {
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          background-color: #16a34a;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 4px 12px;
          border-radius: 20px;
          box-shadow: 0 4px 10px rgba(16, 185, 129, 0.3);
          white-space: nowrap;
        }

        /* Card details with placeholder gradients */
        .daltech-coming-soon-name {
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .daltech-coming-soon-role {
          font-size: 14px;
          font-weight: 600;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 20px;
        }

        /* Placeholder text lines */
        .daltech-coming-soon-placeholder-line {
          height: 10px;
          background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
          background-size: 200% 100%;
          animation: skeleton-load 1.8s infinite;
          border-radius: 4px;
          margin: 0 auto 10px;
        }

        .daltech-coming-soon-placeholder-line.long {
          width: 85%;
        }

        .daltech-coming-soon-placeholder-line.short {
          width: 60%;
          margin-bottom: 0;
        }

        /* Coming Soon Central Overlay / Indicator */
        .daltech-coming-soon-status-banner {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #ffffff;
          padding: 12px 28px;
          border-radius: 30px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.05);
          position: relative;
          z-index: 3;
        }

        .daltech-coming-soon-status-dot {
          width: 10px;
          height: 10px;
          background-color: #16a34a;
          border-radius: 50%;
          position: relative;
        }

        .daltech-coming-soon-status-dot::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: #16a34a;
          border-radius: 50%;
          animation: pulse-dot 1.8s infinite ease-in-out;
        }

        .daltech-coming-soon-status-text {
          font-size: 15px;
          font-weight: 700;
          color: #334155;
          letter-spacing: 0.5px;
        }

        /* Animations */
        @keyframes skeleton-load {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        @keyframes pulse-dot {
          0% {
            transform: scale(0.95);
            opacity: 0.8;
          }
          50% {
            transform: scale(2.2);
            opacity: 0;
          }
          100% {
            transform: scale(0.95);
            opacity: 0;
          }
        }

        /* CSS-only Fade In Up entry animations */
        @keyframes pageFadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cs-animate {
          opacity: 0;
          animation: pageFadeInUp 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        .cs-delay-1 { animation-delay: 0.1s; }
        .cs-delay-2 { animation-delay: 0.2s; }
        .cs-delay-3 { animation-delay: 0.3s; }

        /* Responsive */
        @media (max-width: 820px) {
          .daltech-coming-soon-section {
            padding: 80px 20px;
          }
          .daltech-coming-soon-title {
            font-size: 32px;
          }
          .daltech-coming-soon-desc {
            font-size: 16px;
          }
          .daltech-coming-soon-grid {
            gap: 20px;
          }
        }
      `}</style>

      <section className="daltech-coming-soon-section">
        <div className="daltech-coming-soon-glow"></div>
        <div className="daltech-coming-soon-container">
          
          {/* Header */}
          <div className="daltech-coming-soon-header cs-animate">
            <span className="daltech-coming-soon-subtitle">
              <span className="daltech-coming-soon-subtitle-bracket">&#8810;</span>
              executive team
              <span className="daltech-coming-soon-subtitle-bracket">&#8811;</span>
            </span>
            <h2 className="daltech-coming-soon-title">Meet Our Team</h2>
            <p className="daltech-coming-soon-desc">
              We are assembling a dream team of industry leaders, tech visionaries, and creative innovators to build the future of the RiDeal ecosystem.
            </p>
          </div>

          {/* Grid */}
          <div className="daltech-coming-soon-content">
            <div className="daltech-coming-soon-grid">
              
              {/* Member 1 */}
              <div className="daltech-coming-soon-card cs-animate cs-delay-1">
                <div className="daltech-coming-soon-avatar-wrapper">
                  <div className="daltech-coming-soon-avatar">
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="50" fill="#94a3b8" />
                      <circle cx="50" cy="40" r="20" fill="#ffffff" />
                      <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
                    </svg>
                  </div>
                  <div className="daltech-coming-soon-avatar-badge">Revealing Soon</div>
                </div>
                <h3 className="daltech-coming-soon-name">Co-Founder &amp; CEO</h3>
                <div className="daltech-coming-soon-role">Leadership</div>
                <div className="daltech-coming-soon-placeholder-line long"></div>
                <div className="daltech-coming-soon-placeholder-line short"></div>
              </div>

              {/* Member 2 */}
              <div className="daltech-coming-soon-card cs-animate cs-delay-2">
                <div className="daltech-coming-soon-avatar-wrapper">
                  <div className="daltech-coming-soon-avatar">
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="50" fill="#94a3b8" />
                      <circle cx="50" cy="40" r="20" fill="#ffffff" />
                      <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
                    </svg>
                  </div>
                  <div className="daltech-coming-soon-avatar-badge">Revealing Soon</div>
                </div>
                <h3 className="daltech-coming-soon-name">Chief Technology Officer</h3>
                <div className="daltech-coming-soon-role">Technology</div>
                <div className="daltech-coming-soon-placeholder-line long"></div>
                <div className="daltech-coming-soon-placeholder-line short"></div>
              </div>

              {/* Member 3 */}
              <div className="daltech-coming-soon-card cs-animate cs-delay-3">
                <div className="daltech-coming-soon-avatar-wrapper">
                  <div className="daltech-coming-soon-avatar">
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="50" fill="#94a3b8" />
                      <circle cx="50" cy="40" r="20" fill="#ffffff" />
                      <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
                    </svg>
                  </div>
                  <div className="daltech-coming-soon-avatar-badge">Revealing Soon</div>
                </div>
                <h3 className="daltech-coming-soon-name">Lead Product Designer</h3>
                <div className="daltech-coming-soon-role">Design &amp; UX</div>
                <div className="daltech-coming-soon-placeholder-line long"></div>
                <div className="daltech-coming-soon-placeholder-line short"></div>
              </div>

            </div>

            {/* Status Indicator */}
            <div className="daltech-coming-soon-status-banner cs-animate cs-delay-3">
              <span className="daltech-coming-soon-status-dot"></span>
              <span className="daltech-coming-soon-status-text">COMING SOON — STAY TUNED</span>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
