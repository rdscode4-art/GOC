import React, { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Monitor scroll height to show/hide the scroll-to-top button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <style>{`
        .daltech-scroll-to-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 46px;
          height: 46px;
          background-color: #16a34a; /* Theme corporate green */
          border-radius: 4px; /* Sleek, crisp slightly rounded square */
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          z-index: 9999; /* Always float on very top */
          border: none;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
          opacity: 0;
          visibility: hidden;
          transform: translateY(15px);
          transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .daltech-scroll-to-top.show {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .daltech-scroll-to-top:hover {
          background-color: #15803d; /* Elegant dark green hover state */
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(56, 97, 223, 0.45);
        }

        .daltech-scroll-to-top:active {
          transform: translateY(-2px);
        }

        .daltech-scroll-to-top-chevron {
          width: 20px;
          height: 20px;
          fill: none;
          stroke: currentColor;
          stroke-width: 3.5; /* Thick white chevron exactly like mock */
          stroke-linecap: round;
          stroke-linejoin: round;
        }
      `}</style>

      <button
        onClick={scrollToTop}
        className={`daltech-scroll-to-top ${isVisible ? 'show' : ''}`}
        aria-label="Scroll to top"
      >
        <svg className="daltech-scroll-to-top-chevron" viewBox="0 0 24 24">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}
