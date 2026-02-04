import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Send,
  CheckCircle,
} from "lucide-react";
import "./ContactSection.css";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (name, value) => {
    let error = "";
    if (!value.trim()) error = "This field is required";
    if (name === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) error = "Invalid email address";
    }
    if (name === "message" && value && value.length < 10)
      error = "Message too short";
    if (name === "phone" && value && !/^\d{10}$/.test(value))
      error = "Enter a valid 10-digit phone number";
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, formData[name]) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validate(key, formData[key]);
      if (err) newErrors[key] = err;
    });
    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true,
    });
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setErrors({});
      setTouched({});
      setTimeout(() => setSubmitted(false), 2000);
    }, 1500);
  };

  const isFormValid =
    Object.values(formData).every((v) => v.trim() !== "") &&
    Object.values(errors).every((e) => !e);

  return (
    <section className="contact-section">
      {submitted && (
        <div className="contact-popup">
          <div className="popup-backdrop" />
          <div className="popup-content">
            <div className="popup-flex">
              <div className="popup-icon">
                <CheckCircle size={20} strokeWidth={2.5} />
              </div>
              <div className="popup-text">
                <p className="popup-title">Success</p>
                <p className="popup-message">
                  Your message has been sent. We'll get back to you shortly.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="contact-wrapper">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <div className="contact-left-inner">
            <h2 className="left-title">Let's Connect</h2>
            <p className="left-subtitle">
              Excited to collaborate and create amazing projects. You can reach me via email, phone, or social media!
            </p>

            <div className="contact-left-cards">
              <div className="contact-card">
                <div className="card-icon mail"><Mail /></div>
                <div className="card-text">
                  <span>Email</span>
                  <p>hello@reallycoolsite.com</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="card-icon phone"><Phone /></div>
                <div className="card-text">
                  <span>Phone</span>
                  <p>+1 (555) 000-1234</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="card-icon pin"><MapPin /></div>
                <div className="card-text">
                  <span>Location</span>
                  <p>San Francisco, CA</p>
                </div>
              </div>
            </div>

            {/* Follow Me Section */}
            <div className="follow-me">
              <p className="follow-text">Follow me for updates & insights</p>
              <div className="social-links-left">
                <a href="#"><Github /></a>
                <a href="#"><Twitter /></a>
                <a href="#"><Linkedin /></a>
              </div>
            </div>
          </div>
          <div className="decorative-glow"></div>
        </div>

        {/* RIGHT SIDE FORM */}
         <div className="contact-right">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.name && errors.name && <p className="error-msg">{errors.name}</p>}
              </div>

              <div className="form-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.email && errors.email && <p className="error-msg">{errors.email}</p>}
              </div>

              <div className="form-field full-width">
  <input
    type="tel"
    name="phone"
    placeholder="Phone Number"
    value={formData.phone}
    onChange={handleChange}
    onBlur={handleBlur}
  />
  {touched.phone && errors.phone && <p className="error-msg">{errors.phone}</p>}
</div>

            </div>

            <div className="form-field">
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                className="resize-none"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
              ></textarea>
              {touched.message && errors.message && <p className="error-msg">{errors.message}</p>}
            </div>

            <div className="submit-btn-container">
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className={`submit-btn ${isFormValid && !isSubmitting ? "active" : ""}`}
              >
                {isSubmitting ? "Processing..." : "Send Message"} <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
