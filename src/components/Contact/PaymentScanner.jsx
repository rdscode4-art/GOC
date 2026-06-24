import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import scannerImg from '../../assets/Scanner.jpeg';

export default function PaymentScanner() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <style>{`
        .payment-banner-card {
          background-color: #16a34a;
          border-radius: 16px;
          padding: 20px 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          width: 100%;
          margin-top: 30px;
          cursor: pointer;
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.15);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .payment-banner-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px rgba(16, 185, 129, 0.25);
        }

        .payment-banner-icon-bg {
          background-color: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.1);
          width: 56px;
          height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .payment-banner-icon {
          width: 28px;
          height: 28px;
          color: #ffffff;
        }

        .payment-banner-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .payment-banner-title {
          font-size: 18px;
          font-weight: 800;
          color: #ffffff;
          margin: 0;
          letter-spacing: -0.3px;
        }

        .payment-banner-desc {
          font-size: 14px;
          color: #cbd5e1;
          margin: 0;
          font-weight: 400;
        }

        /* Modal Styles */
        .scanner-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999999;
          animation: fadeIn 0.3s ease;
        }

        .scanner-modal-content {
          position: relative;
          background: #ffffff;
          padding: 24px;
          border-radius: 24px;
          max-width: 400px;
          width: 90%;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: 0 25px 50px rgba(0,0,0,0.25);
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .scanner-modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: #f1f5f9;
          border: none;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #475569;
          transition: all 0.2s ease;
        }

        .scanner-modal-close:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .scanner-modal-img {
          width: 100%;
          border-radius: 12px;
          display: block;
          margin-top: 10px;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>

      {/* Clickable Banner */}
      <div className="payment-banner-card" onClick={() => setIsModalOpen(true)}>
        <div className="payment-banner-icon-bg">
           <svg className="payment-banner-icon" viewBox="0 0 24 24" fill="currentColor">
             <path d="M4 4h6v6H4V4zm2 2v2h2V6H6zm10-2h6v6h-6V4zm2 2v2h2V6h-2zM4 14h6v6H4v-6zm2 2v2h2v-2H6zm10-2h2v2h-2v-2zm-2 2h2v2h-2v-2zm4 0h2v2h-2v-2zm-2 2h2v2h-2v-2zm-2 2h2v2h-2v-2z" />
           </svg>
        </div>
        <div className="payment-banner-text">
          <h3 className="payment-banner-title">Start Your Project</h3>
          <p className="payment-banner-desc">Scan to make advance payment & begin</p>
        </div>
      </div>

      {/* Modal Overlay using Portal to avoid clipping issues */}
      {mounted && isModalOpen && createPortal(
        <div className="scanner-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="scanner-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="scanner-modal-close" onClick={() => setIsModalOpen(false)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <h3 style={{ margin: '0 0 16px', fontFamily: 'Outfit, sans-serif', color: '#0f172a', fontWeight: '800' }}>Scan QR to Pay</h3>
            <img src={scannerImg} alt="Advance Payment QR Code Scanner" className="scanner-modal-img" />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
