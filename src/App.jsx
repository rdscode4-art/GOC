import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header/Header.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Team from './pages/Team.jsx';
import RiDealDigital from './pages/DetailedServices.jsx';
import MobilityServices from './pages/MobilityServices.jsx';
import LaundaryServices from './pages/LaundaryServices.jsx';
import RefreshServices from './pages/RefreshServices.jsx';
import Blog from './pages/Blog.jsx';
import Footer from './components/Footer/Footer.jsx';
import ScrollToTop from './components/ScrollToTop/ScrollToTop.jsx';
import CustomCursor from './components/CustomCursor/CustomCursor.jsx';
import AdminPanel from './components/Admin/AdminPanel.jsx';

export default function App() {
    const [currentPage, setCurrentPage] = useState('home');

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            
            const pageRoutes = {
                '#about': 'about',
                '#contact': 'contact',
                '#team': 'team',
                '#blog': 'blog',
                '#service-digital': 'service-digital',
                '#service-mobility': 'service-mobility',
                '#service-laundary': 'service-laundary',
                '#service-refresh': 'service-refresh',
                '#admin': 'admin'
            };

            if (pageRoutes[hash]) {
                setCurrentPage(pageRoutes[hash]);
                window.scrollTo({ top: 0, behavior: 'instant' });
            } else if (hash === '' || hash === '#home') {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'instant' });
            } else {
                // It's an in-page section anchor (e.g., #services)
                setCurrentPage('home');
                // Do NOT scrollTo top, let the browser handle anchor jumping
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        handleHashChange();

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            const handleIntersection = (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            };

            const observer = new IntersectionObserver(handleIntersection, {
                root: null,
                rootMargin: '0px 0px -50px 0px',
                threshold: 0.1
            });

            const elements = document.querySelectorAll(
                '.reveal-fade, .reveal-up, .reveal-left, .reveal-right, .reveal-scale'
            );
            elements.forEach(el => observer.observe(el));

            return () => {
                elements.forEach(el => observer.unobserve(el));
            };
        }, 150);

        return () => clearTimeout(timer);
    }, [currentPage]);

    const renderPage = () => {
        switch (currentPage) {
            case 'about': return <About />;
            case 'contact': return <Contact />;
            case 'team': return <Team />;
            case 'blog': return <Blog />;
            case 'service-digital': return <RiDealDigital />;
            case 'service-mobility': return <MobilityServices />;
            case 'service-laundary': return <LaundaryServices />;
            case 'service-refresh': return <RefreshServices />;
            case 'admin': return <AdminPanel />;
            default: return <Home />;
        }
    };

    const getPageSEO = () => {
        switch (currentPage) {
            case 'about': return { title: "About Us | RiDeal Group", desc: "Learn more about RiDeal Group, our vision, and our mission to provide innovative services." };
            case 'contact': return { title: "Contact Us | RiDeal Group", desc: "Get in touch with RiDeal Group for support, inquiries, and partnerships." };
            case 'team': return { title: "Our Team | RiDeal Group", desc: "Meet the talented professionals and experts behind RiDeal Group." };
            case 'blog': return { title: "Blog & Insights | RiDeal Group", desc: "Read the latest news, articles, and updates from the RiDeal ecosystem." };
            case 'service-digital': return { title: "Digital Seva | RiDeal Group", desc: "Comprehensive digital marketing and IT solutions by RiDeal Digital Seva." };
            case 'service-mobility': return { title: "RiDeal Mobility | Ride Booking", desc: "Smart mobility, quick daily cab bookings, and reliable transportation services." };
            case 'service-laundary': return { title: "Laundry India | RiDeal Group", desc: "Clean, modern laundry and dry-cleaning solutions at your doorstep." };
            case 'service-refresh': return { title: "RiFresh India | Organic & Fresh", desc: "Farm-fresh organic produce and premium food delivery services." };
            case 'admin': return { title: "Admin Portal | RiDeal Group", desc: "Secure administrative portal." };
            default: return { title: "RiDeal Group - Digital, Mobility, Laundry & Fresh Deliveries", desc: "RiDeal Group brings innovation, technology, and convenience directly to your fingertips. Scaling your digital presence, smart mobility, modern laundry care, and premium food delivery." };
        }
    };

    const seo = getPageSEO();

    return (
        <>
            <Helmet>
                <title>{seo.title}</title>
                <meta name="description" content={seo.desc} />
                <meta property="og:title" content={seo.title} />
                <meta property="og:description" content={seo.desc} />
                <meta name="twitter:title" content={seo.title} />
                <meta name="twitter:description" content={seo.desc} />
            </Helmet>
            <style>{`
        /* Global Page styling */
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          margin: 0;
          padding: 0;
          background-color: #ffffff;
          color: #1e293b;
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #f8fafc;
        }

        ::-webkit-scrollbar-thumb {
          background: #16a34a;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #34d399;
        }

        /* Page transition */
        main {
          animation: pageFadeIn 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          will-change: transform, opacity;
        }

        @keyframes pageFadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .page-with-header-padding {
          padding-top: 100px; /* Desktop Header Height */
        }

        @media (max-width: 820px) {
          .page-with-header-padding {
            padding-top: 80px; /* Mobile Header Height */
          }
        }
      `}</style>

            {/* Corporate Double-Decker Sticky Header */}
            {currentPage !== 'admin' && <Header currentPage={currentPage} />}

            {/* Platform Main Section */}
            <main key={currentPage} className={['about', 'contact', 'team', 'blog'].includes(currentPage) ? 'page-with-header-padding' : ''}>
                {renderPage()}
            </main>

            {/* Global Footer */}
            {currentPage !== 'admin' && <Footer />}

            {/* Scroll To Top Button */}
            {currentPage !== 'admin' && <ScrollToTop />}

            {/* Custom Cursor Trailing Pointer */}
            <CustomCursor />
        </>
    );
}

