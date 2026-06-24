import React, { useState, useEffect } from 'react';

export default function AboutTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const fallbackTestimonials = [
    {
      text: "RiDeal Digital Seva transformed our online marketing strategy. Our social engagement increased by 150% and local sales went through the roof. Their SEO optimization tools are incredibly precise and effective.",
      name: "Aarav Mehta",
      role: "E-Commerce Director"
    },
    {
      text: "Booking corporate rides for our executive team has never been easier. With RiDeal Mobility, the drivers are consistently on-time, professional, and the vehicles are spotless. A true upgrade from other ride services.",
      name: "Meera Nair",
      role: "Operations Head"
    },
    {
      text: "The convenience of dry-cleaning express and doorstep laundry pickup is a lifesaver. My delicate sarees and dry cleaning are returned pristine, smelling fresh, and neatly pressed. I highly recommend Laundry India!",
      name: "Ritu Sen",
      role: "Premium Member"
    },
    {
      text: "Late night cravings or heavy lunch plans, RiDeal Refresh has consistently delivered hot, delicious meals in record time. The restaurant selection is great and the tracking is accurate down to the minute.",
      name: "Kabir Roy",
      role: "Daily Customer"
    }
  ];

  useEffect(() => {
    fetch('http://localhost:5000/api/testimonials')
      .then(res => {
        if (!res.ok) throw new Error('Unreachable');
        return res.json();
      })
      .then(data => {
        if (data && data.length >= 3) {
          setTestimonials(data);
          setCurrentIndex(1);
        } else if (data && data.length > 0) {
          let list = [...data];
          while (list.length < 3) {
            list = [...list, ...data];
          }
          setTestimonials(list);
          setCurrentIndex(1);
        } else {
          setTestimonials(fallbackTestimonials);
          setCurrentIndex(2);
        }
      })
      .catch(() => {
        setTestimonials(fallbackTestimonials);
        setCurrentIndex(2);
      });
  }, []);

  const total = testimonials.length;

  const handlePrev = () => {
    if (total === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (total === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % total);
  };

  const leftIdx = total > 0 ? (currentIndex - 1 + total) % total : 0;
  const middleIdx = currentIndex;
  const rightIdx = total > 0 ? (currentIndex + 1) % total : 0;

  const visibleTestimonials = total >= 3 ? [
    { ...testimonials[leftIdx], isFeatured: false },
    { ...testimonials[middleIdx], isFeatured: true },
    { ...testimonials[rightIdx], isFeatured: false }
  ] : testimonials.map((t, idx) => ({ ...t, isFeatured: idx === currentIndex }));

  return (
    <>
      <style>{`
        .daltech-testimonials-section {
          background-color: transparent;
          color: #1e293b;
          padding: 60px 40px 85px;
          font-family: 'Outfit', sans-serif;
          position: relative;
        }

        .daltech-testimonials-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        /* Top Header Styling matching mockup exactly */
        .daltech-testimonials-header {
          text-align: center;
          margin-bottom: 70px;
        }

        /* Subtitle with horizontal lines */
        .daltech-testimonials-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #16a34a; /* Accent corporate green */
          text-transform: uppercase;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-bottom: 15px;
        }

        .daltech-testimonials-subtitle::before,
        .daltech-testimonials-subtitle::after {
          content: '';
          display: inline-block;
          width: 30px;
          height: 2px;
          background-color: #16a34a;
        }

        .daltech-testimonials-title {
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -1px;
          margin: 0 0 20px;
          line-height: 1.2;
        }

        .daltech-testimonials-desc {
          font-size: 16px;
          line-height: 1.6;
          color: #475569;
          max-width: 600px;
          margin: 0 auto;
          font-weight: 500;
        }

        /* Slider Wrapper Container */
        .daltech-slider-wrapper {
          position: relative;
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 25px; /* Leaves space for overlapping navigation arrows */
        }

        /* 3-Column Grid */
        .daltech-testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          padding: 20px 0;
        }

        /* Testimonial Card Styling */
        .daltech-testimonial-card {
          position: relative;
          background-color: #ffffff;
          padding: 45px 35px 40px;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-radius: 4px;
        }

        /* Standard Cards have a soft borders and subtle shadow */
        .daltech-testimonial-card.standard-card {
          border: 1px solid rgba(226, 232, 240, 0.8);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.02);
        }

        /* Featured Card: Vibrant solid green */
        .daltech-testimonial-card.featured-card {
          background-color: #16a34a; /* Custom theme corporate green color code */
          color: #ffffff;
          box-shadow: 0 15px 40px rgba(16, 185, 129, 0.25);
          border: 1px solid #16a34a;
        }

        .daltech-testimonial-card.standard-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.06);
          border-color: rgba(16, 185, 129, 0.2);
        }

        .daltech-testimonial-card.featured-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 45px rgba(16, 185, 129, 0.35);
        }

        /* Offset Corner Brackets for Standard Cards matching screenshot */
        .testimonial-card-corner-tl {
          position: absolute;
          top: -10px;
          left: -10px;
          width: 40px;
          height: 40px;
          border-top: 2.5px solid #16a34a;
          border-left: 2.5px solid #16a34a;
          pointer-events: none;
          transition: all 0.3s ease;
        }

        .testimonial-card-corner-br {
          position: absolute;
          bottom: -10px;
          right: -10px;
          width: 40px;
          height: 40px;
          border-bottom: 2.5px solid #16a34a;
          border-right: 2.5px solid #16a34a;
          pointer-events: none;
          transition: all 0.3s ease;
        }

        .daltech-testimonial-card.standard-card:hover .testimonial-card-corner-tl {
          top: -13px;
          left: -13px;
        }

        .daltech-testimonial-card.standard-card:hover .testimonial-card-corner-br {
          bottom: -13px;
          right: -13px;
        }

        /* Huge Double Quote Mark watermark */
        .daltech-quote-mark {
          font-family: Georgia, serif;
          font-size: 90px;
          line-height: 1;
          position: absolute;
          top: 15px;
          left: 25px;
          user-select: none;
          pointer-events: none;
          font-weight: 900;
        }

        .standard-card .daltech-quote-mark {
          color: rgba(16, 185, 129, 0.1); /* Soft corporate green quotation watermark */
        }

        .featured-card .daltech-quote-mark {
          color: rgba(255, 255, 255, 0.08); /* Soft white quotation watermark */
        }

        /* Content Text */
        .daltech-testimonial-text {
          font-size: 15px;
          line-height: 1.75;
          margin-bottom: 30px;
          position: relative;
          z-index: 2;
          font-weight: 500;
        }

        .standard-card .daltech-testimonial-text {
          color: #475569; /* Dark slate text */
        }

        .featured-card .daltech-testimonial-text {
          color: rgba(255, 255, 255, 0.95); /* Pure white text */
        }

        /* Profile Names */
        .daltech-testimonial-name {
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 6px;
          position: relative;
          z-index: 2;
          letter-spacing: -0.5px;
        }

        .standard-card .daltech-testimonial-name {
          color: #0f172a;
        }

        .featured-card .daltech-testimonial-name {
          color: #ffffff;
        }

        /* Profile Roles */
        .daltech-testimonial-role {
          font-size: 14px;
          font-weight: 700;
          margin: 0;
          position: relative;
          z-index: 2;
        }

        .standard-card .daltech-testimonial-role {
          color: #16a34a; /* Corporate green accent role */
        }

        .featured-card .daltech-testimonial-role {
          color: rgba(255, 255, 255, 0.85); /* Semi-transparent role */
        }

        /* Slider Navigation Buttons overlapping cards */
        .daltech-slider-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background-color: #16a34a;
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          z-index: 10;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.35);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .daltech-slider-btn:hover {
          background-color: #15803d;
          transform: translateY(-50%) scale(1.08);
          box-shadow: 0 6px 20px rgba(56, 97, 223, 0.5);
        }

        .daltech-slider-btn:active {
          transform: translateY(-50%) scale(0.95);
        }

        .daltech-slider-btn.prev-btn {
          left: -24px;
        }

        .daltech-slider-btn.next-btn {
          right: -24px;
        }

        .daltech-slider-arrow-svg {
          width: 20px;
          height: 20px;
          fill: none;
          stroke: currentColor;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* Responsive constraints */
        @media (max-width: 950px) {
          .daltech-testimonials-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            max-width: 480px;
            margin: 0 auto;
          }
          .daltech-slider-wrapper {
            padding: 0;
          }
          /* Reposition navigation buttons under the vertical grid on tablets/mobile */
          .daltech-slider-btn {
            position: relative;
            top: 0;
            transform: none;
            display: inline-flex;
            margin: 20px 10px 0;
          }
          .daltech-slider-btn:hover {
            transform: scale(1.05);
          }
          .daltech-slider-btn.prev-btn {
            left: 0;
          }
          .daltech-slider-btn.next-btn {
            right: 0;
          }
          .daltech-slider-controls {
            text-align: center;
            margin-top: 10px;
          }
        }

        @media (max-width: 820px) {
          .daltech-testimonials-section {
            padding: 40px 20px 60px;
          }
        }

        @media (max-width: 600px) {
          .daltech-testimonials-title {
            font-size: 32px;
          }
        }
      `}</style>

      <section className="daltech-testimonials-section">
        <div className="daltech-testimonials-container">
          {/* Header */}
          <div className="daltech-testimonials-header">
            <span className="daltech-testimonials-subtitle">Customer Reviews</span>
            <h2 className="daltech-testimonials-title">What Our Customers Say</h2>
            <p className="daltech-testimonials-desc">
              Hear from our diverse range of users across all four RiDeal Group business services.
            </p>
          </div>

          {/* Slider Wrapper */}
          <div className="daltech-slider-wrapper">
            {/* Desktop / Navigation Controls container */}
            <div className="daltech-slider-controls">
              <button 
                className="daltech-slider-btn prev-btn" 
                onClick={handlePrev}
                aria-label="Previous Testimonial"
              >
                {/* Bold Arrow Left */}
                <svg className="daltech-slider-arrow-svg" viewBox="0 0 24 24">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>

              <button 
                className="daltech-slider-btn next-btn" 
                onClick={handleNext}
                aria-label="Next Testimonial"
              >
                {/* Bold Arrow Right */}
                <svg className="daltech-slider-arrow-svg" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Testimonials 3-Column Display */}
            <div className="daltech-testimonials-grid">
              {visibleTestimonials.map((item, idx) => {
                const isFeatured = item.isFeatured;
                return (
                  <div 
                    key={idx} 
                    className={`daltech-testimonial-card ${isFeatured ? 'featured-card' : 'standard-card'}`}
                  >
                    {/* Watermark Quote Icon */}
                    <span className="daltech-quote-mark">“</span>

                    {/* Corner Geometric brackets for standard cards */}
                    {!isFeatured && (
                      <>
                        <div className="testimonial-card-corner-tl"></div>
                        <div className="testimonial-card-corner-br"></div>
                      </>
                    )}

                    {/* Text Content */}
                    <p className="daltech-testimonial-text">
                      "{item.text}"
                    </p>

                    {/* Author Meta Details */}
                    <div className="daltech-testimonial-meta">
                      <h3 className="daltech-testimonial-name">{item.name}</h3>
                      <h4 className="daltech-testimonial-role">{item.role}</h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
