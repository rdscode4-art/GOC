import React from 'react';
import img01 from '../../assets/01.png';
import img02 from '../../assets/02.png';
import img03 from '../../assets/03.png';
import logoImg from '../../assets/logo.png';

export default function WorkProcess() {
  const fallbackSteps = [
    {
      num: '01',
      title: 'Choose Service',
      desc: 'Select from Digital Seva, Mobility, Laundry India, or RiFresh India based on your needs.'
    },
    {
      num: '02',
      title: 'Instant Booking',
      desc: 'Book a ride, schedule a laundry pickup, order organic mushrooms and produce, or initiate a campaign instantly.'
    },
    {
      num: '03',
      title: 'Smart Tracking',
      desc: 'Track your driver, dry-cleaning order, organic fresh delivery, or digital analytics in real-time.'
    },
    {
      num: '04',
      title: 'Flawless Delivery',
      desc: 'Enjoy premium quality results delivered directly to your doorstep or your screen.'
    }
  ];

  const [steps, setSteps] = React.useState(fallbackSteps);

  React.useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        const block = data.find(c => c.sectionId === 'work-process');
        if (block && block.data && block.data.steps) {
          setSteps(block.data.steps);
        }
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        /* --- Work Process Section (Dark Navy Background) --- */
        .daltech-process-section {
          font-family: 'Outfit', sans-serif;
          background-color: transparent;
          padding: 35px 40px 80px;
          position: relative;
          z-index: 5;
          overflow: hidden;
        }

        .daltech-process-container {
          max-width: 1300px;
          margin: 0 auto;
          text-align: center;
        }

        /* Section Header Layout */
        .daltech-process-header {
          max-width: 680px;
          margin: 0 auto 70px;
        }

        .daltech-process-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 2px;
          display: inline-flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 16px;
        }

        .daltech-process-subtitle::before,
        .daltech-process-subtitle::after {
          content: '';
          display: inline-block;
          width: 30px;
          height: 2px;
          background-color: #16a34a;
        }

        .daltech-process-title {
          font-size: clamp(28px, 3.4vw, 44px);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 20px 0;
          letter-spacing: -0.8px;
        }

        .daltech-process-desc {
          font-size: 15px;
          color: #475569;
          line-height: 1.6;
          font-weight: 500;
          margin: 0;
        }

        /* 4-Column Cards Layout */
        .daltech-process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          margin-top: 20px;
        }

        /* Step Card styling - Dark Navy container with circle floating on top */
        .daltech-process-card {
          background-color: #ffffff;
          border-radius: 8px;
          padding: 60px 24px 40px;
          position: relative;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          border: 1px solid #e2e8f0;
        }

        /* Top Centered Floating Step Number Circle Badge */
        .daltech-process-badge-outer {
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 80px;
          background-color: rgba(16, 185, 129, 0.1); /* Faint green border outer circle */
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
        }

        .daltech-process-badge-inner {
          width: 60px;
          height: 60px;
          background-color: #16a34a; /* Solid theme green circle */
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: 22px;
          font-weight: 800;
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.08);
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* Card Content Styling */
        .daltech-process-card-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 12px;
          letter-spacing: -0.3px;
        }

        .daltech-process-card-desc {
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
          font-weight: 500;
          margin: 0;
        }

        /* Hover transitions */
        .daltech-process-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(16, 185, 129, 0.08);
          border-color: rgba(16, 185, 129, 0.35);
        }

        .daltech-process-card:hover .daltech-process-badge-outer {
          background-color: #16a34a; /* Badge outer ring expands and glows on hover */
          box-shadow: 0 10px 20px rgba(16, 185, 129, 0.1);
        }

        .daltech-process-card:hover .daltech-process-badge-inner {
          background-color: #ffffff;
          color: #16a34a;
          box-shadow: none;
        }

        /* Responsive Settings for Process Grid */
        @media (max-width: 1024px) {
          .daltech-process-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 60px 30px; /* More vertical space for floating badges */
          }
        }

        @media (max-width: 820px) {
          .daltech-process-section {
            padding: 25px 20px 60px;
          }
        }

        @media (max-width: 600px) {
          .daltech-process-grid {
            grid-template-columns: 1fr;
            gap: 60px 0;
          }
        }

        /* Partner Brand Logos Row with Marquee Continuous Scroll */
        .daltech-brand-marquee-container {
          margin-top: 80px;
          padding-top: 50px;
          border-top: 1px solid rgba(16, 185, 129, 0.08);
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .daltech-brand-marquee-track {
          display: flex;
          gap: 24px;
          width: max-content;
          animation: brand-scroll 25s linear infinite;
        }

        /* Pause auto-scroll on hover */
        .daltech-brand-marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes brand-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .daltech-brand-card {
          background-color: #ffffff; /* Clean white card */
          border-radius: 16px;
          height: 135px; /* Increased height for larger logo presence */
          width: 270px;  /* Increased width for wider logos */
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px 15px;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          border: 1.5px solid #e2e8f0;
          cursor: pointer;
          flex-shrink: 0;
          opacity: 0.95;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.02);
        }

        /* Hover effect */
        .daltech-brand-card:hover {
          transform: translateY(-5px) scale(1.05);
          border-color: #16a34a;
          background-color: #ffffff;
          box-shadow: 0 15px 35px rgba(16, 185, 129, 0.1);
          opacity: 1;
        }

        /* Image logo container styling with increased sizes */
        .daltech-brand-img {
          width: 220px;
          height: 95px;
          object-fit: contain;
          border-radius: 6px;
          transition: transform 0.3s ease;
        }
      `}</style>

      <section className="daltech-process-section">
        <div className="daltech-process-container">
          {/* Section Header */}
          <div className="daltech-process-header">
            <span className="daltech-process-subtitle">Our Process</span>
            <h2 className="daltech-process-title">How the RiDeal System Works</h2>
            <p className="daltech-process-desc">
              We make it simple and efficient to access all our services. From your phone or computer, you are just a few clicks away from booking a trip, ordering organic produce, sorting your laundry, or scaling your digital presence.
            </p>
          </div>

          {/* 4-Step Process Grid */}
          <div className="daltech-process-grid">
            {steps.map((step, idx) => (
              <div key={idx} className="daltech-process-card">
                {/* Floating badge top center */}
                <div className="daltech-process-badge-outer">
                  <div className="daltech-process-badge-inner">
                    {step.num}
                  </div>
                </div>

                {/* Card description text */}
                <h3 className="daltech-process-card-title">{step.title}</h3>
                <p className="daltech-process-card-desc">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Partner Brand Logos Row with Marquee Continuous Scroll & grayscale effects */}
          <div className="daltech-brand-marquee-container">
            <div className="daltech-brand-marquee-track">
              {/* --- UNIQUE LOGOS SET 1 --- */}
              <div className="daltech-brand-card">
                <img src={img01} alt="Partner Brand 01" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img02} alt="Partner Brand 02" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img03} alt="Partner Brand 03" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={logoImg} alt="Partner Brand Logo" className="daltech-brand-img" />
              </div>

              {/* --- UNIQUE LOGOS SET 2 --- */}
              <div className="daltech-brand-card">
                <img src={img01} alt="Partner Brand 01" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img02} alt="Partner Brand 02" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img03} alt="Partner Brand 03" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={logoImg} alt="Partner Brand Logo" className="daltech-brand-img" />
              </div>

              {/* --- UNIQUE LOGOS SET 3 --- */}
              <div className="daltech-brand-card">
                <img src={img01} alt="Partner Brand 01" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img02} alt="Partner Brand 02" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img03} alt="Partner Brand 03" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={logoImg} alt="Partner Brand Logo" className="daltech-brand-img" />
              </div>

              {/* --- UNIQUE LOGOS SET 4 --- */}
              <div className="daltech-brand-card">
                <img src={img01} alt="Partner Brand 01" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img02} alt="Partner Brand 02" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={img03} alt="Partner Brand 03" className="daltech-brand-img" />
              </div>
              <div className="daltech-brand-card">
                <img src={logoImg} alt="Partner Brand Logo" className="daltech-brand-img" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
