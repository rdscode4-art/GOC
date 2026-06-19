import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import certificateImg from '../../assets/certificate.png';
import certificate2Img from '../../assets/certificate2.png';
import certificate3Img from '../../assets/Certificate3.png';
import certificate4Img from '../../assets/certificate4.png';

const getIcon = (iconKey) => {
  switch(iconKey) {
    case 'startup-india':
      return (
        <svg viewBox="0 0 100 100" className="cert-svg">
          <defs>
            <linearGradient id="saffronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff9933" />
              <stop offset="100%" stopColor="#e06600" />
            </linearGradient>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffd700" />
              <stop offset="100%" stopColor="#b8860b" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#goldGrad)" strokeWidth="3" />
          <path d="M50 8 C73 8, 85 20, 85 45 C85 68, 68 85, 50 92 C32 85, 15 68, 15 45 C15 20, 27 8, 50 8 Z" fill="url(#saffronGrad)" opacity="0.1" />
          <path d="M50 12 L78 22 V50 C78 68, 66 80, 50 86 C34 80, 22 68, 22 50 V22 L50 12 Z" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" />
          <path d="M50 30 L65 52 H55 V68 H45 V52 H35 L50 30 Z" fill="url(#saffronGrad)" />
          <circle cx="50" cy="22" r="3.5" fill="#ffd700" />
          <polygon points="50,4 52,9 57,9 53,12 55,17 50,14 45,17 47,12 43,9 48,9" fill="#ffd700" transform="translate(0, 4) scale(0.6)" />
          <text x="50" y="78" textAnchor="middle" fontSize="6.5" fill="#0f172a" fontWeight="800" letterSpacing="0.5">STARTUP INDIA</text>
        </svg>
      );
    case 'gst':
      return (
        <svg viewBox="0 0 100 100" className="cert-svg">
          <defs>
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#blueGrad)" strokeWidth="3" />
          <circle cx="50" cy="50" r="36" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
          <circle cx="50" cy="50" r="28" fill="url(#blueGrad)" opacity="0.15" />
          <path d="M38 35 H62 V58 L50 68 L38 58 Z" fill="url(#blueGrad)" />
          <text x="50" y="52" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="900">GST</text>
          <path d="M46 59 L49 61 L54 56" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="50" y="80" textAnchor="middle" fontSize="6.5" fill="#1e3a8a" fontWeight="800" letterSpacing="0.5">GST REGISTRATION</text>
        </svg>
      );
    case 'coi':
      return (
        <svg viewBox="0 0 100 100" className="cert-svg">
          <defs>
            <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#greenGrad)" strokeWidth="3" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
          <circle cx="50" cy="50" r="28" fill="url(#greenGrad)" opacity="0.15" />
          <path d="M32 60 H68 M36 60 V40 H40 V60 M44 60 V40 H48 V60 M52 60 V40 H56 V60 M60 60 V40 H64 V60 M34 40 H66 L50 28 Z" fill="none" stroke="url(#greenGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 65 H70" stroke="url(#greenGrad)" strokeWidth="3" strokeLinecap="round" fill="none" />
          <text x="50" y="80" textAnchor="middle" fontSize="6.5" fill="#059669" fontWeight="800" letterSpacing="0.5">MCA INCORPORATION</text>
        </svg>
      );
    case 'pan':
      return (
        <svg viewBox="0 0 100 100" className="cert-svg">
          <defs>
            <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#roseGrad)" strokeWidth="3" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
          <circle cx="50" cy="50" r="28" fill="url(#roseGrad)" opacity="0.15" />
          <rect x="34" y="36" width="32" height="22" rx="3" fill="none" stroke="url(#roseGrad)" strokeWidth="2.5" />
          <circle cx="42" cy="45" r="3" fill="url(#roseGrad)" />
          <path d="M37 54 C37 50, 47 50, 47 54" stroke="url(#roseGrad)" strokeWidth="2" strokeLinecap="round" fill="none" />
          <line x1="52" y1="42" x2="61" y2="42" stroke="url(#roseGrad)" strokeWidth="2" strokeLinecap="round" />
          <line x1="52" y1="47" x2="61" y2="47" stroke="url(#roseGrad)" strokeWidth="2" strokeLinecap="round" />
          <line x1="52" y1="52" x2="58" y2="52" stroke="url(#roseGrad)" strokeWidth="2" strokeLinecap="round" />
          <text x="50" y="80" textAnchor="middle" fontSize="6.5" fill="#e11d48" fontWeight="800" letterSpacing="0.5">INCOME TAX PAN</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className="cert-svg">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#5079F7" strokeWidth="3" />
          <text x="50" y="55" textAnchor="middle" fontSize="8" fill="#5079F7" fontWeight="800">CERTIFICATE</text>
        </svg>
      );
  }
};

