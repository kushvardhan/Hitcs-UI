import React from "react";
import "./Footer.css";
import {
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  Heart,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-bg blob-left" />
      <div className="footer-bg blob-right" />

      <div className="footer-container">
        {/* TOP */}
        <div className="footer-grid">
          {/* BRAND */}
          <div className="footer-brand">
            <h2 className="footer-logo">
              HITCS<span>.</span>
            </h2>
            <p>
              Building reliable software, scalable platforms, and digital
              experiences for modern businesses.
            </p>

            <div className="social-icons">
              <a href="#"><Twitter size={18} /></a>
              <a href="#"><Linkedin size={18} /></a>
              <a href="#"><Instagram size={18} /></a>
            </div>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h4>Contact</h4>

            <div className="contact-item">
              <MapPin size={18} />
              <span>
                HITCS, Giridhar Plaza, Harmu Road,<br />
                Ranchi – 834001
              </span>
            </div>

            <div className="contact-item">
              <Phone size={18} />
              <span>+91 93081 99900</span>
            </div>

            <div className="contact-item">
              <Mail size={18} />
              <span>info@hitcs.in</span>
            </div>
          </div>

          {/* NEWSLETTER */}
          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Monthly insights on tech & digital growth.</p>

            <div className="newsletter-input">
              <input type="email" placeholder="Your email address" />
              <button>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="footer-divider" />

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>© 2026 HITCS Private Limited</p>

          <p className="made-by">
            Crafted with <Heart size={14} /> by HITCS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
