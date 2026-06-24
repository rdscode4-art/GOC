import React, { useState, useEffect } from 'react';
import { BLOG_POSTS } from './blogData.js';
import digitalImg from '../../assets/tech_collaboration.png';
import mobilityImg from '../../assets/mobility_cabs_bikes.png';
import laundryImg from '../../assets/laundry_machine_iron.png';
import refreshImg from '../../assets/rifresh_rice_veg_mushroom.png';
import enterpriseImg from '../../assets/Hero3.jpg';

const getBlogImage = (imageKey) => {
  switch(imageKey) {
    case 'digitalImg': return digitalImg;
    case 'mobilityImg': return mobilityImg;
    case 'laundryImg': return laundryImg;
    case 'refreshImg': return refreshImg;
    case 'enterpriseImg': return enterpriseImg;
    default: 
      if (imageKey && typeof imageKey === 'string') {
        return imageKey;
      }
      return digitalImg;
  }
};

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/blogs')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setBlogs(data);
        } else {
          setBlogs(BLOG_POSTS);
        }
      })
      .catch(() => {
        setBlogs(BLOG_POSTS);
      });
  }, []);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Digital Seva': return '#16a34a'; // Primary Green
      case 'Mobility': return '#059669'; // Dark Green
      case 'Laundry India': return '#047857'; // Deeper Green
      case 'RiFresh India': return '#f97316'; // Orange
      case 'RiDeal Enterprise': return '#f59e0b'; // Amber Orange
      default: return '#16a34a';
    }
  };

  return (
    <>
      <style>{`
        /* Blog Section Premium Styles */
        .rideal-blog-section {
          padding: 100px 40px;
          background-color: #ffffff;
          font-family: 'Outfit', sans-serif;
          position: relative;
        }

        .rideal-blog-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        /* Section Title Block */
        .rideal-blog-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 50px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .rideal-blog-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #f97316; /* Orange accent */
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 12px;
          display: block;
        }

        .rideal-blog-title {
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          line-height: 1.1;
          letter-spacing: -1px;
        }

        .rideal-blog-btn-all {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: transparent;
          color: #16a34a; /* Green */
          padding: 12px 0;
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          transition: all 0.3s ease;
          border-bottom: 2px solid #16a34a;
        }

        .rideal-blog-btn-all:hover {
          color: #15803d;
          border-color: #15803d;
          gap: 12px;
        }

        .rideal-blog-btn-all svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          stroke-width: 2.5;
          fill: none;
          transition: transform 0.25s ease;
        }

        /* Premium Asymmetrical Grid */
        .rideal-blog-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          grid-template-rows: 300px 300px;
          gap: 24px;
        }

        @media (max-width: 900px) {
          .rideal-blog-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
          }
        }

        /* Blog Card styling */
        .rideal-blog-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 30px;
          color: #ffffff;
          text-decoration: none;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        .rideal-blog-card.featured {
          grid-column: 1 / 2;
          grid-row: 1 / 3;
          padding: 45px;
        }

        @media (max-width: 900px) {
          .rideal-blog-card.featured {
            grid-column: 1 / -1;
            grid-row: auto;
            min-height: 450px;
          }
          .rideal-blog-card {
            min-height: 350px;
          }
        }

        .rideal-blog-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(22, 163, 74, 0.2);
        }

        .rideal-blog-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.4) 50%, rgba(15, 23, 42, 0) 100%);
          z-index: 1;
        }

        /* Image styling */
        .rideal-blog-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .rideal-blog-card:hover .rideal-blog-img {
          transform: scale(1.08);
        }

        /* Category Badge */
        .rideal-blog-category-badge {
          position: absolute;
          top: 25px;
          left: 25px;
          color: #ffffff;
          padding: 8px 16px;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-radius: 30px;
          z-index: 2;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .rideal-blog-card.featured .rideal-blog-category-badge {
          top: 35px;
          left: 35px;
        }

        /* Content inside card */
        .rideal-blog-content {
          position: relative;
          z-index: 2;
        }

        .rideal-blog-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 600;
          margin-bottom: 12px;
        }

        .rideal-blog-meta-dot {
          width: 5px;
          height: 5px;
          background-color: #f97316; /* Orange dot */
          border-radius: 50%;
        }

        .rideal-blog-card-title {
          font-size: 24px;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.3;
          margin: 0;
          transition: color 0.3s ease;
        }

        .rideal-blog-card.featured .rideal-blog-card-title {
          font-size: 36px;
        }

        @media (max-width: 600px) {
          .rideal-blog-card.featured .rideal-blog-card-title {
            font-size: 28px;
          }
          .rideal-blog-card-title {
            font-size: 22px;
          }
        }

        .rideal-blog-card:hover .rideal-blog-card-title {
          color: #4ade80; /* Light green on hover */
        }
      `}</style>

      <section className="rideal-blog-section">
        <div className="rideal-blog-container">
          
          {/* Section Header */}
          <div className="rideal-blog-header reveal-up">
            <div className="rideal-blog-header-left">
              <span className="rideal-blog-subtitle">Latest Insights</span>
              <h2 className="rideal-blog-title">Explore Our Perspectives</h2>
            </div>
            <a href="#blog" className="rideal-blog-btn-all" aria-label="View All Posts">
              <span>View All Articles</span>
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" />
              </svg>
            </a>
          </div>

          {/* Premium Asymmetrical Grid */}
          <div className="rideal-blog-grid">
            {blogs.slice(0, 3).map((post, index) => (
              <a href="#blog" key={post.id || post._id} className={`rideal-blog-card reveal-up ${index === 0 ? 'featured' : ''}`}>
                
                {/* Image */}
                <img src={getBlogImage(post.image)} alt={post.title} className="rideal-blog-img" />
                
                {/* Category Badge */}
                <span 
                  className="rideal-blog-category-badge"
                  style={{ backgroundColor: getCategoryColor(post.category) }}
                >
                  {post.category}
                </span>

                {/* Card Content Overlay */}
                <div className="rideal-blog-content">
                  <div className="rideal-blog-meta">
                    <span>{post.date}</span>
                    <span className="rideal-blog-meta-dot"></span>
                    <span>{post.readTime || '5 min read'}</span>
                  </div>

                  <h3 className="rideal-blog-card-title">{post.title}</h3>
                </div>

              </a>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
