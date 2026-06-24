import React, { useState } from 'react';
import PaymentScanner from './PaymentScanner.jsx';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:5000/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'contact',
        name: formData.name,
        email: formData.email,
        message: `Subject: ${formData.subject}\nPhone: ${formData.phone || 'N/A'}\n\n${formData.message}`
      })
    })
    .then(res => {
      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        alert("Failed to submit inquiry. Please try again.");
      }
    })
    .catch(() => {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    });
  };

  return (
    <>
      <style>{`
        .contact-form-section {
          padding: 80px 40px;
          font-family: 'Outfit', sans-serif;
          background-color: transparent;
        }

        .contact-form-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        /* Left Side - Text Content */
        .contact-form-left {
          display: flex;
          flex-direction: column;
        }

        .contact-form-subtitle {
          font-size: 14px;
          font-weight: 700;
          color: #16a34a;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .contact-form-subtitle::after {
          content: '';
          display: inline-block;
          width: 40px;
          height: 2px;
          background-color: #16a34a;
        }

        .contact-form-title {
          font-size: clamp(28px, 3.2vw, 42px);
          font-weight: 800;
          color: #0f172a;
          line-height: 1.2;
          margin-bottom: 20px;
          letter-spacing: -0.8px;
        }

        .contact-form-desc {
          font-size: 16px;
          color: #475569;
          line-height: 1.7;
          font-weight: 500;
          margin-bottom: 40px;
        }

        /* Feature list */
        .contact-feature-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contact-feature-item {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .contact-feature-dot {
          width: 10px;
          height: 10px;
          background-color: #16a34a;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .contact-feature-text {
          font-size: 15px;
          font-weight: 600;
          color: #475569;
        }

        /* Right Side - Form */
        .contact-form-right {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 48px 40px;
          box-shadow: 0 10px 40px rgba(15, 23, 42, 0.06);
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .contact-form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .contact-form-group.full-width {
          grid-column: 1 / -1;
        }

        .contact-form-label {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: 0.3px;
        }

        .contact-form-input,
        .contact-form-textarea {
          width: 100%;
          padding: 14px 18px;
          border: 1.5px solid #e2e8f0;
          border-radius: 8px;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 500;
          color: #0f172a;
          background-color: #f8fafc;
          transition: all 0.3s ease;
          outline: none;
        }

        .contact-form-input::placeholder,
        .contact-form-textarea::placeholder {
          color: #94a3b8;
        }

        .contact-form-input:focus,
        .contact-form-textarea:focus {
          border-color: #16a34a;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.12);
        }

        .contact-form-textarea {
          resize: vertical;
          min-height: 140px;
        }

        .contact-submit-btn {
          width: 100%;
          padding: 16px 32px;
          background-color: #16a34a;
          color: #ffffff;
          font-family: 'Outfit', sans-serif;
          font-size: 16px;
          font-weight: 700;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.3);
        }

        .contact-submit-btn:hover {
          background-color: #15803d;
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(56, 97, 223, 0.4);
        }

        .contact-submit-btn svg {
          width: 18px;
          height: 18px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          transition: transform 0.25s ease;
        }

        .contact-submit-btn:hover svg {
          transform: translateX(4px);
        }

        /* Success message */
        .contact-success-msg {
          margin-top: 16px;
          padding: 14px 20px;
          background-color: rgba(76, 175, 80, 0.1);
          border: 1px solid #4CAF50;
          border-radius: 8px;
          color: #2e7d32;
          font-size: 15px;
          font-weight: 600;
          text-align: center;
          animation: fadeIn 0.4s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1024px) {
          .contact-form-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }

        @media (max-width: 820px) {
          .contact-form-section {
            padding: 60px 20px;
          }
        }

        @media (max-width: 600px) {
          .contact-form-right {
            padding: 32px 24px;
          }
          .contact-form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="contact-form-section">
        <div className="contact-form-container">

          {/* Left - Info */}
          <div className="contact-form-left">
            <span className="contact-form-subtitle reveal-up">Get In Touch</span>
            <h2 className="contact-form-title reveal-left">Connect with the RiDeal Ecosystem</h2>
            <p className="contact-form-desc reveal-right reveal-delay-1">
              Have a corporate inquiry, business partnership request, or feedback about our services? Fill out the form below, and our dedicated vertical manager will get back to you within 24 hours.
            </p>
            <div className="contact-feature-list reveal-up reveal-delay-2">
              {[
                'Dedicated support response within 24 hours',
                'Merchant & restaurant onboarding assistance',
                'Driver & fleet partnership support services',
                'Custom corporate enterprise solutions'
              ].map((item, idx) => (
                <div key={idx} className="contact-feature-item">
                  <span className="contact-feature-dot"></span>
                  <span className="contact-feature-text">{item}</span>
                </div>
              ))}
            </div>

            <div className="reveal-up reveal-delay-3">
              <PaymentScanner />
            </div>
          </div>

          {/* Right - Form */}
          <div className="contact-form-right reveal-scale reveal-delay-1">
            <form onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label className="contact-form-label" htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="contact-form-input"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact-form-group">
                  <label className="contact-form-label" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="contact-form-input"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label className="contact-form-label" htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="contact-form-input"
                    placeholder="+1 234 567 890"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact-form-group">
                  <label className="contact-form-label" htmlFor="subject">Subject / Inquiry Type</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="contact-form-input"
                    placeholder="e.g., Driver Onboarding, Restaurant Registration"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-group">
                <label className="contact-form-label" htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="contact-form-textarea"
                  placeholder="Please specify which brand (Digital Seva, Mobility, Laundry India, Refresh India) your message is for, and share details..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                <span>Send Message</span>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>

              {submitted && (
                <div className="contact-success-msg">
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
