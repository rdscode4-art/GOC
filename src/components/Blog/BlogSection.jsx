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
      if (imageKey && (imageKey.startsWith('http') || imageKey.startsWith('data:'))) {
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
      case 'Digital Seva': return '#083878';
      case 'Mobility': return '#178547';
      case 'Laundry India': return '#0F172B';
      case 'RiFresh India': return '#1E7D32';
      case 'RiDeal Enterprise': return '#ec4899';
      default: return '#083878';
    }
  };

  return (
    <>
      <style>{`
        /* Blog Section Styles */
        .rideal-blog-section {
          padding: 80px 40px;
          background-color: #f8fafc;
          font-family: 'Outfit', sans-serif;
          position: relative;
          z-index: 5;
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

        .rideal-blog-header-left {
          max-width: 600px;
        }

        .rideal-blog-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #083878;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 12px;
          display: block;
        }

        .rideal-blog-title {
          font-size: clamp(26px, 3.2vw, 42px);
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          text-transform: uppercase;
          line-height: 1.15;
          letter-spacing: -0.5px;
        }

        .rideal-blog-btn-all {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #083878;
          color: #ffffff;
          padding: 14px 28px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 4px 12px rgba(8, 56, 120, 0.15);
        }

        .rideal-blog-btn-all:hover {
          background-color: #062b5c;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(8, 56, 120, 0.25);
        }

        .rideal-blog-btn-all svg {
          width: 16px;
          height: 16px;
          stroke: currentColor;
          stroke-width: 2.5;
          fill: none;
          transition: transform 0.25s ease;
        }

        .rideal-blog-btn-all:hover svg {
          transform: translateX(3px);
        }

        /* 3-Column Grid for Blog Posts */
        .rideal-blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        @media (max-width: 1024px) {
          .rideal-blog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 820px) {
          .rideal-blog-grid {
            grid-template-columns: 1fr;
          }
          .rideal-blog-section {
            padding: 60px 20px;
          }
          .rideal-blog-header {
            flex-direction: column;
            align-items: flex-start;
            margin-bottom: 35px;
          }
        }

        /* Premium Blog Card styling */
        .rideal-blog-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(15, 23, 42, 0.02);
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .rideal-blog-card:hover {
          transform: translateY(-8px);
          border-color: rgba(8, 56, 120, 0.3);
          box-shadow: 0 20px 35px rgba(8, 56, 120, 0.08);
        }

        /* Blog Card Image and Badge container */
        .rideal-blog-image-wrapper {
          position: relative;
          padding-top: 56.25%; /* 16:9 Aspect Ratio */
          overflow: hidden;
          background-color: #e2e8f0;
        }

        .rideal-blog-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .rideal-blog-card:hover .rideal-blog-img {
          transform: scale(1.06);
        }

        .rideal-blog-category-badge {
          position: absolute;
          top: 15px;
          left: 15px;
          color: #ffffff;
          padding: 6px 14px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-radius: 20px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        /* Blog Card Content */
        .rideal-blog-content {
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .rideal-blog-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
          margin-bottom: 14px;
        }

        .rideal-blog-meta-dot {
          width: 4px;
          height: 4px;
          background-color: #cbd5e1;
          border-radius: 50%;
        }

        .rideal-blog-card-title {
          font-size: 19px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.4;
          margin: 0 0 12px 0;
          transition: color 0.3s ease;
        }

        .rideal-blog-card:hover .rideal-blog-card-title {
          color: #083878;
        }

        .rideal-blog-excerpt {
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
          margin-bottom: 24px;
          flex-grow: 1;
          font-weight: 500;
        }

        /* Bottom Row - Author Info and Trigger */
        .rideal-blog-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #f1f5f9;
          padding-top: 18px;
          margin-top: auto;
        }

        .rideal-blog-author {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .rideal-blog-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid #e2e8f0;
        }

        .rideal-blog-author-info {
          display: flex;
          flex-direction: column;
        }

        .rideal-blog-author-name {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
        }

        .rideal-blog-author-role {
          font-size: 11px;
          font-weight: 600;
          color: #64748b;
        }

        .rideal-blog-read-link {
          font-size: 13px;
          font-weight: 700;
          color: #083878;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          transition: color 0.3s ease, transform 0.2s ease;
          border: none;
          background: none;
          padding: 0;
        }

        .rideal-blog-read-link:hover {
          color: #062b5c;
          transform: translateX(2px);
        }

        .rideal-blog-read-link svg {
          width: 14px;
          height: 14px;
          stroke: currentColor;
          stroke-width: 2.5;
          fill: none;
        }

        /* Modal Overlay - Glassmorphism */
        .rideal-blog-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: modalFadeIn 0.3s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        /* Modal Container */
        .rideal-blog-modal {
          background-color: #ffffff;
          width: 100%;
          max-width: 800px;
          max-height: 85vh;
          border-radius: 16px;
          box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          position: relative;
          animation: modalSlideUp 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        .rideal-blog-modal-header-img {
          position: relative;
          height: 280px;
          width: 100%;
          flex-shrink: 0;
        }

        .rideal-blog-modal-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .rideal-blog-modal-img-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(15, 23, 42, 0.3) 0%, rgba(15, 23, 42, 0.7) 100%);
        }

        /* Float close button inside header image area */
        .rideal-blog-modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: rgba(15, 23, 42, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .rideal-blog-modal-close:hover {
          background-color: #ef4444;
          color: #ffffff;
          transform: rotate(90deg);
          border-color: #ef4444;
        }

        .rideal-blog-modal-header-text {
          position: absolute;
          bottom: 25px;
          left: 30px;
          right: 30px;
          color: #ffffff;
        }

        .rideal-blog-modal-category {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          padding: 4px 10px;
          border-radius: 4px;
          margin-bottom: 10px;
        }

        .rideal-blog-modal-title {
          font-size: clamp(20px, 2.8vw, 28px);
          font-weight: 800;
          line-height: 1.25;
          margin: 0 0 10px 0;
        }

        .rideal-blog-modal-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 600;
        }

        /* Modal Body Scrollable content */
        .rideal-blog-modal-body {
          padding: 30px;
          overflow-y: auto;
          line-height: 1.7;
          color: #334155;
          font-size: 15px;
        }

        .rideal-blog-modal-body p {
          margin-bottom: 18px;
        }

        .rideal-blog-modal-body p:last-child {
          margin-bottom: 0;
        }

        .rideal-blog-modal-author-strip {
          display: flex;
          align-items: center;
          gap: 12px;
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 16px 20px;
          margin-top: 30px;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 600px) {
          .rideal-blog-modal {
            max-height: 95vh;
          }
          .rideal-blog-modal-header-img {
            height: 200px;
          }
          .rideal-blog-modal-header-text {
            bottom: 15px;
            left: 20px;
            right: 20px;
          }
          .rideal-blog-modal-body {
            padding: 20px;
          }
        }
      `}</style>

      <section className="rideal-blog-section">
        <div className="rideal-blog-container">
          
          {/* Section Header */}
          <div className="rideal-blog-header reveal-up">
            <div className="rideal-blog-header-left">
              <span className="rideal-blog-subtitle">Company Insights</span>
              <h2 className="rideal-blog-title">Latest Services Articles</h2>
            </div>
            <a href="#blog" className="rideal-blog-btn-all" aria-label="View All Posts">
              <span>View All Blogs</span>
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" />
              </svg>
            </a>
          </div>

          {/* 3 Grid Blog Cards (taking the first 3 service posts for home page) */}
          <div className="rideal-blog-grid">
            {blogs.slice(0, 3).map((post) => (
              <div key={post.id || post._id} className="rideal-blog-card reveal-up">
                
                {/* Image Wrap */}
                <div className="rideal-blog-image-wrapper">
                  <img src={getBlogImage(post.image)} alt={post.title} className="rideal-blog-img" />
                  <span 
                    className="rideal-blog-category-badge"
                    style={{ backgroundColor: getCategoryColor(post.category) }}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="rideal-blog-content">
                  <div className="rideal-blog-meta">
                    <span>{post.date}</span>
                    <span className="rideal-blog-meta-dot"></span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="rideal-blog-card-title">{post.title}</h3>
                  <p className="rideal-blog-excerpt">{post.excerpt}</p>

                  {/* Card Footer */}
                  <div className="rideal-blog-footer">

                    <a 
                      href="#contact"
                      className="rideal-blog-read-link"
                      aria-label={`Contact about ${post.title}`}
                    >
                      <span>Read More</span>
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" />
                      </svg>
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
