import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ChevronDown, Code, Cloud, Shield, 
  Smartphone, Database, LineChart, Briefcase, 
  Users, Info, Phone, FileText ,
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showServices, setShowServices] = useState(false);

let dropdownTimeout = null;

const handleMouseEnter = () => {
  // Cancel any existing timeout when mouse enters
  if (dropdownTimeout) clearTimeout(dropdownTimeout);
  setShowServices(true);
};

const handleMouseLeave = () => {
  // Set a delay before closing
  dropdownTimeout = setTimeout(() => {
    setShowServices(false);
  }, 300); // 1200ms = 1.2 seconds
};

  const serviceItems = [
    { icon: <Code size={18} />, title: "Web Development", desc: "Modern React & Next.js apps" },
    { icon: <Cloud size={18} />, title: "Cloud Solutions", desc: "AWS/Azure Infrastructure" },
    { icon: <Shield size={18} />, title: "Cybersecurity", desc: "Zero-trust architecture" },
    { icon: <Smartphone size={18} />, title: "Mobile Apps", desc: "Native & Cross-platform" },
    { icon: <Database size={18} />, title: "Data Analytics", desc: "Business intelligence" },
    { icon: <LineChart size={18} />, title: "IT Consulting", desc: "Digital roadmap planning" },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo Section */}
        <div className="logo-container">
          <a href="/">
          <img src="/new_hitcsLogo.png" alt="HITCS Logo" className="nav-logo" />
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className={`nav-menu ${mobileMenu ? 'mobile-active' : ''}`}>
          <a href="/" className="nav-item">Home</a>
          <a href="/about" className="nav-item"> About Us</a>
          
          {/* Services with Mega Dropdown */}
          
<div 
  className="nav-item dropdown-trigger"
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
>
  <a href="/services" className='flex items-center gap-3'>
    Services <ChevronDown size={14} className={showServices ? 'rotate' : ''} />
  </a>
  
  <div className={`mega-menu ${showServices ? 'visible' : ''}`}>
    <div className="mega-grid">
      {serviceItems.map((item, idx) => (
        <div key={idx} className="mega-option">
          <div className="mega-icon">{item.icon}</div>
          <div className="mega-text">
            <span className="mega-title">{item.title}</span>
            <span className="mega-desc">{item.desc}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

          <a href="/clients" className="nav-item"><Users size={16} /> Clients</a>
          <a href="/case-study" className="nav-item"><FileText size={16} /> Case Study</a>
          <a href="/careers" className="nav-item"><Briefcase size={16} /> Careers</a>
<a
  href="/contact"
  className="nav-cta-btn flex items-center gap-2"
>
  Contact Us <Phone className="nav-phone-icon" />
</a>
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;