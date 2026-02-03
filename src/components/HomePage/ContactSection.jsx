import React, { useState } from 'react';
import './ContactSection.css';
import { Mail, Phone, MapPin, Github, Twitter, Linkedin, Send,CheckCircle  } from 'lucide-react'; // Using lucide-react for sleek icons

const ContactSection = () => {
const [submitted, setSubmitted] = useState(false);

const handleSubmit = (e) => {
  e.preventDefault();
  setSubmitted(true);

  setTimeout(() => {
    setSubmitted(false);
  }, 2000);

  e.target.reset();
};


  return (
    <section className="contact-container">
      {/* Success Popup */}

{submitted && (
  <div className="success-toast">
    <div className="toast-icon">
      <CheckCircle size={18} strokeWidth={2.5} />
    </div>

    <div className="toast-text">
      <strong>Success</strong>
      <span>Your message has been sent</span>
    </div>
  </div>
)}


      <div className="contact-content">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Have a project in mind or just want to say hi? Drop a message and I'll get back to you as soon as possible.</p>
          
          <div className="info-details">
            <div className="info-item">
              <Mail size={20} /> <span>hello@reallycoolsite.com</span>
            </div>
            <div className="info-item">
              <Phone size={20} /> <span>+1 (555) 000-1234</span>
            </div>
            <div className="info-item">
              <MapPin size={20} /> <span>San Francisco, CA</span>
            </div>
          </div>

          <div className="social-links">
            <a href="#" className="social-icon"><Github /></a>
            <a href="#" className="social-icon"><Twitter /></a>
            <a href="#" className="social-icon"><Linkedin /></a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="input-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="input-group">
            <textarea placeholder="Your Message" rows="5" required></textarea>
          </div>
          <button type="submit" className="submit-btn">
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;  ``