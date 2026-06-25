import React, { useState, useEffect } from 'react';

export default function Properties() {
  const [activeTab, setActiveTab] = useState('digital'); // 'digital', 'mobility', 'laundary', 'refresh'
  const [wishlist, setWishlist] = useState([]); // Array of card IDs clicked in wishlist
  const [dbProperties, setDbProperties] = useState([]);

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const staticProperties = {
    digital: [
      {
        id: 'd1',
        title: 'Social Media & Branding',
        location: 'RiDeal Digital Seva',
        badge: 'Branding',
        desc: 'Boost your brand presence on Instagram, Facebook, and LinkedIn. Includes complete content strategy, high-quality creatives, and monthly analytics reports.',
        price: '₹ 14,999',
        type: 'Per campaign',
        time: '1 week ago',
        owner: 'Amit Sen',
        ownerLocation: 'Campaign Manager',
        cover: (
          <div className="card-cover-art d-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <defs>
                <linearGradient id="d-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#16a34a" />
                  <stop offset="100%" stopColor="#15803d" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" fill="url(#d-grad-1)" />
              <circle cx="50" cy="50" r="25" stroke="rgba(255,255,255,0.15)" strokeWidth="8" fill="none" />
              <circle cx="50" cy="50" r="25" stroke="#ffffff" strokeWidth="4" fill="none" strokeDasharray="120 40" />
              <path d="M42 45 h16 M42 55 h12" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <circle cx="70" cy="30" r="8" fill="#ef4444" />
              <path d="M68 30 Q70 28 72 30 T70 32 Z" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'd2',
        title: 'E-Commerce SEO Optimization',
        location: 'RiDeal Digital Seva',
        badge: 'SEO',
        desc: 'Get your website on the first page of Google. Our technical SEO audit, high-DA backlink building, and keyword optimizations drive active sales.',
        price: '₹ 19,999',
        type: 'Per month',
        time: '3 days ago',
        owner: 'Sophia Verma',
        ownerLocation: 'SEO Specialist',
        cover: (
          <div className="card-cover-art d-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#d-grad-1)" />
              <path d="M15 80 L35 60 L55 65 L85 25" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.3" />
              <path d="M15 80 L35 60 L55 65 L85 25" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx="85" cy="25" r="5" fill="#ffffff" />
              <circle cx="85" cy="25" r="9" stroke="#ffffff" strokeWidth="1.5" fill="none" />
              <line x1="15" y1="80" x2="85" y2="80" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
              <line x1="15" y1="15" x2="15" y2="80" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'd3',
        title: 'Premium Logo Design',
        location: 'RiDeal Digital Seva',
        badge: 'Design',
        desc: 'Craft a stunning visual identity for your startup. Custom logo design, brand style guides, social media templates, and print-ready business card designs.',
        price: '₹ 9,999',
        type: 'Flat rate',
        time: '5 days ago',
        owner: 'Karan Johar',
        ownerLocation: 'Lead Designer',
        cover: (
          <div className="card-cover-art d-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#d-grad-1)" />
              <rect x="25" y="25" width="50" height="50" rx="10" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="none" />
              <path d="M35 35 H65 V65 Z" fill="rgba(255,255,255,0.15)" />
              <path d="M35 35 L65 65" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <circle cx="35" cy="35" r="6" fill="#ffffff" />
              <circle cx="65" cy="65" r="6" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'd4',
        title: 'Pay-Per-Click Ad Management',
        location: 'RiDeal Digital Seva',
        badge: 'Google Ads',
        desc: 'Maximize your marketing ROI with highly optimized Google Ads and Meta Ads campaigns. Includes target audience research and landing page design.',
        price: '₹ 24,999',
        type: 'Per month',
        time: '2 days ago',
        owner: 'Nisha Patel',
        ownerLocation: 'Ad Strategist',
        cover: (
          <div className="card-cover-art d-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#d-grad-1)" />
              <path d="M30 40 h20 l15-15 v50 l-15-15 h-20 z" fill="rgba(255,255,255,0.2)" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
              <path d="M72 40 Q78 50 72 60" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M78 30 Q88 50 78 70" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'd5',
        title: 'Local SEO & Citation Blast',
        location: 'RiDeal Digital Seva',
        badge: 'Local SEO',
        desc: 'Dominate local searches. Optimize your Google Business Profile (GBP), manage positive reviews, and build 100+ local directory citations.',
        price: '₹ 4,999',
        type: 'One-time',
        time: '6 days ago',
        owner: 'Raj Malhotra',
        ownerLocation: 'SEO Analyst',
        cover: (
          <div className="card-cover-art d-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#d-grad-1)" />
              <circle cx="50" cy="50" r="30" stroke="rgba(255,255,255,0.25)" strokeWidth="2" fill="none" />
              <circle cx="50" cy="50" r="15" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none" />
              <path d="M50 20 C40 20 35 28 35 38 C35 50 50 70 50 70 C50 70 65 50 65 38 C65 28 60 20 50 20 Z" fill="#ffffff" />
              <circle cx="50" cy="35" r="5" fill="#16a34a" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'd6',
        title: 'Influencer Marketing PR',
        location: 'RiDeal Digital Seva',
        badge: 'PR Growth',
        desc: 'Connect with micro and macro influencers in India to promote your product organically. We handle talent sourcing, negotiations, and tracking.',
        price: '₹ 34,999',
        type: 'Per campaign',
        time: '2 weeks ago',
        owner: 'Lisa Roy',
        ownerLocation: 'PR Relations',
        cover: (
          <div className="card-cover-art d-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#d-grad-1)" />
              <circle cx="30" cy="50" r="8" fill="rgba(255,255,255,0.2)" stroke="#ffffff" strokeWidth="2" />
              <circle cx="70" cy="50" r="8" fill="rgba(255,255,255,0.2)" stroke="#ffffff" strokeWidth="2" />
              <circle cx="50" cy="30" r="8" fill="rgba(255,255,255,0.2)" stroke="#ffffff" strokeWidth="2" />
              <circle cx="50" cy="70" r="8" fill="rgba(255,255,255,0.2)" stroke="#ffffff" strokeWidth="2" />
              <line x1="38" y1="50" x2="62" y2="50" stroke="#ffffff" strokeWidth="2.5" />
              <line x1="50" y1="38" x2="50" y2="62" stroke="#ffffff" strokeWidth="2.5" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      }
    ],
    mobility: [
      {
        id: 'm1',
        title: 'City Commute Daily Cab',
        location: 'RiDeal Mobility',
        badge: 'Daily Ride',
        desc: 'Affordable, air-conditioned hatchback and sedan rides across the city. Guaranteed verified drivers, transparent fares, and absolute safety.',
        price: '₹ 12',
        type: 'Per km',
        time: 'Daily service',
        owner: 'Vikram Singh',
        ownerLocation: 'Fleet Partner',
        cover: (
          <div className="card-cover-art m-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <defs>
                <linearGradient id="m-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#16a34a" />
                  <stop offset="100%" stopColor="#15803d" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" fill="url(#m-grad-1)" />
              <circle cx="50" cy="50" r="30" stroke="rgba(255,255,255,0.2)" strokeWidth="8" fill="none" />
              <path d="M20 70 C30 50, 70 50, 80 70" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="35" cy="40" r="4" fill="#ffffff" />
              <circle cx="65" cy="40" r="4" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'm2',
        title: 'Premium Corporate Sedan',
        location: 'RiDeal Mobility',
        badge: 'Business',
        desc: 'Travel in comfort with our premium, high-rated sedan and SUV fleet. Perfect for corporate travel, client meetings, and executive commutes.',
        price: '₹ 22',
        type: 'Per km',
        time: 'Daily service',
        owner: 'Rajesh Sharma',
        ownerLocation: 'Corporate Partner',
        cover: (
          <div className="card-cover-art m-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#m-grad-1)" />
              <path d="M15 65 L25 45 C30 42 35 40 40 40 L60 40 C65 40 70 42 75 45 L85 65 Z" fill="none" stroke="#ffffff" strokeWidth="4" />
              <circle cx="30" cy="65" r="8" fill="#ffffff" />
              <circle cx="70" cy="65" r="8" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'm3',
        title: 'Outstation Family Travel',
        location: 'RiDeal Mobility',
        badge: 'Outstation',
        desc: 'Plan weekend getaways with our reliable one-way or round-trip outstation cabs. Safe highway travel with experienced long-route drivers.',
        price: '₹ 14',
        type: 'Per km',
        time: 'Book ahead',
        owner: 'Gurpreet Singh',
        ownerLocation: 'Highway Partner',
        cover: (
          <div className="card-cover-art m-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#m-grad-1)" />
              <path d="M10 80 C30 40, 70 40, 90 80" stroke="rgba(255,255,255,0.4)" strokeWidth="6" fill="none" />
              <path d="M10 80 L90 80" stroke="#ffffff" strokeWidth="4" />
              <circle cx="50" cy="40" r="6" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'm4',
        title: 'Hourly Rental Packages',
        location: 'RiDeal Mobility',
        badge: 'Rental',
        desc: 'Book a cab by the hour to run all your errands. Keep the same car and driver with you as you visit multiple locations across town.',
        price: '₹ 349',
        type: 'Per hour',
        time: 'Instant booking',
        owner: 'Vijay Yadav',
        ownerLocation: 'City Rental Partner',
        cover: (
          <div className="card-cover-art m-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#m-grad-1)" />
              <circle cx="50" cy="50" r="30" stroke="#ffffff" strokeWidth="4" fill="none" />
              <path d="M50 25 V50 L65 60" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'm5',
        title: 'Airport Express Transfer',
        location: 'RiDeal Mobility',
        badge: 'Airport',
        desc: 'Ensure on-time airport drop-offs and hassle-free pickups. Includes 15 minutes of free waiting time and flight delay tracking.',
        price: '₹ 699',
        type: 'Flat rate',
        time: 'On-demand',
        owner: 'Anil Kumar',
        ownerLocation: 'Airport Partner',
        cover: (
          <div className="card-cover-art m-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#m-grad-1)" />
              <path d="M20 50 C40 50, 45 40, 50 25 C55 40, 60 50, 80 50 C60 55, 55 60, 50 85 C45 60, 40 55, 20 50 Z" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'm6',
        title: 'Eco-Friendly Electric Ride',
        location: 'RiDeal Mobility',
        badge: 'EV Cab',
        desc: 'Reduce your carbon footprint with our growing fleet of electric cabs. Quiet, clean, and highly economical zero-emission city transit.',
        price: '₹ 11',
        type: 'Per km',
        time: 'Instant booking',
        owner: 'Manoj Das',
        ownerLocation: 'EV Fleet Partner',
        cover: (
          <div className="card-cover-art m-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#m-grad-1)" />
              <path d="M50 15 L35 50 H48 L45 85 L65 45 H52 Z" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      }
    ],
    laundary: [
      {
        id: 'l1',
        title: 'Premium Wash & Fold',
        location: 'RiDeal Laundry India',
        badge: 'Wash & Fold',
        desc: 'Gentle cycle machine washing followed by professional folding. Uses premium, hypoallergenic detergents suitable for sensitive skin.',
        price: '₹ 99',
        type: 'Per kg',
        time: 'Same day',
        owner: 'Priya Sharma',
        ownerLocation: 'Laundry Manager',
        cover: (
          <div className="card-cover-art l-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <defs>
                <linearGradient id="l-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#16a34a" />
                  <stop offset="100%" stopColor="#15803d" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" fill="url(#l-grad-1)" />
              <circle cx="50" cy="45" r="22" stroke="rgba(255,255,255,0.6)" strokeWidth="3" fill="none" />
              <circle cx="50" cy="45" r="14" stroke="rgba(255,255,255,0.4)" strokeWidth="2" fill="none" />
              <circle cx="50" cy="45" r="5" fill="rgba(255,255,255,0.8)" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'l2',
        title: 'Dry Cleaning Express',
        location: 'RiDeal Laundry India',
        badge: 'Dry Clean',
        desc: 'Expert dry cleaning for delicate fabrics, designer sarees, wedding outfits, and formal suits with premium stain removal treatment.',
        price: '₹ 249',
        type: 'Per piece',
        time: '24 hours',
        owner: 'Rahul Mehta',
        ownerLocation: 'Dry Clean Expert',
        cover: (
          <div className="card-cover-art l-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#l-grad-1)" />
              <path d="M35 20 L50 35 L65 20" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M50 35 L50 80" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'l3',
        title: 'Premium Steam Ironing',
        location: 'RiDeal Laundry India',
        badge: 'Steam Press',
        desc: 'Wrinkle-free steam press for formal wear, shirts, trousers, and ethnic garments, delivered on hangers in protective bags.',
        price: '₹ 15',
        type: 'Per piece',
        time: 'Same day',
        owner: 'Sanjay Prasad',
        ownerLocation: 'Ironing Hub',
        cover: (
          <div className="card-cover-art l-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#l-grad-1)" />
              <path d="M25 65 H75 L65 40 H35 Z" fill="none" stroke="#ffffff" strokeWidth="3" />
              <path d="M35 40 Q50 25 65 40" fill="none" stroke="#ffffff" strokeWidth="2.5" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'l4',
        title: 'Curtain & Linen Care',
        location: 'RiDeal Laundry India',
        badge: 'Linen Wash',
        desc: 'Deep cleaning and sanitization for heavy curtains, bedsheets, blankets, and comforters. Returns them smelling fresh and dust-free.',
        price: '₹ 199',
        type: 'Per piece',
        time: '3 days ago',
        owner: 'Sunita Rao',
        ownerLocation: 'Home Linen Dept',
        cover: (
          <div className="card-cover-art l-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#l-grad-1)" />
              <path d="M20 30 C30 30, 40 20, 50 30 C60 40, 70 30, 80 30 V70 C70 70, 60 80, 50 70 C40 60, 30 70, 20 70 Z" fill="rgba(255,255,255,0.15)" stroke="#ffffff" strokeWidth="2.5" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'l5',
        title: 'Leather & Suede Care',
        location: 'RiDeal Laundry India',
        badge: 'Restoration',
        desc: 'Advanced restoration and dry cleaning for leather jackets, suede bags, and luxury items using special restorative oils.',
        price: '₹ 999',
        type: 'Per item',
        time: '5 days ago',
        owner: 'Albert D\'Souza',
        ownerLocation: 'Leather Expert',
        cover: (
          <div className="card-cover-art l-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#l-grad-1)" />
              <path d="M50 20 L75 30 V60 C75 75, 50 85, 50 85 C50 85, 25 75, 25 60 V30 Z" stroke="#ffffff" strokeWidth="3.5" fill="none" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'l6',
        title: 'Shoe Cleaning & Spa',
        location: 'RiDeal Laundry India',
        badge: 'Shoe Spa',
        desc: 'Deep cleaning, deodorizing, and stain removal for sneakers, canvas shoes, and premium leather boots. Hand-cleaned with care.',
        price: '₹ 349',
        type: 'Per pair',
        time: '2 days ago',
        owner: 'Kunal Shah',
        ownerLocation: 'Shoe Care Lead',
        cover: (
          <div className="card-cover-art l-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#l-grad-1)" />
              <rect x="25" y="45" width="50" height="25" rx="5" fill="none" stroke="#ffffff" strokeWidth="3" />
              <circle cx="40" cy="57" r="4" fill="#ffffff" />
              <circle cx="60" cy="57" r="4" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      }
    ],
    refresh: [
      {
        id: 'r1',
        title: 'Premium Button Mushrooms',
        location: 'RiFresh India',
        badge: 'Fresh Mushrooms',
        desc: 'Freshly harvested organic white button mushrooms, grown in hygienic climate-controlled farms. Rich in Vitamin D and essential antioxidants.',
        price: '₹ 80',
        type: 'Per 200g',
        time: 'Harvested today',
        owner: 'Verma Organic Farms',
        ownerLocation: 'Mushroom Cultivator',
        cover: (
          <div className="card-cover-art r-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <defs>
                <linearGradient id="r-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#16a34a" />
                  <stop offset="100%" stopColor="#15803d" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" fill="url(#r-grad-1)" />
              <path d="M30 60 C30 40, 70 40, 70 60 C60 60, 58 56, 50 56 C42 56, 40 60, 30 60 Z" fill="#ffffff" />
              <path d="M43 60 V78 C43 81, 46 84, 50 84 C54 84, 57 81, 57 78 V60" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'r2',
        title: 'Fresh Oyster Mushrooms',
        location: 'RiFresh India',
        badge: 'Exotic Mushrooms',
        desc: 'Delicate and flavorful grey oyster mushrooms, cultivated using organic straw substrate. Perfect for gourmet cooking and stir-fries.',
        price: '₹ 120',
        type: 'Per 200g',
        time: 'Harvested today',
        owner: 'Himalayan Fungi Hub',
        ownerLocation: 'Specialty Cultivator',
        cover: (
          <div className="card-cover-art r-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#r-grad-1)" />
              <path d="M35 55 C35 38, 65 38, 65 55 C57 55, 55 51, 48 51 C41 51, 39 55, 35 55 Z" fill="#ffffff" />
              <path d="M44 55 V75 C44 78, 46 80, 49 80 C52 80, 54 78, 54 75 V55" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M55 65 C55 53, 75 53, 75 65 C70 65, 69 62, 65 62 C61 62, 60 65, 55 65 Z" fill="#ffffff" opacity="0.8" />
              <path d="M61 65 V77 C61 79, 63 80, 65 80 C67 80, 69 79, 69 77 V65" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'r3',
        title: 'Exotic Mushroom Platter',
        location: 'RiFresh India',
        badge: 'Assorted Box',
        desc: 'A premium curated combo box containing button, oyster, and shiitake mushrooms. Freshly packed under strict sanitary standards.',
        price: '₹ 299',
        type: 'Per box (500g)',
        time: 'Fast delivery',
        owner: 'Green Earth Vendors',
        ownerLocation: 'Organic Supplier',
        cover: (
          <div className="card-cover-art r-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#r-grad-1)" />
              <rect x="25" y="55" width="50" height="25" rx="5" fill="none" stroke="#ffffff" strokeWidth="4" />
              <path d="M35 55 V40 H65 V55" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <circle cx="42" cy="48" r="6" fill="#ffffff" />
              <circle cx="58" cy="48" r="8" fill="#ffffff" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'r4',
        title: 'Fresh Organic Fruit Basket',
        location: 'RiFresh India',
        badge: 'Seasonal Fruits',
        desc: 'Sweet, crunchy apples and pears sourced directly from organic orchards in Himachal Pradesh. Free from wax coatings and synthetic chemical sprays.',
        price: '₹ 180',
        type: 'Per kg',
        time: 'Freshly packed',
        owner: 'Shimla Orchards Co.',
        ownerLocation: 'Fruit Partner',
        cover: (
          <div className="card-cover-art r-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#r-grad-1)" />
              <circle cx="50" cy="55" r="20" fill="none" stroke="#ffffff" strokeWidth="4" />
              <path d="M50 35 C52 30, 56 28, 60 28" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <path d="M46 32 C48 34, 48 37, 50 39" fill="none" stroke="#ffffff" strokeWidth="3" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'r5',
        title: 'Premium Leafy Greens Combo',
        location: 'RiFresh India',
        badge: 'Fresh Vegetables',
        desc: 'A crispy bunch of organic spinach, broccoli, coriander, and mint leaves, harvested and delivered in temperature-controlled bio-bags.',
        price: '₹ 99',
        type: 'Per bundle',
        time: '2-hour delivery',
        owner: 'Noida Urban Farms',
        ownerLocation: 'Vegetable Partner',
        cover: (
          <div className="card-cover-art r-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#r-grad-1)" />
              <path d="M50 80 V25" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <path d="M50 35 Q30 35 30 50 Q30 65 50 65" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <path d="M50 45 Q70 45 70 60 Q70 75 50 75" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      },
      {
        id: 'r6',
        title: 'Family Size Vegetable Box',
        location: 'RiFresh India',
        badge: 'Weekly Veggies',
        desc: 'An assortment of daily organic vegetables including potatoes, onions, tomatoes, carrots, and bell peppers. Ideal for a family of 4.',
        price: '₹ 349',
        type: 'Per box (5kg)',
        time: 'Order daily',
        owner: 'Krishi Organic Co-op',
        ownerLocation: 'Farmers Collective',
        cover: (
          <div className="card-cover-art r-theme">
            <svg viewBox="0 0 100 100" className="cover-svg-layer">
              <rect width="100" height="100" fill="url(#r-grad-1)" />
              <rect x="20" y="45" width="60" height="35" rx="4" fill="none" stroke="#ffffff" strokeWidth="4" />
              <line x1="20" y1="62" x2="80" y2="62" stroke="#ffffff" strokeWidth="3" />
              <path d="M30 45 C30 35, 40 32, 45 45 M55 45 C55 35, 65 32, 70 45" fill="none" stroke="#ffffff" strokeWidth="3" />
            </svg>
          </div>
        ),
        ownerAvatar: (
          <svg viewBox="0 0 100 100" className="owner-avatar-svg">
            <circle cx="50" cy="50" r="50" fill="#16a34a" />
            <circle cx="50" cy="40" r="20" fill="#ffffff" />
            <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        )
      }
    ]
  };

  const resolveCover = (card) => {
    if (card.coverKey && (card.coverKey.startsWith('http') || card.coverKey.startsWith('data:'))) {
      return (
        <div className="card-cover-art">
          <img src={card.coverKey} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      );
    }
    const cat = card.category === 'laundry' ? 'laundary' : card.category;
    const staticList = staticProperties[cat] || [];
    const found = staticList.find(item => item.id === card.coverKey || item.id === card.id);
    return found ? found.cover : (
      <div className="card-cover-art" style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}>
        <svg viewBox="0 0 100 100" className="cover-svg-layer">
          <rect width="100" height="100" fill="#cbd5e1" />
        </svg>
      </div>
    );
  };

  const resolveOwnerAvatar = (card) => {
    if (card.avatarKey && (card.avatarKey.startsWith('http') || card.avatarKey.startsWith('data:'))) {
      return <img src={card.avatarKey} alt={card.owner} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />;
    }
    const cat = card.category === 'laundry' ? 'laundary' : card.category;
    const staticList = staticProperties[cat] || [];
    const found = staticList.find(item => item.id === card.coverKey || item.id === card.id);
    return found ? found.ownerAvatar : (
      <svg viewBox="0 0 100 100" className="owner-avatar-svg">
        <circle cx="50" cy="50" r="50" fill="#64748b" />
        <circle cx="50" cy="40" r="20" fill="#ffffff" />
        <path d="M20 80 C20 60, 80 60, 80 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
      </svg>
    );
  };

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setDbProperties(data);
        }
      })
      .catch(err => console.error("Error fetching products", err));
  }, []);

  const propertiesData = dbProperties.length > 0 ? {
    digital: dbProperties.filter(p => p.category === 'digital').map(p => ({
      ...p,
      cover: resolveCover(p),
      ownerAvatar: resolveOwnerAvatar(p)
    })),
    mobility: dbProperties.filter(p => p.category === 'mobility').map(p => ({
      ...p,
      cover: resolveCover(p),
      ownerAvatar: resolveOwnerAvatar(p)
    })),
    laundary: dbProperties.filter(p => p.category === 'laundary' || p.category === 'laundry').map(p => ({
      ...p,
      cover: resolveCover(p),
      ownerAvatar: resolveOwnerAvatar(p)
    })),
    refresh: dbProperties.filter(p => p.category === 'refresh').map(p => ({
      ...p,
      cover: resolveCover(p),
      ownerAvatar: resolveOwnerAvatar(p)
    }))
  } : staticProperties;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        .daltech-properties-section {
          font-family: 'Outfit', sans-serif;
          margin: 0;
          padding: 80px 40px;
          box-sizing: border-box;
          background-color: transparent;
          position: relative;
          z-index: 5;
          text-align: center;
        }

        /* Centered Section Header */
        .daltech-properties-header {
          max-width: 800px;
          margin: 0 auto 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .daltech-properties-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #16a34a; /* Theme corporate green */
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 12px;
        }

        .daltech-properties-title {
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 800;
          line-height: 1.15;
          color: #0f172a;
          margin: 0 0 30px 0;
          text-transform: uppercase;
        }

        /* Filter Switcher Buttons Container (RiDeal Digital / RiDeal Mobility) */
        .daltech-properties-switcher {
          display: inline-flex;
          background-color: #f1f5f9; /* Slate 100 base container */
          border-radius: 6px;
          padding: 6px;
          box-shadow: 0 4px 15px rgba(15, 23, 42, 0.04);
          position: relative;
          z-index: 10;
        }

        .daltech-switcher-btn {
          padding: 14px 36px;
          font-size: 15px;
          font-weight: 700;
          border: none;
          background: none;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
          font-family: inherit;
        }

        /* Inactive Tab Styles */
        .daltech-switcher-btn.inactive {
          color: #64748b;
        }

        .daltech-switcher-btn.inactive:hover {
          color: #16a34a;
          background-color: rgba(16, 185, 129, 0.05);
        }

        /* Active Tab Digital Style (Theme green '#16a34a') */
        .daltech-switcher-btn.active-digital {
          background-color: #16a34a;
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(8, 56, 120, 0.25);
        }

        /* Active Tab Mobility Style (Theme Green '#178547') */
        .daltech-switcher-btn.active-mobility {
          background-color: #16a34a;
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(22, 163, 74, 0.25);
        }

        /* Active Tab Laundary Style */
        .daltech-switcher-btn.active-laundary {
          background-color: #16a34a;
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(22, 163, 74, 0.25);
        }

        /* Active Tab Refresh Style (Theme Red/Orange '#1E7D32') */
        .daltech-switcher-btn.active-refresh {
          background-color: #16a34a;
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(22, 163, 74, 0.25);
        }

        /* High Fidelity Listings Card Grid */
        .daltech-properties-grid {
          max-width: 1300px;
          margin: 50px auto 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          text-align: left;
        }

        /* Card Container styling - Dark Navy */
        .daltech-property-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          display: flex;
          flex-direction: column;
        }

        .daltech-property-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08), 0 0 1px rgba(15, 23, 42, 0.1);
          border-color: rgba(212,175,55,0.3);
        }

        /* Cover Image area with overlays */
        .property-card-cover {
          height: 230px;
          position: relative;
          width: 100%;
          overflow: hidden;
        }

        .card-cover-art {
          width: 100%;
          height: 100%;
          transition: transform 0.6s ease;
        }

        .daltech-property-card:hover .card-cover-art {
          transform: scale(1.08);
        }

        .cover-svg-layer {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Dark shadow overlay at the bottom of the image for white text contrast */
        .cover-image-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 80px;
          background: linear-gradient(to top, rgba(15, 23, 42, 0.85) 0%, transparent 100%);
          z-index: 2;
        }

        /* Owner detail row inside image */
        .cover-owner-row {
          position: absolute;
          bottom: 16px;
          left: 16px;
          z-index: 5;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cover-owner-pic {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 2px solid #ffffff;
          overflow: hidden;
          background-color: #f1f5f9;
        }

        .owner-avatar-svg {
          width: 100%;
          height: 100%;
        }

        .cover-owner-text {
          display: flex;
          flex-direction: column;
        }

        .cover-owner-name {
          font-size: 13px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1px;
        }

        .cover-owner-loc {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.85);
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .pin-outline-svg {
          width: 11px;
          height: 11px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
        }

        /* Wishlist Heart overlay inside image */
        .cover-heart-btn {
          position: absolute;
          bottom: 16px;
          right: 16px;
          z-index: 5;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: rgba(15, 23, 42, 0.45);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .cover-heart-btn:hover {
          transform: scale(1.1);
          background-color: rgba(15, 23, 42, 0.65);
        }

        .cover-heart-icon {
          width: 17px;
          height: 17px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.2;
          transition: all 0.3s ease;
        }

        /* Wishlist Heart Active state styling */
        .cover-heart-btn.active {
          color: #ef4444;
          background-color: #ffffff;
          border-color: #ffffff;
          box-shadow: 0 4px 10px rgba(239, 68, 68, 0.3);
        }

        .cover-heart-btn.active .cover-heart-icon {
          fill: #ef4444;
          stroke: #ef4444;
          animation: heart-pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        /* Card Content Area styling */
        .property-card-body {
          padding: 24px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .property-card-title {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 14px 0;
          transition: color 0.3s ease;
        }

        .daltech-property-card:hover .property-card-title {
          color: #16a34a; /* Hover title color set to theme corporate green */
        }

        /* Specs / Info Row */
        .property-card-info-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .property-location-tag {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: #64748b;
          font-weight: 600;
        }

        .pin-solid-svg {
          width: 14px;
          height: 14px;
          fill: none;
          stroke: #16a34a; /* Pinpoint indicator set to theme corporate green */
          stroke-width: 2.2;
          stroke-linecap: round;
        }

        /* Category badge style - Custom color mapped per brand theme */
        .property-category-badge {
          font-size: 11px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .property-category-badge.digital-badge {
          background-color: rgba(16, 185, 129, 0.15);
          color: #16a34a; /* green badge for Digital Seva */
        }

        .property-category-badge.mobility-badge {
          background-color: rgba(16, 185, 129, 0.15);
          color: #16a34a; /* Green badge for Mobility */
        }

        .property-category-badge.laundary-badge {
          background-color: rgba(16, 185, 129, 0.15);
          color: #16a34a; /* Corporate green badge for Laundry */
        }

        .property-category-badge.refresh-badge {
          background-color: rgba(16, 185, 129, 0.15);
          color: #16a34a; /* Corporate green badge for Refresh India */
        }

        .property-card-description {
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
          margin: 0;
          font-weight: 500;
        }

        /* Footer Row - Separated by thin border */
        .property-card-footer {
          border-top: 1px solid #e2e8f0;
          background-color: #f8fafc;
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .property-footer-price {
          font-size: 17px;
          font-weight: 800;
          color: #0f172a;
        }

        .property-footer-status {
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
          text-transform: capitalize;
        }

        .property-footer-time {
          font-size: 13px;
          color: #64748b;
          font-weight: 500;
        }

        /* Keyframes */
        @keyframes heart-pop {
          0% {
            transform: scale(0.6);
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
          }
        }

        /* Responsive Breakpoints */
        @media (max-width: 1080px) {
          .daltech-properties-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        @media (max-width: 820px) {
          .daltech-properties-section {
            padding: 60px 20px;
          }
        }

        @media (max-width: 720px) {
          .daltech-properties-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .daltech-switcher-btn {
            padding: 12px 24px;
            font-size: 14px;
          }
        }
      `}</style>

      <section className="daltech-properties-section">
        {/* Properties Section Header */}
        <div className="daltech-properties-header reveal-up">
          <span className="daltech-properties-subtitle">Our Multi-Vertical Ecosystem</span>
          <h2 className="daltech-properties-title">Premium Services Tailored For India</h2>

          {/* Filter Tab Switcher (RiDeal Digital Seva / RiDeal Mobility / RiDeal Laundry India / RiDeal Refresh India) */}
          <div className="daltech-properties-switcher">
            <button
              className={`daltech-switcher-btn ${activeTab === 'digital' ? 'active-digital' : 'inactive'}`}
              onClick={() => setActiveTab('digital')}
              aria-label="Filter RiDeal Digital Seva Services"
            >
              RiDeal Digital Seva
            </button>
            <button
              className={`daltech-switcher-btn ${activeTab === 'mobility' ? 'active-mobility' : 'inactive'}`}
              onClick={() => setActiveTab('mobility')}
              aria-label="Filter RiDeal Mobility Solutions"
            >
              RiDeal Mobility
            </button>
            <button
              className={`daltech-switcher-btn ${activeTab === 'laundary' ? 'active-laundary' : 'inactive'}`}
              onClick={() => setActiveTab('laundary')}
              aria-label="Filter RiDeal Laundry India"
            >
              RiDeal Laundry India
            </button>
            <button
              className={`daltech-switcher-btn ${activeTab === 'refresh' ? 'active-refresh' : 'inactive'}`}
              onClick={() => setActiveTab('refresh')}
              aria-label="Filter RiFresh India"
            >
              RiFresh India
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Grid Card Area */}
        <div className="daltech-properties-grid">
          {propertiesData[activeTab].slice(0, 3).map((card, idx) => {
            const getServiceLink = (tab) => {
              switch (tab) {
                case 'digital': return '#service-digital';
                case 'mobility': return '#service-mobility';
                case 'laundary': return '#service-laundary';
                case 'refresh': return '#service-refresh';
                default: return '#services';
              }
            };
            const link = getServiceLink(activeTab);
            return (
              <a 
                key={card.id} 
                href={link}
                className={`daltech-property-card reveal-up reveal-delay-${(idx % 3) + 1}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >

                {/* Top Cover area with dynamic SVG illustration */}
                <div className="property-card-cover">
                  {card.cover}
                  <div className="cover-image-overlay"></div>

                  {/* Wishlist heart overlay */}
                  <button
                    className={`cover-heart-btn ${wishlist.includes(card.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      toggleWishlist(card.id);
                    }}
                    aria-label="Add to Wishlist"
                  >
                    <svg className="cover-heart-icon" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                </div>

                {/* Main Card Body */}
                <div className="property-card-body">
                  <h3 className="property-card-title">{card.title}</h3>

                  <div className="property-card-info-row">
                    {/* Pinpoint location */}
                    <span className="property-location-tag">
                      <svg className="pin-solid-svg" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" fill="#ffffff" />
                      </svg>
                      {card.location}
                    </span>

                    {/* Category tag badge based on active slide theme */}
                    <span className={`property-category-badge ${
                      activeTab === 'digital' ? 'digital-badge' : 
                      activeTab === 'mobility' ? 'mobility-badge' : 
                      activeTab === 'laundary' ? 'laundary-badge' : 
                      'refresh-badge'
                    }`}>
                      {card.badge}
                    </span>
                  </div>

                  <p className="property-card-description">{card.desc}</p>
                </div>

              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
