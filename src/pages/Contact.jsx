import React, { useState } from "react";
import { Mail, Phone, MapPin, Sparkles, Globe, ArrowRight, Instagram, Linkedin, Twitter } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "", message: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (name, value) => {
    let error = "";
    if (name === "firstName" || name === "lastName") {
      if (value.length < 2) error = "Too short";
    }
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) error = "Invalid email";
    }
    if (name === "phone") {
      const phoneRegex = /^(\+91|\+1)\d{10}$/;
      if (!phoneRegex.test(value)) error = "Format: +91XXXXXXXXXX";
    }
    if (name === "message" && value.length < 10) {
      error = "Tell us a bit more";
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: validate(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Message Received! We'll be in touch.");
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="premium-contact-wrapper">
      <div className="glass-card">
        
        {/* LEFT SECTION - Dark & Immersive */}
        <div className="sidebar">
          <div className="sidebar-content">
            <div className="premium-badge">
              <Sparkles size={14} className="sparkle-icon" />
              <span>AVAILABILITY: OPEN FOR PROJECTS</span>
            </div>
            
            <h1 className="sidebar-title">
              Let's create something <span>extraordinary.</span>
            </h1>
            
            <p className="sidebar-subtitle">
              Have a revolutionary idea? We provide the design and technical 
              muscle to bring it to life.
            </p>

            <div className="contact-methods">
              <ContactLink icon={<Mail />} label="Email Us" detail="hello@agency.com" />
              <ContactLink icon={<Phone />} label="Call Support" detail="+1 (555) 000-0000" />
              <ContactLink icon={<MapPin />} label="Visit Studio" detail="Chicago, IL 60601" />
            </div>

            <div className="social-footer">
              <p>FOLLOW OUR JOURNEY</p>
              <div className="social-icons">
                <Instagram size={20} />
                <Twitter size={20} />
                <Linkedin size={20} />
                <Globe size={20} />
              </div>
            </div>
          </div>
          {/* Decorative element */}
          <div className="orb"></div>
        </div>

        {/* RIGHT SECTION - Clean & Functional */}
        <div className="form-container">
          <form onSubmit={handleSubmit}>
            <div className="form-header">
              <h2>Send a Message</h2>
              <p>Expect a response within 24 hours.</p>
            </div>

            <div className="input-grid">
              <InputGroup label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} error={errors.firstName} placeholder="Jane" />
              <InputGroup label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} error={errors.lastName} placeholder="Smith" />
            </div>

            <InputGroup label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} placeholder="jane@example.com" />
            <InputGroup label="Phone" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} placeholder="+1234567890" />

            <div className={`input-group ${errors.message ? 'has-error' : ''}`}>
              <label>Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="What are we building?" />
              {errors.message && <span className="error-msg">{errors.message}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting || Object.values(errors).some(v => v !== "")}>
              {isSubmitting ? "Processing..." : <>Send Message <ArrowRight size={18} /></>}
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        :root {
          --brand: #6366f1;
          --brand-dark: #4f46e5;
          --bg-dark: #0f172a;
          --text-light: #f8fafc;
          --text-dark: #1e293b;
          --text-muted: #3e4146;
        }

        .premium-contact-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          background: radial-gradient(circle at 0% 0%, #f1f5f9 0%, #e2e8f0 100%);
          font-family: 'Inter', sans-serif;
        }

        .glass-card {
          width: 100%;
          max-width: 1200px;
          background: #ffffff;
          border-radius: 40px;
          display: flex;
          overflow: hidden;
          box-shadow: 0 50px 100px -20px rgba(0,0,0,0.15);
        }

        /* --- SIDEBAR (LEFT) --- */
        .sidebar {
          flex: 1; /* Gives it equal or slightly more space */
          background: var(--bg-dark);
          padding: 80px 60px;
          position: relative;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }

        .premium-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.1);
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .sidebar-title {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.1;
          margin: 30px 0;
          z-index: 1;
        }

        .sidebar-title span {
          background: linear-gradient(135deg, #818cf8, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .sidebar-subtitle {
          color: #94a3b8;
          font-size: 18px;
          line-height: 1.6;
          max-width: 400px;
          margin-bottom: 50px;
        }

        .contact-methods {
          display: grid;
          gap: 30px;
        }

        .method-item {
          display: flex;
          gap: 20px;
          align-items: center;
        }

        .icon-box {
          width: 54px;
          height: 54px;
          background: rgba(255,255,255,0.05);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--brand);
          transition: 0.3s;
        }

        .method-item:hover .icon-box {
          background: var(--brand);
          color: white;
          transform: scale(1.1);
        }

        .method-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
        }

        .method-detail {
          font-size: 16px;
          font-weight: 500;
          color: #f1f5f9;
        }

        .social-footer { margin-top: 60px; }
        .social-footer p { font-size: 10px; font-weight: 800; color: #475569; letter-spacing: 2px; margin-bottom: 15px; }
        .social-icons { display: flex; gap: 20px; color: #94a3b8; cursor: pointer; }
        .social-icons *:hover { color: white; }

        .orb {
          position: absolute;
          width: 300px;
          height: 300px;
          background: var(--brand);
          filter: blur(120px);
          bottom: -100px;
          right: -100px;
          opacity: 0.3;
        }

        /* --- FORM (RIGHT) --- */
        .form-container {
          flex: 1.2;
          padding: 80px;
          background: white;
        }

        .form-header h2 { font-size: 32px; font-weight: 700; color: var(--text-dark); margin-bottom: 8px; }
        .form-header p { color: var(--text-muted); margin-bottom: 40px; font-weight:600; text-leading:wide; }

        .input-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

        .input-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
        .input-group label { font-size: 14px; font-weight: 700; color: var(--text-dark); }
        
        .input-group input, .input-group textarea {
          padding: 16px;
          border-radius: 14px;
          border: 2px solid #f1f5f9;
          background: #f8fafc;
          font-size: 15px;
          color: var(--text-dark);
          transition: 0.3s;
        }

        .input-group input:focus, .input-group textarea:focus {
          outline: none;
          border-color: var(--brand);
          background: white;
          box-shadow: 0 10px 20px -10px rgba(99, 102, 241, 0.2);
        }

        .input-group textarea { min-height: 140px; resize: none; }

        .error-msg { font-size: 12px; color: #ef4444; font-weight: 600; }
        .has-error input { border-color: #fecaca; }

        .submit-btn {
          width: 100%;
          padding: 20px;
          border-radius: 16px;
          background: var(--bg-dark);
          color: white;
          font-weight: 700;
          font-size: 16px;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: 0.3s;
        }

        .submit-btn:hover:not(:disabled) {
          background: var(--brand);
          transform: translateY(-3px);
          box-shadow: 0 20px 40px -10px rgba(99, 102, 241, 0.4);
        }

        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        /* RESPONSIVENESS */
        @media (max-width: 1024px) {
          .glass-card { flex-direction: column; }
          .sidebar, .form-container { padding: 40px; }
          .sidebar-title { font-size: 38px; }
        }

        @media (max-width: 640px) {
          .input-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

const ContactLink = ({ icon, label, detail }) => (
  <div className="method-item">
    <div className="icon-box">{icon}</div>
    <div>
      <div className="method-label">{label}</div>
      <div className="method-detail">{detail}</div>
    </div>
  </div>
);

const InputGroup = ({ label, name, type = "text", placeholder, value, onChange, error }) => (
  <div className={`input-group ${error ? 'has-error' : ''}`}>
    <label>{label}</label>
    <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} />
    {error && <span className="error-msg">{error}</span>}
  </div>
);