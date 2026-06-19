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

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState('All');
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

  const categories = ['All', 'Digital Seva', 'Mobility', 'Laundry India', 'RiFresh India', 'RiDeal Enterprise'];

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

  const filteredPosts = activeFilter === 'All' 
    ? blogs 
    : blogs.filter(post => post.category === activeFilter);

  return (
    <>
      <style>{`
        /* Blog Page Layout and Styles */
        .rideal-blogpage-section {
          padding: 120px 40px;
          background-color: #f8fafc;
          font-family: 'Outfit', sans-serif;
          min-height: calc(100vh - 180px);
          position: relative;
        }

        .rideal-blogpage-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        /* Top Page Header */
        .rideal-blogpage-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 50px;
        }

        .rideal-blogpage-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #083878;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 15px;
          display: block;
        }

        .rideal-blogpage-title {
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 20px 0;
          text-transform: uppercase;
          line-height: 1.15;
          letter-spacing: -1px;
        }

        .rideal-blogpage-desc {
          font-size: 17px;
          color: #475569;
          line-height: 1.6;
          font-weight: 500;
        }

        /* Filter Pills list */
        .rideal-blogpage-filters {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 50px;
        }

        .rideal-blogpage-filter-pill {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          color: #475569;
          font-size: 14px;
          font-weight: 700;
          padding: 10px 22px;
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.02);
        }

        .rideal-blogpage-filter-pill:hover {
          border-color: #cbd5e1;
          color: #0f172a;
          transform: translateY(-1px);
        }

        .rideal-blogpage-filter-pill.active {
          background-color: #083878;
          border-color: #083878;
          color: #ffffff;
          box-shadow: 0 8px 16px rgba(8, 56, 120, 0.15);
        }

        /* Responsive Grid layout for cards */
        .rideal-blogpage-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          transition: all 0.3s ease;
        }

        @media (max-width: 1024px) {
          .rideal-blogpage-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 820px) {
          .rideal-blogpage-grid {
            grid-template-columns: 1fr;
          }
          .rideal-blogpage-section {
            padding: 80px 20px;
          }
          .rideal-blogpage-filters {
            margin-bottom: 35px;
            gap: 8px;
          }
          .rideal-blogpage-filter-pill {
            padding: 8px 16px;
            font-size: 13px;
          }
        }

        /* Card styles are imported from BlogSection but we repeat core ones to keep this component self-contained */
        .blogpage-card {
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

        .blogpage-card:hover {
          transform: translateY(-8px);
          border-color: rgba(8, 56, 120, 0.3);
          box-shadow: 0 20px 35px rgba(8, 56, 120, 0.08);
        }

        .blogpage-image-wrapper {
          position: relative;
          padding-top: 56.25%; /* 16:9 Aspect Ratio */
          overflow: hidden;
          background-color: #e2e8f0;
        }

        .blogpage-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .blogpage-card:hover .blogpage-img {
          transform: scale(1.06);
        }

        .blogpage-category-badge {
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

        .blogpage-content {
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .blogpage-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
          margin-bottom: 14px;
        }

        .blogpage-meta-dot {
          width: 4px;
          height: 4px;
          background-color: #cbd5e1;
          border-radius: 50%;
        }

        .blogpage-card-title {
          font-size: 19px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.4;
          margin: 0 0 12px 0;
          transition: color 0.3s ease;
        }

        .blogpage-card:hover .blogpage-card-title {
          color: #083878;
        }

        .blogpage-excerpt {
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
          margin-bottom: 24px;
          flex-grow: 1;
          font-weight: 500;
        }

        .blogpage-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #f1f5f9;
          padding-top: 18px;
          margin-top: auto;
        }

        .blogpage-author {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .blogpage-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid #e2e8f0;
        }

        .blogpage-author-info {
          display: flex;
          flex-direction: column;
        }

        .blogpage-author-name {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
        }

        .blogpage-author-role {
          font-size: 11px;
          font-weight: 600;
          color: #64748b;
        }

        .blogpage-read-link {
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

        .blogpage-read-link:hover {
          color: #062b5c;
          transform: translateX(2px);
        }

        .blogpage-read-link svg {
          width: 14px;
          height: 14px;
          stroke: currentColor;
          stroke-width: 2.5;
          fill: none;
        }

        /* Empty state style */
        .blogpage-no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 60px 20px;
          background: #ffffff;
          border-radius: 12px;
          border: 1px dashed #cbd5e1;
          color: #64748b;
          font-weight: 600;
        }
      `}</style>

      <section className="rideal-blogpage-section">
        <div className="rideal-blogpage-container">
          
          {/* Header */}
          <div className="rideal-blogpage-header reveal-up">
            <span className="rideal-blogpage-subtitle">Rideal Publications</span>
            <h1 className="rideal-blogpage-title">The RiDeal Blog</h1>
            <p className="rideal-blogpage-desc">
              Stay updated with news, technical guides, lifestyle recommendations, and expert perspectives across all our active business verticals.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="rideal-blogpage-filters reveal-up reveal-delay-1">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className={`rideal-blogpage-filter-pill ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Cards Grid */}
          <div className="rideal-blogpage-grid">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <div key={post.id} className="blogpage-card reveal-up">
                  
                  <div className="blogpage-image-wrapper">
                    <img src={getBlogImage(post.image)} alt={post.title} className="blogpage-img" />
                    <span 
                      className="blogpage-category-badge"
                      style={{ backgroundColor: getCategoryColor(post.category) }}
                    >
                      {post.category}
                    </span>
                  </div>

                  <div className="blogpage-content">
                    <div className="blogpage-meta">
                      <span>{post.date}</span>
                      <span className="blogpage-meta-dot"></span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="blogpage-card-title">{post.title}</h3>
                    <p className="blogpage-excerpt">{post.excerpt}</p>

                    <div className="blogpage-footer">

                      <a 
                        href="#contact"
                        className="blogpage-read-link"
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
              ))
            ) : (
              <div className="blogpage-no-results">
                No blog posts found under this category.
              </div>
            )}
          </div>

        </div>
      </section>
    </>
  );
}
