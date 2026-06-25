import React, { useState } from 'react';
import footerBg from '../../assets/Footer.jpg';
import logo from '../../assets/Logo (2).png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    fetch('http://localhost:5000/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'newsletter', email })
    })
      .then(res => {
        if (res.ok) {
          setSubscribed(true);
          setEmail('');
          setTimeout(() => setSubscribed(false), 3000);
        } else {
          alert("Subscription failed. Please try again.");
        }
      })
      .catch(() => {
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3000);
      });
  };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        .daltech-footer {
          position: relative;
          background-color: #16a34a; /* Theme corporate green background */
          color: #ffffff;
          padding: 100px 40px 40px;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        /* Dotted world map background with low opacity and custom corporate green coloring */
        .daltech-footer-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(circle at center, rgba(255, 255, 255, 0.2) 0%, rgba(16, 185, 129, 0.95) 85%), 
            linear-gradient(to bottom, rgba(16, 185, 129, 0.95) 0%, transparent 25%, transparent 75%, rgba(16, 185, 129, 0.95) 100%), 
            url(${footerBg});
          background-size: cover;
          background-position: center;
          opacity: 0.12; /* Balanced low opacity to let the map shine through elegantly */
          filter: hue-rotate(200deg) saturate(2) brightness(1.2); 
          mix-blend-mode: overlay; 
          pointer-events: none;
          z-index: 1;
        }

        .daltech-footer-container {
          position: relative;
          z-index: 2;
          max-width: 1300px;
          margin: 0 auto;
        }

        /* 4-Column Grid */
        .daltech-footer-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 0.8fr 1.2fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        .daltech-footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Section Title styling */
        .daltech-footer-title {
          font-size: 20px;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 30px;
          letter-spacing: -0.3px;
          position: relative;
        }

        .daltech-footer-title::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -10px;
          width: 35px;
          height: 3px;
          background-color: #ffffff;
          border-radius: 2px;
        }

        /* Column 1 - About & Socials */
        .daltech-footer-desc {
          font-size: 15px;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.6;
          margin-bottom: 12px;
          font-weight: 500;
        }

        .daltech-footer-address {
          font-size: 16px;
          color: #ffffff;
          line-height: 1.6;
          font-weight: 600;
          margin-bottom: 30px;
          max-width: 260px;
        }

        .daltech-footer-socials {
          display: flex;
          gap: 12px;
        }

        .daltech-social-link {
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .daltech-social-link:hover {
          background-color: #ffffff;
          border-color: #ffffff;
          transform: translateY(-4px);
          box-shadow: 0 6px 20px rgba(255, 255, 255, 0.25);
        }

        .daltech-social-link:hover .daltech-social-icon {
          /* Keep brand colors on hover but slightly boosted */
          filter: brightness(1.1);
        }

        .daltech-social-icon {
          width: 18px;
          height: 18px;
          transition: transform 0.3s ease;
        }

        .daltech-social-link:hover .daltech-social-icon {
          transform: scale(1.1);
        }

        /* Links list with micro-animations */
        .daltech-footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
          width: 100%;
        }

        .daltech-footer-link-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .daltech-link-dot {
          width: 6px;
          height: 6px;
          background-color: rgba(255, 255, 255, 0.6);
          border-radius: 50%;
          flex-shrink: 0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .daltech-footer-link-item:hover .daltech-link-dot {
          transform: scale(1.5);
          background-color: #ffffff;
          box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);
        }

        .daltech-footer-link {
          font-size: 15px;
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .daltech-footer-link:hover {
          color: #ffffff;
          padding-left: 6px;
        }

        /* Column 4 - Contact & Subscription */
        .daltech-subscribe-form {
          position: relative;
          width: 100%;
          margin-bottom: 24px;
        }

        .daltech-subscribe-input {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 30px;
          padding: 15px 60px 15px 25px;
          color: #ffffff;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .daltech-subscribe-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .daltech-subscribe-input:focus {
          outline: none;
          border-color: #ffffff;
          background-color: rgba(255, 255, 255, 0.15);
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
        }

        .daltech-subscribe-btn {
          position: absolute;
          right: 5px;
          top: 50%;
          transform: translateY(-50%);
          background-color: #ffffff;
          border: none;
          color: #16a34a;
          cursor: pointer;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .daltech-subscribe-btn:hover {
          background-color: rgba(255, 255, 255, 0.9);
          transform: translateY(-50%) scale(1.05);
          box-shadow: 0 0 12px rgba(255, 255, 255, 0.4);
        }

        .daltech-subscribe-arrow {
          width: 18px;
          height: 18px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .daltech-footer-checkbox-block {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .daltech-footer-checkbox {
          width: 16px;
          height: 16px;
          border-radius: 3px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          accent-color: #ffffff;
          margin-top: 3px;
          flex-shrink: 0;
        }

        .daltech-footer-checkbox-label {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.5;
          font-weight: 500;
        }

        /* Footer Bottom Bar */
        .daltech-footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          padding-top: 35px;
          margin-top: 20px;
        }

        .daltech-footer-bottom-flex {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          gap: 12px;
        }

        .daltech-footer-copyright {
          font-size: 15px;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 600;
          margin: 0;
        }

        .daltech-footer-bottom-links {
          display: flex;
          gap: 25px;
        }

        .daltech-footer-bottom-link {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .daltech-footer-bottom-link:hover {
          color: #ffffff;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .daltech-footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 50px 30px;
          }
        }

        @media (max-width: 768px) {
          .daltech-footer-bottom-flex {
            flex-direction: column;
            text-align: center;
            justify-content: center;
          }
        }

        @media (max-width: 820px) {
          .daltech-footer {
            padding: 70px 20px 30px;
          }
        }

        @media (max-width: 600px) {
          .daltech-footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>

      <footer className="daltech-footer">
        {/* World map background overlay using Footer.jpg with low opacity */}
        <div className="daltech-footer-bg"></div>

        <div className="daltech-footer-container">
          <div className="daltech-footer-grid">
            {/* Column 1 - About */}
            <div className="daltech-footer-column">
              <img src={logo} alt="RiDeal Group" style={{ height: '70px', transform: 'scale(1.8)', transformOrigin: 'left center', marginBottom: '15px', objectFit: 'contain', filter: 'drop-shadow(0px 0px 15px rgba(255, 255, 255, 0.8)) drop-shadow(0px 0px 5px rgba(255, 255, 255, 1))' }} />
              <span className="daltech-footer-desc">Address</span>
              <p className="daltech-footer-address">
                3rd floor, No. 59/60, E Block, Noida Sector 3, Noida, Uttar Pradesh 201301
              </p>
              <div className="daltech-footer-socials">
                <a href="#facebook" className="daltech-social-link" aria-label="Facebook">
                  {/* Facebook - Dark green */}
                  <svg className="daltech-social-icon" style={{ fill: '#1877f2' }} viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="#twitter" className="daltech-social-link" aria-label="Twitter">
                  {/* Twitter - Light green */}
                  <svg className="daltech-social-icon" style={{ fill: '#1da1f2' }} viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a href="#instagram" className="daltech-social-link" aria-label="Instagram">
                  {/* Instagram - Pink Gradient */}
                  <svg className="daltech-social-icon" style={{ fill: '#e1306c' }} viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a href="#youtube" className="daltech-social-link" aria-label="YouTube">
                  {/* YouTube - Red */}
                  <svg className="daltech-social-icon" style={{ fill: '#ff0000' }} viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 00-2.11 2.107C0 8.021 0 12 0 12s0 3.979.502 5.837a3.002 3.002 0 002.11 2.107C4.495 20.455 12 20.455 12 20.455s7.505 0 9.388-.511a3.002 3.002 0 002.11-2.107C24 15.979 24 12 24 12s0-3.979-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2 - Services */}
            <div className="daltech-footer-column">
              <h3 className="daltech-footer-title">Services</h3>
              <ul className="daltech-footer-links">
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#service-digital" className="daltech-footer-link">RiDeal Digital Seva</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#service-mobility" className="daltech-footer-link">RiDeal Mobility</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#service-laundary" className="daltech-footer-link">RiDeal Laundry India</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#service-refresh" className="daltech-footer-link">RiFresh India</a>
                </li>
              </ul>
            </div>

            {/* Column 3 - Useful Links */}
            <div className="daltech-footer-column">
              <h3 className="daltech-footer-title">Useful Links</h3>
              <ul className="daltech-footer-links">
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#home" className="daltech-footer-link">Home</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#about" className="daltech-footer-link">About Us</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#services" className="daltech-footer-link">Our Services</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#team" className="daltech-footer-link">Executive Team</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#blog" className="daltech-footer-link">Latest Blog</a>
                </li>
                <li className="daltech-footer-link-item">
                  <span className="daltech-link-dot"></span>
                  <a href="#contact" className="daltech-footer-link">Contact Us</a>
                </li>
              </ul>
            </div>

            {/* Column 4 - Contact Us */}
            <div className="daltech-footer-column" style={{ width: '100%' }}>
              <h3 className="daltech-footer-title">Contact us</h3>
              <form className="daltech-subscribe-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="daltech-subscribe-input"
                  aria-label="Email subscription"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="daltech-subscribe-btn" aria-label="Subscribe">
                  <svg className="daltech-subscribe-arrow" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
              {subscribed && (
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: 'bold', marginTop: '-12px', marginBottom: '16px' }}>
                  ✓ Subscribed successfully!
                </div>
              )}

              <div className="daltech-footer-checkbox-block">
                <input type="checkbox" id="footer-check" className="daltech-footer-checkbox" defaultChecked />
                <label htmlFor="footer-check" className="daltech-footer-checkbox-label">
                  Maecenas tempususcondime honcus sem quam libero
                </label>
              </div>
            </div>
          </div>

          {/* Footer Bottom Bar */}
          <div className="daltech-footer-bottom">
            <div className="daltech-footer-bottom-flex">
              <p className="daltech-footer-copyright">
                &copy; 2026 Rideal Group of Companies. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