const getPreviewImg = (previewKey) => {
  switch(previewKey) {
    case 'startup-india': return certificateImg;
    case 'gst': return certificate2Img;
    case 'coi': return certificate3Img;
    case 'pan': return certificate4Img;
    default: 
      if (previewKey && (previewKey.startsWith('http') || previewKey.startsWith('data:'))) {
        return previewKey;
      }
      return certificateImg;
  }
};

export default function AboutCertificates() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [certificates, setCertificates] = useState([]);

  const handleCloseModal = () => {
    setSelectedCert(null);
    setIsZoomed(false);
  };

  const fallbackCertificates = [
    {
      id: 'startup-india',
      title: 'Startup India Recognition',
      authority: 'DPIIT, Ministry of Commerce & Industry, Govt of India',
      regNo: 'DIPP219837',
      date: 'Issued: 04-09-2025',
      scope: 'This is to certify that RIDEAL MOBILITY DRIVE PRIVATE LIMITED, incorporated on 04-08-2025, is officially recognized as a startup by the Department for Promotion of Industry and Internal Trade (DPIIT). The startup is working in the "Enterprise Software" Industry and "Enterprise Mobility" sector.',
      status: 'ACTIVE & VERIFIED',
      badgeColor: '#ff9933',
      hasPreview: true,
      previewImg: 'startup-india',
      aspectRatio: '719 / 500',
      iconKey: 'startup-india'
    },
    {
      id: 'gst',
      title: 'GST Registration Certificate',
      authority: 'Department of Revenue, Ministry of Finance, Govt of India',
      regNo: '21AAOCR8833M1ZT',
      date: 'Issued: 24/10/2025',
      scope: 'Officially registered under Form GST REG-06 for RIDEAL MOBILITY DRIVE PRIVATE LIMITED as a Private Limited Company. The registration is active and certified under the Keonjhar Division, Baripada, Odisha, valid from 24/10/2025.',
      status: 'ACTIVE REGISTRATION',
      badgeColor: '#1e3a8a',
      hasPreview: true,
      previewImg: 'gst',
      aspectRatio: '1080 / 1519',
      iconKey: 'gst'
    },
    {
      id: 'coi',
      title: 'Certificate of Incorporation',
      authority: 'Ministry of Corporate Affairs, Govt of India',
      regNo: 'CIN: U77100OD2025PTC050099',
      date: 'Issued: 04-08-2025',
      scope: 'Officially registered under the Companies Act, 2013 as a Private Limited Company limited by shares. Registered under Central Registration Centre (CRC), Manesar, and signed by Registrar Charan Singh.',
      status: 'VERIFIED INCORPORATION',
      badgeColor: '#10b981',
      hasPreview: true,
      previewImg: 'coi',
      aspectRatio: '1079 / 1514',
      iconKey: 'coi'
    },
    {
      id: 'pan',
      title: 'e-Permanent Account Number (e-PAN)',
      authority: 'Income Tax Department, Government of India',
      regNo: 'PAN: AAOCR8833M',
      date: 'Issued: 13-08-2025',
      scope: 'Certified that RIDEAL MOBILITY DRIVE PRIVATE LIMITED is officially registered with the Income Tax Department, Government of India, under PAN AAOCR8833M. This card is digitally signed and serves as a valid proof of identity and tax registration for the corporate entity.',
      status: 'ACTIVE TAX ID',
      badgeColor: '#e11d48',
      hasPreview: true,
      previewImg: 'pan',
      aspectRatio: '1080 / 1444',
      iconKey: 'pan'
    }
  ];

  useEffect(() => {
    fetch('http://localhost:5000/api/certificates')
      .then(res => {
        if (!res.ok) throw new Error('Unreachable');
        return res.json();
      })
      .then(data => {
        if (data && data.length > 0) {
          setCertificates(data);
        } else {
          setCertificates(fallbackCertificates);
        }
      })
      .catch(() => {
        setCertificates(fallbackCertificates);
      });
  }, []);

  return (
    <>
      <style>{`
        .daltech-certs-section {
          background-color: #f8fafc;
          padding: 60px 40px 85px;
          font-family: 'Outfit', sans-serif;
          position: relative;
          z-index: 5;
          border-top: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
        }

        .daltech-certs-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        /* Section Header Layout */
        .daltech-certs-header {
          text-align: center;
          margin-bottom: 60px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }

        .daltech-certs-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: #5079F7;
          text-transform: uppercase;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .daltech-certs-subtitle::before,
        .daltech-certs-subtitle::after {
          content: '';
          display: inline-block;
          width: 30px;
          height: 2px;
          background-color: #5079F7;
        }

        .daltech-certs-title {
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -1px;
          margin: 0 0 20px;
          line-height: 1.25;
        }

        .daltech-certs-desc {
          font-size: 16px;
          color: #475569;
          line-height: 1.6;
          font-weight: 500;
          margin: 0;
        }

        /* 4-Column Grid */
        .daltech-certs-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        /* Card container */
        .daltech-cert-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 36px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 4px 15px rgba(15, 23, 42, 0.02);
          position: relative;
          overflow: hidden;
        }

        .daltech-cert-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background-color: transparent;
          transition: background-color 0.3s ease;
        }

        .daltech-cert-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(80, 121, 247, 0.08);
          border-color: rgba(80, 121, 247, 0.3);
        }

        .daltech-cert-card:hover::before {
          background-color: #5079F7;
        }

        /* Badge graphic circle */
        .cert-badge-wrapper {
          width: 110px;
          height: 110px;
          margin-bottom: 24px;
          transition: transform 0.4s ease;
        }

        .daltech-cert-card:hover .cert-badge-wrapper {
          transform: scale(1.08) rotate(4deg);
        }

        .cert-svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        /* Details styling */
        .cert-card-title {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 6px;
          line-height: 1.3;
        }

        .cert-card-auth {
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .cert-view-btn {
          font-size: 13px;
          font-weight: 700;
          color: #5079F7;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }

        .daltech-cert-card:hover .cert-view-btn {
          color: #3861df;
        }

        .cert-view-btn svg {
          width: 14px;
          height: 14px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.5;
          transition: transform 0.2s;
        }

        .daltech-cert-card:hover .cert-view-btn svg {
          transform: translateX(2px);
        }

        /* MODAL SYSTEM */
        .cert-modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          overflow-y: auto; /* Enable scroll if content overflows viewport */
          animation: modalFade 0.3s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        .cert-modal-box {
          background-color: #ffffff;
          border-radius: 20px;
          width: 100%;
          max-width: 550px; /* Default: standard narrow modal */
          box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25);
          position: relative;
          overflow: hidden;
          padding: 40px;
          border: 1px solid #e2e8f0;
          animation: modalSlide 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          transition: max-width 0.3s ease;
        }

        .cert-modal-box.has-preview {
          max-width: 950px; /* Expanded for side-by-side view */
        }

        /* Modal close btn */
        .cert-modal-close {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 36px;
          height: 36px;
          background: #f1f5f9;
          border: none;
          color: #64748b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          cursor: pointer;
          transition: all 0.2s;
          z-index: 10;
        }

        .cert-modal-close:hover {
          background-color: #ef4444;
          color: #ffffff;
          transform: rotate(90deg);
        }

        /* 2-Column Content Layout */
        .cert-modal-content-layout {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cert-modal-box.has-preview .cert-modal-content-layout {
          display: grid;
          grid-template-columns: 1.15fr 1.25fr;
          gap: 36px;
          align-items: start;
        }

        .cert-modal-details-col {
          display: flex;
          flex-direction: column;
          gap: 0px;
        }

        .cert-modal-preview-col {
          display: flex;
          flex-direction: column;
        }

        /* Modal details */
        .cert-modal-badge-wrapper {
          width: 70px;
          height: 70px;
          margin-bottom: 0px;
        }

        .cert-modal-title {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 6px;
          line-height: 1.3;
        }

        .cert-modal-auth {
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
          margin: 0;
        }

        .cert-modal-meta-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 18px;
          margin: 20px 0;
          text-align: left;
        }

        .cert-meta-label {
          font-size: 10px;
          font-weight: 700;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 4px;
          display: block;
        }

        .cert-meta-value {
          font-size: 13.5px;
          font-weight: 800;
          color: #1e293b;
        }

        .cert-meta-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          font-weight: 700;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background-color: #10b981;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 6px #10b981;
        }

        .cert-modal-scope-title {
          font-size: 13.5px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 6px;
          text-align: left;
        }

        .cert-modal-scope-text {
          font-size: 13.5px;
          line-height: 1.6;
          color: #475569;
          font-weight: 500;
          text-align: left;
          margin: 0;
        }

        /* Document Preview Styles */
        .cert-doc-frame {
          position: relative;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          overflow: hidden;
          background-color: #f8fafc;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          aspect-ratio: 719 / 500;
          width: 100%;
          margin-top: 8px;
        }

        .cert-doc-frame:hover {
          border-color: #5079F7;
          box-shadow: 0 10px 25px rgba(80, 121, 247, 0.12);
        }

        .cert-doc-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 8px;
          transition: transform 0.3s ease;
          background-color: #ffffff;
        }

        .cert-doc-frame:hover .cert-doc-img {
          transform: scale(1.015);
        }

        .cert-doc-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(15, 23, 42, 0.4);
          opacity: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #ffffff;
          font-weight: 700;
          font-size: 13px;
          transition: opacity 0.3s ease;
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
        }

        .cert-doc-frame:hover .cert-doc-overlay {
          opacity: 1;
        }

        .zoom-icon {
          width: 20px;
          height: 20px;
          stroke: currentColor;
        }

        .cert-verification-footer {
          margin-top: 12px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .verify-seal {
          font-size: 11px;
          font-weight: 700;
          color: #10b981;
          background-color: rgba(16, 185, 129, 0.08);
          padding: 6px 14px;
          border-radius: 20px;
          border: 1px dashed rgba(16, 185, 129, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        /* Fullscreen Zoom Overlay */
        .cert-zoom-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(15, 23, 42, 0.96);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px;
          animation: modalFade 0.25s ease-out;
        }

        .cert-zoom-close {
          position: absolute;
          top: 30px;
          right: 30px;
          width: 44px;
          height: 44px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cert-zoom-close:hover {
          background-color: #ef4444;
          border-color: #ef4444;
          transform: rotate(90deg);
        }

        .cert-zoom-img {
          max-width: 95%;
          max-height: 90vh;
          object-fit: contain;
          border-radius: 12px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
          animation: zoomIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        @keyframes modalFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalSlide {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes zoomIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        /* Responsive Breakpoints */
        @media (max-height: 850px), (max-width: 900px) {
          .cert-modal-overlay {
            align-items: flex-start; /* Align to top to allow scroll on short/mobile viewports */
          }
          .cert-modal-box {
            margin-top: 40px;
            margin-bottom: 40px;
          }
        }

        @media (max-width: 900px) {
          .cert-modal-box.has-preview {
            max-width: 620px;
            padding: 32px 24px;
          }
          .cert-modal-box.has-preview .cert-modal-content-layout {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 550px) {
          .daltech-certs-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .cert-modal-box {
            padding: 28px 18px 24px;
            margin-top: 20px;
            margin-bottom: 20px;
          }
          .cert-modal-meta-grid {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 14px;
            margin: 16px 0;
          }
          .cert-modal-close {
            top: 16px;
            right: 16px;
            width: 32px;
            height: 32px;
            font-size: 16px;
          }
          .cert-doc-frame {
            max-height: 320px; /* Sized perfectly for mobile screens */
          }
          .cert-zoom-close {
            top: 20px;
            right: 20px;
            width: 38px;
            height: 38px;
            font-size: 20px;
          }
        }

        @media (max-width: 820px) {
          .daltech-certs-section {
            padding: 40px 20px 60px;
          }
        }
      `}</style>

      <section className="daltech-certs-section">
        <div className="daltech-certs-container">
          
          {/* Header */}
          <div className="daltech-certs-header reveal-up">
            <span className="daltech-certs-subtitle">Official Credentials</span>
            <h2 className="daltech-certs-title">Government Authorized Certifications</h2>
            <p className="daltech-certs-desc">
              We operate under full compliance and guidelines of statutory government organizations to guarantee safety, operational standards, and trust.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="daltech-certs-grid">
            {certificates.map((cert) => (
              <div 
                key={cert.id} 
                className="daltech-cert-card reveal-up"
                onClick={() => setSelectedCert(cert)}
                aria-label={`View details for ${cert.title}`}
              >
                <div className="cert-badge-wrapper">
                  {getIcon(cert.iconKey)}
                </div>
                <h3 className="cert-card-title">{cert.title}</h3>
                <p className="cert-card-auth">{cert.authority}</p>
                <div className="cert-view-btn">
                  <span>Verify Status</span>
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* DETAILED MODAL OVERLAY */}
      {selectedCert && (() => {
        const hasDocPreview = selectedCert.hasPreview;
        return createPortal(
          <div 
            className="cert-modal-overlay"
            onClick={handleCloseModal}
          >
            <div 
              className={`cert-modal-box ${hasDocPreview ? 'has-preview' : ''}`}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="cert-modal-close"
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                &times;
              </button>

              <div className="cert-modal-content-layout">
                {/* Left Column: Details */}
                <div className="cert-modal-details-col">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
                    <div className="cert-modal-badge-wrapper">
                      {getIcon(selectedCert.iconKey)}
                    </div>
                    <div>
                      <h3 className="cert-modal-title">{selectedCert.title}</h3>
                      <p className="cert-modal-auth">{selectedCert.authority}</p>
                    </div>
                  </div>

                  <div className="cert-modal-meta-grid">
                    <div>
                      <span className="cert-meta-label">Registration No.</span>
                      <span className="cert-meta-value">{selectedCert.regNo}</span>
                    </div>
                    <div>
                      <span className="cert-meta-label">Verification Status</span>
                      <div className="cert-meta-status" style={{ color: selectedCert.badgeColor }}>
                        <span className="status-dot"></span>
                        {selectedCert.status}
                      </div>
                    </div>
                    <div>
                      <span className="cert-meta-label">Issue Date</span>
                      <span className="cert-meta-value" style={{ fontSize: '13px', fontWeight: '700' }}>
                        {selectedCert.date}
                      </span>
                    </div>
                    <div>
                      <span className="cert-meta-label">Regulatory Body</span>
                      <span className="cert-meta-value" style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>
                        Govt of India
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="cert-modal-scope-title">Certified Authorization Scope:</h4>
                    <p className="cert-modal-scope-text">{selectedCert.scope}</p>
                  </div>
                </div>

                {/* Right Column: Document Preview */}
                {hasDocPreview && (
                  <div className="cert-modal-preview-col">
                    <h4 className="cert-modal-scope-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', fill: 'none', stroke: '#5079F7', strokeWidth: 2 }}>
                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Official Digital Certificate:
                    </h4>
                    <div 
                      className="cert-doc-frame"
                      onClick={() => setIsZoomed(true)}
                      title="Click to view full-size certificate"
                      style={{ aspectRatio: selectedCert.aspectRatio }}
                    >
                      <img 
                        src={getPreviewImg(selectedCert.previewImg)} 
                        alt={`${selectedCert.title} Certificate`} 
                        className="cert-doc-img" 
                      />
                      <div className="cert-doc-overlay">
                        <svg viewBox="0 0 24 24" className="zoom-icon">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </svg>
                        <span>Click to View Full Size</span>
                      </div>
                    </div>
                    <div className="cert-verification-footer">
                      <span className="verify-seal">
                        🛡️ Digitally Signed & Verified
                      </span>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>,
          document.body
        );
      })()}

      {/* FULLSCREEN ZOOM OVERLAY */}
      {selectedCert && isZoomed && createPortal(
        <div 
          className="cert-zoom-overlay"
          onClick={() => setIsZoomed(false)}
        >
          <button 
            className="cert-zoom-close"
            onClick={() => setIsZoomed(false)}
            aria-label="Close image preview"
          >
            &times;
          </button>
          <img 
            src={getPreviewImg(selectedCert.previewImg)} 
            alt={`${selectedCert.title} Certificate Full Size`} 
            className="cert-zoom-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>,
        document.body
      )}
    </>
  );
}
