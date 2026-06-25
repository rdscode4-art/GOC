import React, { useState, useEffect } from 'react';

// API Configuration
const API_BASE = 'http://localhost:5000/api';

export default function AdminPanel() {
  const [token, setToken] = useState(localStorage.getItem('admin_token') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Data States
  const [overviewStats, setOverviewStats] = useState({});
  const [globalContent, setGlobalContent] = useState([]);
  const [services, setServices] = useState([]);
  const [stats, setStats] = useState([]);
  const [skills, setSkills] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [products, setProducts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [teammembers, setTeammembers] = useState([]);

  // Editor states (for creating/editing)
  const [editingItem, setEditingItem] = useState(null); // { type: 'blog'/'product'/etc, data: ... }
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Auto-clear toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Check token validity on mount
  useEffect(() => {
    if (token) {
      fetch(`${API_BASE}/admin/verify`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => {
        if (!res.ok) throw new Error('Session expired');
        return res.json();
      })
      .then(data => {
        showToast(`Welcome back, ${data.admin.username}!`);
      })
      .catch(() => {
        handleLogout();
      });
    }
  }, [token]);

  // Load active tab data
  useEffect(() => {
    if (!token) return;
    fetchDataForTab(activeTab);
  }, [token, activeTab]);

  async function fetchDataForTab(tab) {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      
      if (tab === 'overview') {
        const [c, s, st, sk, cert, t, p, b, f, inq, tm] = await Promise.all([
          fetch(`${API_BASE}/content`).then(r => r.json()),
          fetch(`${API_BASE}/services`).then(r => r.json()),
          fetch(`${API_BASE}/stats`).then(r => r.json()),
          fetch(`${API_BASE}/skills`).then(r => r.json()),
          fetch(`${API_BASE}/certificates`).then(r => r.json()),
          fetch(`${API_BASE}/testimonials`).then(r => r.json()),
          fetch(`${API_BASE}/products`).then(r => r.json()),
          fetch(`${API_BASE}/blogs`).then(r => r.json()),
          fetch(`${API_BASE}/faqs`).then(r => r.json()),
          fetch(`${API_BASE}/inquiries`, { headers }).then(r => r.json()),
          fetch(`${API_BASE}/teammembers`).then(r => r.json())
        ]);
        setOverviewStats({
          globalContentCount: c.length || 0,
          servicesCount: s.length || 0,
          statsCount: st.length || 0,
          skillsCount: sk.length || 0,
          certsCount: cert.length || 0,
          testimonialsCount: t.length || 0,
          productsCount: p.length || 0,
          blogsCount: b.length || 0,
          faqsCount: f.length || 0,
          inquiriesCount: inq.length || 0,
          teamCount: tm.length || 0
        });
      } else if (tab === 'global') {
        const res = await fetch(`${API_BASE}/content`);
        setGlobalContent(await res.json());
      } else if (tab === 'services') {
        const res = await fetch(`${API_BASE}/services`);
        setServices(await res.json());
      } else if (tab === 'stats') {
        const res = await fetch(`${API_BASE}/stats`);
        setStats(await res.json());
      } else if (tab === 'skills') {
        const res = await fetch(`${API_BASE}/skills`);
        setSkills(await res.json());
      } else if (tab === 'certificates') {
        const res = await fetch(`${API_BASE}/certificates`);
        setCertificates(await res.json());
      } else if (tab === 'testimonials') {
        const res = await fetch(`${API_BASE}/testimonials`);
        setTestimonials(await res.json());
      } else if (tab === 'products') {
        const res = await fetch(`${API_BASE}/products`);
        setProducts(await res.json());
      } else if (tab === 'blogs') {
        const res = await fetch(`${API_BASE}/blogs`);
        setBlogs(await res.json());
      } else if (tab === 'faqs') {
        const res = await fetch(`${API_BASE}/faqs`);
        setFaqs(await res.json());
      } else if (tab === 'inquiries') {
        const res = await fetch(`${API_BASE}/inquiries`, { headers });
        setInquiries(await res.json());
      } else if (tab === 'teammembers') {
        const res = await fetch(`${API_BASE}/teammembers`);
        setTeammembers(await res.json());
      }
    } catch (err) {
      showToast('Error loading data: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoginError('');
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      
      localStorage.setItem('admin_token', data.token);
      setToken(data.token);
      showToast('Logged in successfully!');
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoading(false);
    }
  };

  function handleLogout() {
    localStorage.removeItem('admin_token');
    setToken('');
    showToast('Logged out successfully.');
  };

  // Generic Save / Update handler
  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    const type = editingItem.type;
    const isEdit = !!editingItem.data._id;
    const url = isEdit 
      ? `${API_BASE}/${type}/${editingItem.data._id}`
      : `${API_BASE}/${type}`;
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editingItem.data)
      });
      
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.message || 'Action failed');

      showToast(`${type.toUpperCase()} saved successfully!`);
      setModalOpen(false);
      setEditingItem(null);
      fetchDataForTab(activeTab);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Generic Delete handler
  const handleDelete = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/${type}/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.message || 'Deletion failed');

      showToast(`${type.toUpperCase()} deleted successfully.`);
      fetchDataForTab(activeTab);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Open Create/Edit modal
  const openEditor = (type, item = null) => {
    let initialData = {};
    if (item) {
      initialData = { ...item };
    } else {
      // Default blank templates
      if (type === 'services') initialData = { title: '', subtitle: '', hashRoute: '' };
      else if (type === 'stats') initialData = { value: '', unit: '', label: '' };
      else if (type === 'skills') initialData = { name: '', percentage: 80 };
      else if (type === 'certificates') initialData = { id: '', title: '', authority: '', regNo: '', date: '', scope: '', status: '', badgeColor: '#16a34a', hasPreview: true, previewImg: '', aspectRatio: '1/1', iconKey: '' };
      else if (type === 'testimonials') initialData = { text: '', name: '', role: '' };
      else if (type === 'products') initialData = { id: '', title: '', location: '', badge: '', desc: '', price: '', type: '', time: 'Daily service', owner: '', ownerLocation: '', category: 'digital', coverKey: '', avatarKey: 'default' };
      else if (type === 'blogs') initialData = { title: '', category: '', excerpt: '', image: '', date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), readTime: '5 min read', author: { name: '', avatar: '', role: '' }, content: '' };
      else if (type === 'faqs') initialData = { question: '', answer: '' };
      else if (type === 'teammembers') initialData = { name: '', role: '', initials: '', linkedin: '#linkedin', twitter: '#twitter' };
    }
    setEditingItem({ type, data: initialData });
    setModalOpen(true);
  };

  // Handle nested object changes e.g. author.name
  const handleNestedFieldChange = (parent, field, val) => {
    setEditingItem(prev => ({
      ...prev,
      data: {
        ...prev.data,
        [parent]: {
          ...prev.data[parent],
          [field]: val
        }
      }
    }));
  };

  // Render Login view
  if (!token) {
    return (
      <div className="admin-login-wrapper">
        <style>{`
          .admin-login-wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: calc(100vh - 160px);
            padding: 40px 20px;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            font-family: 'Outfit', sans-serif;
          }
          .login-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
            border: 1px solid rgba(16, 185, 129, 0.15);
            padding: 40px;
            width: 100%;
            max-width: 440px;
            transition: all 0.3s ease;
          }
          .login-logo {
            font-size: 26px;
            font-weight: 800;
            color: #0f172a;
            text-align: center;
            margin-bottom: 8px;
            letter-spacing: -0.5px;
          }
          .login-logo span {
            color: #16a34a;
          }
          .login-subtitle {
            font-size: 14px;
            color: #64748b;
            text-align: center;
            margin-bottom: 30px;
            font-weight: 500;
          }
          .form-group {
            margin-bottom: 20px;
            display: flex;
            flex-direction: column;
          }
          .form-group label {
            font-size: 13px;
            font-weight: 700;
            color: #334155;
            margin-bottom: 8px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .form-group input {
            padding: 12px 16px;
            border-radius: 10px;
            border: 1px solid #cbd5e1;
            font-family: 'Outfit', sans-serif;
            font-size: 15px;
            transition: all 0.3s;
            outline: none;
          }
          .form-group input:focus {
            border-color: #16a34a;
            box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
          }
          .error-msg {
            background-color: #fef2f2;
            border-left: 4px solid #ef4444;
            color: #991b1b;
            padding: 12px;
            font-size: 14px;
            border-radius: 6px;
            margin-bottom: 20px;
            font-weight: 500;
          }
          .login-btn {
            background: linear-gradient(135deg, #16a34a 0%, #059669 100%);
            color: white;
            border: none;
            padding: 14px;
            font-size: 16px;
            font-weight: 700;
            border-radius: 10px;
            cursor: pointer;
            width: 100%;
            transition: all 0.3s;
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
          }
          .login-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(16, 185, 129, 0.35);
          }
          .login-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }
        `}</style>
        <div className="login-card">
          <div className="login-logo">RiDeal<span>Group</span> Admin</div>
          <div className="login-subtitle">Secured Database Management Console</div>
          
          {loginError && <div className="error-msg">{loginError}</div>}
          
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text" 
                placeholder="Enter admin username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            
            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Render Dashboard panel
  return (
    <div className="admin-dashboard-container">
      <style>{`
        .admin-dashboard-container {
          min-height: 100vh;
          background-color: #f1f5f9;
          font-family: 'Outfit', sans-serif;
          display: flex;
          flex-direction: column;
        }
        
        /* Toast Alert */
        .admin-toast {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1000;
          padding: 14px 24px;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          animation: slideUp 0.3s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .toast-success { background-color: #16a34a; }
        .toast-error { background-color: #ef4444; }
        
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* Top Bar */
        .admin-header-bar {
          background-color: #0f172a;
          color: white;
          padding: 16px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #16a34a;
        }
        .admin-header-logo {
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .admin-header-logo span { color: #16a34a; }
        
        .admin-profile-section {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .admin-username-badge {
          background-color: rgba(16, 185, 129, 0.2);
          color: #34d399;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          border: 1px solid rgba(16, 185, 129,0.3);
        }
        .logout-btn {
          background-color: transparent;
          border: 1px solid rgba(255,255,255,0.2);
          color: #94a3b8;
          padding: 6px 14px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          font-size: 13px;
          transition: all 0.2s;
        }
        .logout-btn:hover {
          background-color: #ef4444;
          color: white;
          border-color: #ef4444;
        }

        /* Dashboard Grid Layout */
        .admin-layout-grid {
          display: grid;
          grid-template-columns: 240px 1fr;
          flex-grow: 1;
        }
        
        /* Sidebar Navigation */
        .admin-sidebar {
          background-color: #1e293b;
          border-right: 1px solid #cbd5e1;
          padding: 24px 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .sidebar-nav-btn {
          width: 100%;
          text-align: left;
          padding: 12px 16px;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-size: 14px;
          font-weight: 600;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sidebar-nav-btn:hover {
          background-color: rgba(255, 255, 255, 0.05);
          color: white;
        }
        .sidebar-nav-btn.active {
          background-color: #16a34a;
          color: white;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
        }

        /* Content Area */
        .admin-main-content {
          padding: 40px;
          max-width: 1300px;
          width: 100%;
          margin: 0 auto;
        }
        .tab-title-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        .tab-title-row h1 {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.5px;
        }
        .add-new-btn {
          background-color: #16a34a;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
          font-size: 14px;
          box-shadow: 0 4px 10px rgba(16, 185, 129,0.25);
          transition: all 0.2s;
        }
        .add-new-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(16, 185, 129,0.35);
        }

        /* Overview Tab Cards */
        .overview-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }
        .overview-card {
          background: white;
          border-radius: 16px;
          padding: 24px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
          display: flex;
          flex-direction: column;
        }
        .overview-card-val {
          font-size: 32px;
          font-weight: 800;
          color: #16a34a;
          margin-bottom: 4px;
        }
        .overview-card-label {
          font-size: 14px;
          color: #64748b;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Table & Lists layout */
        .admin-table-container {
          background: white;
          border-radius: 16px;
          border: 1px solid #cbd5e1;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
          overflow: hidden;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-table th {
          background-color: #f8fafc;
          padding: 16px;
          font-size: 13px;
          font-weight: 700;
          color: #475569;
          text-transform: uppercase;
          border-bottom: 1px solid #e2e8f0;
        }
        .admin-table td {
          padding: 16px;
          font-size: 14px;
          color: #334155;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: middle;
        }
        .admin-table tr:last-child td {
          border-bottom: none;
        }
        
        /* Action Buttons */
        .action-cell {
          display: flex;
          gap: 8px;
        }
        .btn-icon {
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 700;
          border-radius: 6px;
          cursor: pointer;
          border: none;
        }
        .btn-edit {
          background-color: #dcfce7;
          color: #16a34a;
        }
        .btn-edit:hover { background-color: #bbf7d0; }
        
        .btn-delete {
          background-color: #fee2e2;
          color: #dc2626;
        }
        .btn-delete:hover { background-color: #fecaca; }

        /* Badge component */
        .status-badge {
          padding: 4px 8px;
          font-size: 11px;
          font-weight: 700;
          border-radius: 6px;
          display: inline-block;
        }

        /* Modal Overlay & Forms */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          padding: 20px;
        }
        .modal-window {
          background: white;
          border-radius: 20px;
          width: 100%;
          max-width: 650px;
          max-height: 85vh;
          overflow-y: auto;
          box-shadow: 0 20px 25px -5px rgba(0,0,0,0.15);
          display: flex;
          flex-direction: column;
        }
        .modal-header {
          padding: 20px 24px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .modal-header h3 {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
        }
        .modal-close-btn {
          background: transparent;
          border: none;
          font-size: 24px;
          color: #64748b;
          cursor: pointer;
        }
        .modal-form {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .modal-footer {
          padding: 16px 24px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          background-color: #f8fafc;
        }
        .btn-cancel {
          background-color: #e2e8f0;
          color: #475569;
          border: none;
          padding: 10px 18px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-submit {
          background-color: #16a34a;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
        }
        
        /* Grid layout for form fields */
        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        
        .form-input-field {
          padding: 10px 14px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          outline: none;
        }
        .form-input-field:focus {
          border-color: #16a34a;
        }
        textarea.form-input-field {
          min-height: 120px;
          resize: vertical;
        }
        
        /* Global texts layout */
        .global-section-card {
          background: white;
          border-radius: 16px;
          padding: 24px;
          border: 1px solid #cbd5e1;
          margin-bottom: 24px;
        }
        .global-section-card h3 {
          font-size: 16px;
          font-weight: 800;
          color: #16a34a;
          text-transform: uppercase;
          margin-bottom: 16px;
          border-bottom: 1px solid #f1f5f9;
          padding-bottom: 10px;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .admin-layout-grid {
            grid-template-columns: 1fr;
          }
          .admin-sidebar {
            flex-direction: row;
            overflow-x: auto;
            padding: 12px;
          }
          .sidebar-nav-btn {
            white-space: nowrap;
            width: auto;
          }
        }
      `}</style>

      {/* Header bar */}
      <div className="admin-header-bar">
        <div className="admin-header-logo">
          RiDeal<span>Group</span> Admin Panel
        </div>
        <div className="admin-profile-section">
          <div className="admin-username-badge">Logged in as admin</div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Main workspace */}
      <div className="admin-layout-grid">
        {/* Navigation Sidebar */}
        <div className="admin-sidebar">
          <button 
            className={`sidebar-nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📋 Overview
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'global' ? 'active' : ''}`}
            onClick={() => setActiveTab('global')}
          >
            ✍️ Section Texts
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            💼 Services
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            📈 Stats Counters
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => setActiveTab('skills')}
          >
            📊 Progress Skills
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'certificates' ? 'active' : ''}`}
            onClick={() => setActiveTab('certificates')}
          >
            🛡️ Certificates
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'testimonials' ? 'active' : ''}`}
            onClick={() => setActiveTab('testimonials')}
          >
            💬 Testimonials
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            🏬 Products & Items
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'blogs' ? 'active' : ''}`}
            onClick={() => setActiveTab('blogs')}
          >
            📰 Blog Articles
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'faqs' ? 'active' : ''}`}
            onClick={() => setActiveTab('faqs')}
          >
            ❓ FAQs
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
            onClick={() => setActiveTab('inquiries')}
          >
            ✉️ Inquiries Inbox
          </button>
          <button 
            className={`sidebar-nav-btn ${activeTab === 'teammembers' ? 'active' : ''}`}
            onClick={() => setActiveTab('teammembers')}
          >
            👥 Leaders Team
          </button>
        </div>

        {/* Dynamic content rendering depending on tab */}
        <div className="admin-main-content">
          {loading && <div style={{ color: '#16a34a', fontWeight: 700, marginBottom: '20px' }}>Syncing with database...</div>}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div>
              <div className="tab-title-row">
                <h1>Overview</h1>
              </div>
              <div className="overview-grid">
                <div className="overview-card">
                  <span className="overview-card-val">{overviewStats.productsCount || 0}</span>
                  <span className="overview-card-label">Services Products</span>
                </div>
                <div className="overview-card">
                  <span className="overview-card-val">{overviewStats.blogsCount || 0}</span>
                  <span className="overview-card-label">Blog Articles</span>
                </div>
                <div className="overview-card">
                  <span className="overview-card-val">{overviewStats.certsCount || 0}</span>
                  <span className="overview-card-label">Certificates</span>
                </div>
                <div className="overview-card">
                  <span className="overview-card-val">{overviewStats.faqsCount || 0}</span>
                  <span className="overview-card-label">FAQs List</span>
                </div>
                <div className="overview-card">
                  <span className="overview-card-val">{overviewStats.teamCount || 0}</span>
                  <span className="overview-card-label">Leaders Team</span>
                </div>
                <div className="overview-card">
                  <span className="overview-card-val" style={{ color: '#ef4444' }}>{overviewStats.inquiriesCount || 0}</span>
                  <span className="overview-card-label">Total Inquiries</span>
                </div>
              </div>

              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '10px' }}>Active System Info</h2>
                <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6', marginBottom: '20px' }}>
                  This dashboard gives you real-time access to the MongoDB Atlas cluster. When you modify titles, add products, upload new certificates, or delete entries, the changes propagate instantly to all public client views of the site.
                </p>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button onClick={() => window.open('/#', '_blank')} className="add-new-btn" style={{ backgroundColor: '#1e293b' }}>
                    View Live Homepage
                  </button>
                  <button onClick={() => openEditor('blogs')} className="add-new-btn">
                    Create New Blog Post
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* GLOBAL TEXT SECTIONS TAB */}
          {activeTab === 'global' && (
            <div>
              <div className="tab-title-row">
                <h1>Section Content Management</h1>
              </div>
              
              {globalContent.map((contentBlock) => {
                const keys = contentBlock.data ? Object.keys(contentBlock.data) : [];
                return (
                  <div key={contentBlock._id} className="global-section-card">
                    <h3>Page: {contentBlock.page.toUpperCase()} | Section: {contentBlock.section.toUpperCase()}</h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {keys.map((key) => (
                        <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>{key}</label>
                          <textarea 
                            className="form-input-field"
                            value={contentBlock.data[key] || ''}
                            onChange={(e) => {
                              const updatedData = { ...contentBlock.data, [key]: e.target.value };
                              // Update local state instantly
                              setGlobalContent(prev => prev.map(c => 
                                c._id === contentBlock._id ? { ...c, data: updatedData } : c
                              ));
                            }}
                          />
                        </div>
                      ))}
                      
                      <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                        <button 
                          className="add-new-btn" 
                          style={{ padding: '6px 16px', fontSize: '12px' }}
                          onClick={async () => {
                            setLoading(true);
                            try {
                              const res = await fetch(`${API_BASE}/content/${contentBlock._id}`, {
                                method: 'PUT',
                                headers: {
                                  'Content-Type': 'application/json',
                                  'Authorization': `Bearer ${token}`
                                },
                                body: JSON.stringify(contentBlock)
                              });
                              if (!res.ok) throw new Error('Save failed');
                              showToast('Block updated successfully!');
                            } catch (err) {
                              showToast(err.message, 'error');
                            } finally {
                              setLoading(false);
                            }
                          }}
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* SERVICES TAB */}
          {activeTab === 'services' && (
            <div>
              <div className="tab-title-row">
                <h1>Services Vertical Routes</h1>
                <button className="add-new-btn" onClick={() => openEditor('services')}>+ Add Service</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Subtitle</th>
                      <th>Hash Route</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map(s => (
                      <tr key={s._id}>
                        <td style={{ fontWeight: 700 }}>{s.title}</td>
                        <td style={{ color: '#64748b' }}>{s.subtitle}</td>
                        <td><code>{s.hashRoute}</code></td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('services', s)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('services', s._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* STATS COUNTERS TAB */}
          {activeTab === 'stats' && (
            <div>
              <div className="tab-title-row">
                <h1>Operational Stats Counters</h1>
                <button className="add-new-btn" onClick={() => openEditor('stats')}>+ Add Counter</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Metric Value</th>
                      <th>Unit Indicator</th>
                      <th>Label Description</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.map(s => (
                      <tr key={s._id}>
                        <td style={{ fontWeight: 800, fontSize: '18px', color: '#16a34a' }}>{s.value}</td>
                        <td style={{ fontWeight: 700 }}>{s.unit}</td>
                        <td>{s.label}</td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('stats', s)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('stats', s._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PROGRESS SKILLS TAB */}
          {activeTab === 'skills' && (
            <div>
              <div className="tab-title-row">
                <h1>Progress Skills Percentages</h1>
                <button className="add-new-btn" onClick={() => openEditor('skills')}>+ Add Skill</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Skill / Metric Name</th>
                      <th>Accuracy Percentage</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skills.map(s => (
                      <tr key={s._id}>
                        <td style={{ fontWeight: 700 }}>{s.name}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontWeight: 700 }}>{s.percentage}%</span>
                            <div style={{ width: '100px', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px' }}>
                              <div style={{ width: `${s.percentage}%`, height: '100%', backgroundColor: '#16a34a', borderRadius: '3px' }} />
                            </div>
                          </div>
                        </td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('skills', s)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('skills', s._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CERTIFICATES TAB */}
          {activeTab === 'certificates' && (
            <div>
              <div className="tab-title-row">
                <h1>Government Regulatory Certificates</h1>
                <button className="add-new-btn" onClick={() => openEditor('certificates')}>+ Add Certificate</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Key / Title</th>
                      <th>Issuing Authority</th>
                      <th>Registration No</th>
                      <th>Status Badge</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {certificates.map(c => (
                      <tr key={c._id}>
                        <td>
                          <div style={{ fontWeight: 700 }}>{c.title}</div>
                          <code style={{ fontSize: '11px', color: '#64748b' }}>id: {c.id}</code>
                        </td>
                        <td style={{ fontSize: '13px' }}>{c.authority}</td>
                        <td><code>{c.regNo}</code></td>
                        <td>
                          <span className="status-badge" style={{ backgroundColor: c.badgeColor || '#16a34a', color: 'white' }}>
                            {c.status}
                          </span>
                        </td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('certificates', c)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('certificates', c._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TESTIMONIALS TAB */}
          {activeTab === 'testimonials' && (
            <div>
              <div className="tab-title-row">
                <h1>Client Review Testimonials</h1>
                <button className="add-new-btn" onClick={() => openEditor('testimonials')}>+ Add Review</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Client Name</th>
                      <th>Designation / Role</th>
                      <th>Feedback Quote</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {testimonials.map(t => (
                      <tr key={t._id}>
                        <td style={{ fontWeight: 700 }}>{t.name}</td>
                        <td style={{ fontStyle: 'italic', color: '#64748b' }}>{t.role}</td>
                        <td style={{ fontSize: '13px', maxWidth: '300px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          "{t.text}"
                        </td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('testimonials', t)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('testimonials', t._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div>
              <div className="tab-title-row">
                <h1>Services Products List</h1>
                <button className="add-new-btn" onClick={() => openEditor('products')}>+ Add Product</button>
              </div>
              <div className="admin-table-container" style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Item ID & Title</th>
                      <th>Category</th>
                      <th>Venture Location</th>
                      <th>Badge</th>
                      <th>Pricing Rate</th>
                      <th>Owner / Manager</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p._id}>
                        <td>
                          <div style={{ fontWeight: 700 }}>{p.title}</div>
                          <code style={{ fontSize: '11px', color: '#64748b' }}>id: {p.id}</code>
                        </td>
                        <td>
                          <span className="status-badge" style={{ backgroundColor: '#cbd5e1', color: '#1e293b' }}>
                            {p.category}
                          </span>
                        </td>
                        <td>{p.location}</td>
                        <td><span style={{ fontSize: '12px', fontWeight: 600 }}>{p.badge}</span></td>
                        <td style={{ fontWeight: 700, color: '#16a34a' }}>{p.price} <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 400 }}>/{p.type}</span></td>
                        <td>
                          <div style={{ fontSize: '13px', fontWeight: 600 }}>{p.owner}</div>
                          <div style={{ fontSize: '11px', color: '#64748b' }}>{p.ownerLocation}</div>
                        </td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('products', p)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('products', p._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BLOGS TAB */}
          {activeTab === 'blogs' && (
            <div>
              <div className="tab-title-row">
                <h1>Blog Articles Directory</h1>
                <button className="add-new-btn" onClick={() => openEditor('blogs')}>+ Add Blog Post</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Title & Info</th>
                      <th>Category</th>
                      <th>Author</th>
                      <th>Published Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogs.map(b => (
                      <tr key={b._id}>
                        <td>
                          <div style={{ fontWeight: 700 }}>{b.title}</div>
                          <span style={{ fontSize: '12px', color: '#64748b' }}>Read time: {b.readTime}</span>
                        </td>
                        <td><span className="status-badge" style={{ backgroundColor: '#dcfce7', color: '#16a34a' }}>{b.category}</span></td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <img src={b.author?.avatar} alt="" style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
                            <div>
                              <div style={{ fontSize: '12px', fontWeight: 700 }}>{b.author?.name}</div>
                              <div style={{ fontSize: '10px', color: '#64748b' }}>{b.author?.role}</div>
                            </div>
                          </div>
                        </td>
                        <td>{b.date}</td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('blogs', b)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('blogs', b._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* FAQS TAB */}
          {activeTab === 'faqs' && (
            <div>
              <div className="tab-title-row">
                <h1>Frequently Asked Questions</h1>
                <button className="add-new-btn" onClick={() => openEditor('faqs')}>+ Add FAQ</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Question</th>
                      <th>Answer Text</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {faqs.map(f => (
                      <tr key={f._id}>
                        <td style={{ fontWeight: 700, width: '30%' }}>{f.question}</td>
                        <td style={{ fontSize: '13px', color: '#475569' }}>{f.answer}</td>
                        <td className="action-cell">
                          <button className="btn-icon btn-edit" onClick={() => openEditor('faqs', f)}>Edit</button>
                          <button className="btn-icon btn-delete" onClick={() => handleDelete('faqs', f._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div>
              <div className="tab-title-row">
                <h1>User Inquiries inbox</h1>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Type</th>
                      <th>Sender Info</th>
                      <th>Message Text</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.length === 0 ? (
                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', color: '#64748b', padding: '30px' }}>
                          No customer queries or newsletter signups recorded in database.
                        </td>
                      </tr>
                    ) : (
                      inquiries.map(inq => (
                        <tr key={inq._id}>
                          <td>{new Date(inq.createdAt).toLocaleString()}</td>
                          <td>
                            <span className="status-badge" style={{ 
                              backgroundColor: inq.type === 'contact' ? '#fee2e2' : '#d1fae5', 
                              color: inq.type === 'contact' ? '#ef4444' : '#16a34a' 
                            }}>
                              {inq.type.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <div style={{ fontWeight: 700 }}>{inq.name || 'Anonymous User'}</div>
                            <code>{inq.email}</code>
                          </td>
                          <td style={{ fontSize: '13px', color: '#475569', maxWidth: '300px' }}>
                            {inq.message || <span style={{ fontStyle: 'italic', color: '#94a3b8' }}>Subscription Entry</span>}
                          </td>
                          <td>
                            <button className="btn-icon btn-delete" onClick={() => handleDelete('inquiries', inq._id)}>Delete</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TEAM MEMBERS TAB */}
          {activeTab === 'teammembers' && (
            <div>
              <div className="tab-title-row">
                <h1>Leaders Team Directory</h1>
                <button className="add-new-btn" onClick={() => openEditor('teammembers')}>+ Add Team Member</button>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Role / Title</th>
                      <th>Initials</th>
                      <th>LinkedIn Link</th>
                      <th>Twitter Link</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teammembers.length === 0 ? (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', color: '#64748b', padding: '30px' }}>
                          No team members found in the database.
                        </td>
                      </tr>
                    ) : (
                      teammembers.map(tm => (
                        <tr key={tm._id}>
                          <td style={{ fontWeight: 700 }}>{tm.name}</td>
                          <td style={{ color: '#64748b' }}>{tm.role}</td>
                          <td><code>{tm.initials}</code></td>
                          <td><code>{tm.linkedin}</code></td>
                          <td><code>{tm.twitter}</code></td>
                          <td className="action-cell">
                            <button className="btn-icon btn-edit" onClick={() => openEditor('teammembers', tm)}>Edit</button>
                            <button className="btn-icon btn-delete" onClick={() => handleDelete('teammembers', tm._id)}>Delete</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Toast popup */}
      {toast && (
        <div className={`admin-toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✅' : '❌'} {toast.message}
        </div>
      )}

      {/* Editor Modal Popup */}
      {modalOpen && editingItem && (
        <div className="modal-overlay">
          <div className="modal-window">
            <div className="modal-header">
              <h3>{editingItem.data._id ? 'Modify Existing Entry' : 'Create New Entry'} ({editingItem.type.toUpperCase()})</h3>
              <button className="modal-close-btn" onClick={() => { setModalOpen(false); setEditingItem(null); }}>&times;</button>
            </div>
            
            <form onSubmit={handleSave} className="modal-form">
              
              {/* SERVICE FIELDS */}
              {editingItem.type === 'services' && (
                <>
                  <div className="form-group">
                    <label>Title</label>
                    <input 
                      type="text" className="form-input-field" required
                      value={editingItem.data.title}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, title: e.target.value } }))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Subtitle / Domain</label>
                    <input 
                      type="text" className="form-input-field" required
                      value={editingItem.data.subtitle}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, subtitle: e.target.value } }))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Hash Route Link</label>
                    <input 
                      type="text" className="form-input-field" required
                      value={editingItem.data.hashRoute}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, hashRoute: e.target.value } }))}
                    />
                  </div>
                </>
              )}

              {/* STATS FIELDS */}
              {editingItem.type === 'stats' && (
                <>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Value (e.g. 150)</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.value}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, value: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Unit (e.g. K+ / M+)</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.unit}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, unit: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Counter Label</label>
                    <input 
                      type="text" className="form-input-field" required
                      value={editingItem.data.label}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, label: e.target.value } }))}
                    />
                  </div>
                </>
              )}

              {/* SKILLS FIELDS */}
              {editingItem.type === 'skills' && (
                <>
                  <div className="form-group">
                    <label>Skill Name</label>
                    <input 
                      type="text" className="form-input-field" required
                      value={editingItem.data.name}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, name: e.target.value } }))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Operational Percentage (0-100)</label>
                    <input 
                      type="number" min="0" max="100" className="form-input-field" required
                      value={editingItem.data.percentage}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, percentage: parseInt(e.target.value) || 0 } }))}
                    />
                  </div>
                </>
              )}

              {/* CERTIFICATE FIELDS */}
              {editingItem.type === 'certificates' && (
                <>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Unique ID (e.g. gst, coi)</label>
                      <input 
                        type="text" className="form-input-field" required disabled={!!editingItem.data._id}
                        value={editingItem.data.id}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, id: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Certificate Title</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.title}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, title: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Registration Number</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.regNo}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, regNo: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Issue Date Info</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.date}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, date: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Authority Body</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.authority}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, authority: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Badge Color Hex (e.g. #ff9933)</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.badgeColor}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, badgeColor: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Status Tag (e.g. ACTIVE)</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.status}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, status: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>SVG Icon mapping key</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.iconKey}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, iconKey: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Certification Scope & Description</label>
                    <textarea 
                      className="form-input-field" required
                      value={editingItem.data.scope}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, scope: e.target.value } }))}
                    />
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Preview Image Link or Base64</label>
                      <input 
                        type="text" className="form-input-field"
                        value={editingItem.data.previewImg}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, previewImg: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Aspect Ratio (e.g. 719 / 500)</label>
                      <input 
                        type="text" className="form-input-field"
                        value={editingItem.data.aspectRatio}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, aspectRatio: e.target.value } }))}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* TESTIMONIAL FIELDS */}
              {editingItem.type === 'testimonials' && (
                <>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Client Name</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.name}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, name: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Role / Designation</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.role}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, role: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Review Quote</label>
                    <textarea 
                      className="form-input-field" required
                      value={editingItem.data.text}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, text: e.target.value } }))}
                    />
                  </div>
                </>
              )}

              {/* PRODUCTS / PROPERTIES FIELDS */}
              {editingItem.type === 'products' && (
                <>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Item Unique ID (e.g. d1, m2)</label>
                      <input 
                        type="text" className="form-input-field" required disabled={!!editingItem.data._id}
                        value={editingItem.data.id}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, id: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Category Group</label>
                      <select 
                        className="form-input-field" required
                        value={editingItem.data.category}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, category: e.target.value } }))}
                      >
                        <option value="digital">Digital Seva</option>
                        <option value="mobility">Mobility</option>
                        <option value="laundary">Laundry India</option>
                        <option value="refresh">RiFresh India</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Product Title</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.title}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, title: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Location / Division</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.location}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, location: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Badge Text</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.badge}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, badge: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Pricing Value (e.g. ₹ 99)</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.price}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, price: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Rate Type (e.g. Per kg, Per km)</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.type}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, type: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Cover Image Key or URL</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.coverKey}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, coverKey: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Owner Name</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.owner}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, owner: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Owner Role / Location</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.ownerLocation}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, ownerLocation: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea 
                      className="form-input-field" required
                      value={editingItem.data.desc}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, desc: e.target.value } }))}
                    />
                  </div>
                </>
              )}

              {/* BLOGS FIELDS */}
              {editingItem.type === 'blogs' && (
                <>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Article Title</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.title}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, title: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Category Tag</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.category}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, category: e.target.value } }))}
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Cover Image Key or URL</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.image}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, image: e.target.value } }))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Read Time Estimate (e.g. 5 min)</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.readTime}
                        onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, readTime: e.target.value } }))}
                      />
                    </div>
                  </div>
                  
                  <div style={{ padding: '10px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '8px' }}>Author Details</span>
                    <div className="form-row-2">
                      <div className="form-group">
                        <label>Author Name</label>
                        <input 
                          type="text" className="form-input-field" required
                          value={editingItem.data.author?.name || ''}
                          onChange={e => handleNestedFieldChange('author', 'name', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Author Avatar URL</label>
                        <input 
                          type="text" className="form-input-field" required
                          value={editingItem.data.author?.avatar || ''}
                          onChange={e => handleNestedFieldChange('author', 'avatar', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginTop: '8px' }}>
                      <label>Author Corporate Role</label>
                      <input 
                        type="text" className="form-input-field" required
                        value={editingItem.data.author?.role || ''}
                        onChange={e => handleNestedFieldChange('author', 'role', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Excerpt / Summary</label>
                    <input 
                      type="text" className="form-input-field" required
                      value={editingItem.data.excerpt}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, excerpt: e.target.value } }))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Content HTML / Rich Text</label>
                    <textarea 
                      className="form-input-field" required
                      value={editingItem.data.content}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, content: e.target.value } }))}
                    />
                  </div>
                </>
              )}

              {/* FAQS FIELDS */}
              {editingItem.type === 'faqs' && (
                <>
                  <div className="form-group">
                    <label>Question</label>
                    <input 
                      type="text" className="form-input-field" required
                      value={editingItem.data.question}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, question: e.target.value } }))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Detailed Answer</label>
                    <textarea 
                      className="form-input-field" required
                      value={editingItem.data.answer}
                      onChange={e => setEditingItem(prev => ({ ...prev, data: { ...prev.data, answer: e.target.value } }))}
                    />
                  </div>
                </>
              )}

            </form>
            
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => { setModalOpen(false); setEditingItem(null); }} disabled={loading}>Cancel</button>
              <button className="btn-submit" onClick={handleSave} disabled={loading}>{loading ? 'Saving...' : 'Save Data'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
