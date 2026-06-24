import React, { useState, useEffect } from 'react';
import logo from '../../assets/Logo (2).png';
import digitalImg from '../../assets/tech_collaboration.png';
import mobilityImg from '../../assets/mobility_cabs_bikes.png';
import laundryImg from '../../assets/laundry_machine_iron.png';
import refreshImg from '../../assets/rifresh_rice_veg_mushroom.png';

export default function Header({ currentPage }) {
  const isDarkTheme = ['service-digital', 'service-mobility', 'service-laundary', 'service-refresh'].includes(currentPage);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredDropdown, setHoveredDropdown] = useState(null);
  const closeTimerRef = React.useRef(null);

  const handleDropdownEnter = (idx) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setHoveredDropdown(idx);
  };

  const handleDropdownLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setHoveredDropdown(null);
    }, 300); // 300ms delay before closing
  };

  // Monitor scroll height to trigger sticky header transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (e, index) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  useEffect(() => {
    const closeAll = () => setActiveDropdown(null);
    window.addEventListener('click', closeAll);
    return () => window.removeEventListener('click', closeAll);
  }, []);

  // Menu links details
  const navLinks = [
    { title: 'Home', hasDropdown: false, href: '#home' },
    { title: 'About', hasDropdown: false, href: '#about' },
    {
      title: 'Service',
      hasDropdown: true,
      href: '#services',
      sublinks: [
        { title: 'RiDeal Digital Seva', href: '#service-digital', photo: digitalImg },
        { title: 'RiDeal Mobility', href: '#service-mobility', photo: mobilityImg },
        { title: 'RiDeal Laundary India', href: '#service-laundary', photo: laundryImg },
        { title: 'RiFresh India', href: '#service-refresh', photo: refreshImg }
      ]
    },
    { title: 'Team', hasDropdown: false, href: '#team' },
    { title: 'Blog', hasDropdown: false, href: '#blog' },
    { title: 'Contact', hasDropdown: false, href: '#contact' }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        .daltech-header-root {
          font-family: 'Outfit', sans-serif;
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          --corporate-green: #16a34a;
          --dark-text: #0f172a;
          --light-text: #ffffff;
          --gray-subtext: #475569;
          --border-color: rgba(241, 245, 249, 0.8);
          --transition-ease: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* Glassmorphic Navbar Container */
        .daltech-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100px;
          background-color: transparent;
          border-bottom: 1px solid transparent;
          display: flex;
          align-items: center;
          z-index: 1000;
          transition: var(--transition-ease);
        }

        /* Scrolled state */
        .daltech-navbar.is-sticky {
          height: 90px;
          background-color: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
          border-bottom: 1px solid var(--border-color);
        }

        /* Dark Theme Navbar for Detailed Service pages */
        .daltech-navbar.theme-dark:not(.is-sticky) .daltech-nav-link,
        .daltech-navbar.theme-dark:not(.is-sticky) .daltech-search-trigger {
          color: #ffffff;
        }
        .daltech-navbar.theme-dark:not(.is-sticky) .daltech-hamburger-line {
          background-color: #ffffff;
        }
        .daltech-navbar.theme-dark:not(.is-sticky) .daltech-nav-link:hover,
        .daltech-navbar.theme-dark:not(.is-sticky) .daltech-nav-item.active .daltech-nav-link,
        .daltech-navbar.theme-dark:not(.is-sticky) .daltech-search-trigger:hover {
          color: #ffffff;
          background-color: rgba(255, 255, 255, 0.15);
        }
        .daltech-navbar.theme-dark:not(.is-sticky) .daltech-logo-img {
          /* No filter needed, keep original logo colors */
        }

        .daltech-navbar-container {
          max-width: 1300px;
          width: 100%;
          margin: 0 auto;
          padding: 0 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* Logo Branding */
        .daltech-logo-link {
          display: flex;
          align-items: center;
          text-decoration: none;
          transition: var(--transition-ease);
        }

        .daltech-logo-img {
          height: 82px;
          width: auto;
          object-fit: contain;
          transform: scale(1.8);
          transform-origin: left center;
          margin-top: 8px;
          transition: var(--transition-ease);
        }

        .daltech-navbar.is-sticky .daltech-logo-img {
          height: 82px;
          transform: scale(1.8);
          margin-top: 8px;
        }

        /* Navigation Menu (Center) */
        .daltech-nav-menu {
          display: flex;
          align-items: center;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 10px;
        }

        .daltech-nav-item {
          position: relative;
        }

        .daltech-nav-link {
          color: var(--dark-text);
          text-decoration: none;
          font-size: 18px;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: var(--transition-ease);
        }

        .daltech-navbar.is-sticky .daltech-nav-link {
          color: var(--dark-text);
        }

        .daltech-nav-link:hover,
        .daltech-nav-item.active .daltech-nav-link {
          color: var(--corporate-green);
          background-color: rgba(16, 185, 129, 0.08);
        }

        .daltech-navbar.is-sticky .daltech-nav-link:hover,
        .daltech-navbar.is-sticky .daltech-nav-item.active .daltech-nav-link {
          color: var(--corporate-green);
          background-color: rgba(16, 185, 129, 0.08);
        }

        .daltech-caret-svg {
          width: 8px;
          height: 5px;
          fill: currentColor;
          transition: transform 0.25s ease;
        }

        .daltech-nav-item:hover .daltech-caret-svg {
          transform: rotate(180deg);
        }

        /* Dropdown Panel */
        .daltech-dropdown-panel {
          position: absolute;
          top: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          background-color: #ffffff;
          border-radius: 12px;
          min-width: 230px;
          padding: 10px;
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.1), 0 0 1px rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(0, 0, 0, 0.05);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: var(--transition-ease);
          z-index: 200;
        }

        .daltech-nav-item:hover .daltech-dropdown-panel,
        .daltech-dropdown-panel.dropdown-open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translateX(-50%) translateY(0);
        }

        .daltech-dropdown-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .daltech-dropdown-link {
          color: var(--dark-text);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          padding: 8px 12px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: var(--transition-ease);
        }

        .daltech-dropdown-photo {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          object-fit: cover;
          flex-shrink: 0;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }

        .daltech-dropdown-link:hover {
          background-color: rgba(16, 185, 129, 0.08);
          color: var(--corporate-green);
          padding-left: 16px;
        }

        /* Right Actions (CTA & Utilities) */
        .daltech-nav-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        /* CTA button */
        .btn-header-cta {
          background-color: var(--corporate-green);
          color: #ffffff;
          padding: 10px 22px;
          font-size: 14px;
          font-weight: 700;
          border-radius: 8px;
          text-decoration: none;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.15);
          transition: var(--transition-ease);
          white-space: nowrap;
          border: none;
          cursor: pointer;
        }

        .btn-header-cta:hover {
          background-color: #059669;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.25);
        }

        .daltech-search-trigger {
          background: none;
          border: none;
          color: var(--dark-text);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          transition: var(--transition-ease);
        }

        .daltech-navbar.is-sticky .daltech-search-trigger {
          color: var(--dark-text);
        }

        .daltech-search-trigger:hover {
          background-color: rgba(16, 185, 129, 0.08);
          color: var(--corporate-green);
        }

        .daltech-navbar.is-sticky .daltech-search-trigger:hover {
          background-color: rgba(16, 185, 129, 0.08);
          color: var(--corporate-green);
        }

        .daltech-search-icon {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 2.2;
          fill: none;
        }

        .daltech-hamburger {
          background: none;
          border: none;
          width: 38px;
          height: 38px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
          border-radius: 50%;
          padding: 8px;
          transition: var(--transition-ease);
        }

        .daltech-hamburger:hover {
          background-color: rgba(16, 185, 129, 0.08);
        }

        .daltech-navbar.is-sticky .daltech-hamburger:hover {
          background-color: rgba(16, 185, 129, 0.08);
        }

        .daltech-hamburger-line {
          height: 2.5px;
          background-color: var(--dark-text);
          border-radius: 2px;
          transition: var(--transition-ease);
        }

        .daltech-navbar.is-sticky .daltech-hamburger-line {
          background-color: var(--dark-text);
        }

        .daltech-hamburger-line.top {
          width: 14px;
        }

        .daltech-hamburger-line.bottom {
          width: 20px;
        }

        .daltech-hamburger:hover .daltech-hamburger-line.top {
          width: 20px;
        }

        .daltech-hamburger:hover .daltech-hamburger-line.bottom {
          width: 14px;
        }

        /* Mobile Drawer Menu */
        .daltech-mobile-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 320px;
          height: 100vh;
          background: #ffffff;
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
          z-index: 1001;
          transform: translateX(100%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          padding: 30px;
        }

        .daltech-mobile-drawer.open {
          transform: translateX(0);
        }

        .daltech-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 1000;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .daltech-drawer-overlay.active {
          opacity: 1;
          pointer-events: auto;
        }

        .daltech-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 30px;
        }

        .daltech-drawer-close {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #f1f5f9;
          border: none;
          color: var(--dark-text);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          cursor: pointer;
          transition: var(--transition-ease);
        }

        .daltech-drawer-close:hover {
          background-color: #ef4444;
          color: #ffffff;
          transform: rotate(90deg);
        }

        .daltech-drawer-menu {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .daltech-drawer-item {
          border-bottom: 1px solid #f1f5f9;
          padding-bottom: 6px;
        }

        .daltech-drawer-link {
          color: var(--dark-text);
          text-decoration: none;
          font-size: 18px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 0;
          cursor: pointer;
        }

        .daltech-drawer-link:hover {
          color: var(--corporate-green);
        }

        .daltech-drawer-dropdown {
          padding-left: 15px;
          margin-top: 4px;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .daltech-drawer-dropdown.open {
          max-height: 200px;
        }

        .daltech-drawer-sublink {
          color: var(--gray-subtext);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          padding: 8px 12px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: var(--transition-ease);
        }

        .daltech-drawer-sublink:hover {
          color: var(--corporate-green);
          background-color: rgba(16, 185, 129, 0.06);
          padding-left: 16px;
        }

        /* Responsive collapse rules */
        @media (min-width: 821px) {
          .daltech-hamburger {
            display: none;
          }
        }

        @media (max-width: 820px) {
          .daltech-navbar {
            height: 80px;
          }
          .daltech-navbar.is-sticky {
            height: 75px;
          }
          .daltech-navbar-container {
            padding: 0 20px;
          }
          .daltech-nav-menu,
          .btn-header-cta {
            display: none; /* Hide horizontal nav and CTA button on mobile */
          }
          .daltech-logo-img {
            height: 60px;
            transform: scale(1.3);
            transform-origin: left center;
            margin-top: 5px;
            margin-left: -5px;
          }
          .daltech-navbar.is-sticky .daltech-logo-img {
            height: 55px;
            transform: scale(1.2);
            transform-origin: left center;
            margin-top: 5px;
            margin-left: -5px;
          }
        }
      `}</style>

      <div className="daltech-header-root">
        <div className={`daltech-navbar ${isScrolled ? 'is-sticky' : ''} ${isDarkTheme ? 'theme-dark' : ''}`}>
          <div className="daltech-navbar-container">
            {/* Logo Branding */}
            <a href="#home" className="daltech-logo-link">
              <img src={logo} alt="RIDEAL DIGITAL SEVA" className="daltech-logo-img" />
            </a>

            {/* Navigation Menu */}
            <ul className="daltech-nav-menu">
              {navLinks.map((link, idx) => (
                <li
                  key={idx}
                  className={`daltech-nav-item ${activeDropdown === idx ? 'active' : ''}`}
                  onMouseEnter={() => link.hasDropdown && handleDropdownEnter(idx)}
                  onMouseLeave={() => link.hasDropdown && handleDropdownLeave()}
                >
                  {link.hasDropdown ? (
                    <span className="daltech-nav-link" onClick={(e) => toggleDropdown(e, idx)}>
                      {link.title}
                      <svg className="daltech-caret-svg" viewBox="0 0 10 6">
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </svg>
                    </span>
                  ) : (
                    <a href={link.href} className="daltech-nav-link">
                      {link.title}
                    </a>
                  )}

                  {/* Dropdown Panel */}
                  {link.hasDropdown && (
                    <div
                      className={`daltech-dropdown-panel ${hoveredDropdown === idx ? 'dropdown-open' : ''}`}
                      onMouseEnter={() => handleDropdownEnter(idx)}
                      onMouseLeave={() => handleDropdownLeave()}
                    >
                      <ul className="daltech-dropdown-list">
                        {link.sublinks.map((sub, sIdx) => (
                          <li key={sIdx}>
                            <a href={sub.href} className="daltech-dropdown-link">
                              {sub.photo && <img src={sub.photo} alt="" className="daltech-dropdown-photo" />}
                              <span>{sub.title}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Right Utilities & CTA */}
            <div className="daltech-nav-right">
              <a href="#contact" className="btn-header-cta">
                Get a Quote
              </a>

              <button
                className="daltech-search-trigger"
                aria-label="Search"
                onClick={() => alert('Search triggers... ')}
              >
                <svg className="daltech-search-icon" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>

              <button
                className="daltech-hamburger"
                aria-label="Toggle Menu"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <span className="daltech-hamburger-line top"></span>
                <span className="daltech-hamburger-line bottom"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide Drawer Overlay */}
        <div
          className={`daltech-drawer-overlay ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>

        {/* Mobile Slide Drawer */}
        <div className={`daltech-mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="daltech-drawer-header">
            <div className="daltech-logo-link">
              <img src={logo} alt="RIDEAL DIGITAL SEVA" className="daltech-logo-img" style={{ height: '62px' }} />
            </div>

            <button
              className="daltech-drawer-close"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <ul className="daltech-drawer-menu">
            {navLinks.map((link, idx) => (
              <li key={idx} className="daltech-drawer-item">
                {link.hasDropdown ? (
                  <>
                    <div
                      className="daltech-drawer-link"
                      onClick={(e) => toggleDropdown(e, idx)}
                    >
                      <span>{link.title}</span>
                      <svg
                        className="daltech-caret-svg"
                        viewBox="0 0 10 6"
                        style={{
                          transform: activeDropdown === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                          color: 'var(--corporate-green)'
                        }}
                      >
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </svg>
                    </div>
                    <div className={`daltech-drawer-dropdown ${activeDropdown === idx ? 'open' : ''}`}>
                      {link.sublinks.map((sub, sIdx) => (
                        <a
                          key={sIdx}
                          href={sub.href}
                          className="daltech-drawer-sublink"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {sub.photo && <img src={sub.photo} alt="" style={{ width: '24px', height: '24px', borderRadius: '4px', objectFit: 'cover', flexShrink: 0 }} />}
                          <span>{sub.title}</span>
                        </a>
                      ))}
                    </div>
                  </>
                ) : (
                  <a
                    href={link.href}
                    className="daltech-drawer-link"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.title}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
