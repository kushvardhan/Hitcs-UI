import React from 'react';
import { ShieldCheck, Target, Award, Users, Zap, Heart, ArrowRight } from 'lucide-react';
import './WhoWeAre.css';



const WhoWeAre = () => {
  const features = [
    { icon: <Target size={22} />, title: "1000+ Projects", desc: "Successfully delivered at scale", color: "#6366f1" },
    { icon: <Zap size={22} />, title: "Efficient Solutions", desc: "Technology-driven transformation", color: "#06b6d4" },
    { icon: <Award size={22} />, title: "10+ Years Exp", desc: "A decade of industry mastery", color: "#f59e0b" },
    { icon: <ShieldCheck size={22} />, title: "High Quality", desc: "Affordable premium services", color: "#10b981" },
    { icon: <Users size={22} />, title: "Expert Team", desc: "Strong pool of professionals", color: "#ec4899" },
    { icon: <Heart size={22} />, title: "Guaranteed", desc: "100% Client satisfaction", color: "#6366f1" }
  ];

  return (
    <section className="about-section">
      <div className="about-wrapper">
        
        {/* SECTION 1: Narrative */}
        <div className="narrative-block">
  <div className="reveal-box">
    <span className="subtitle-pill">The Horizon Legacy</span>
  </div>
  
  <h2 className="title-modern">
    <span className="row-1">Who We</span>
    <span className="row-2">Are <span className="dot">.</span></span>
  </h2>

  <div className="content-reveal-wrapper">
    <p className="description-text">
      <strong>Horizon IT Consultancy Services</strong> is a leading architect of 
      Software Development, implementing world-class services for 
      <span className="highlight-text"> India's finest organizations.</span>
    </p>
    
    <div className="description-divider"></div>
    
    <p className="description-sub">
      We provide complete end-to-end solutions for Technology Driven Business transformations. 
      In a world where global sourcing is the gold standard, we help you capitalize on the future.
    </p>

    
  </div>

  <div className="button-reveal-box">
  <button className="btn-about-link" onClick={() => window.location.href = '/about'}>
    <span className="btn-text">Discover Our Journey</span>
    <div className="btn-aura"></div>
    <div className="btn-icon-circle">
      <ArrowRight size={16} strokeWidth={3} />
    </div>
  </button>
</div>

  {/* This is the cool cursor spotlight effect */}
  <div className="narrative-spotlight"></div>
</div>

        {/* SECTION 2: Why Horizon (Interactive Grid) */}
        <div className="value-grid">
          {features.map((item, idx) => (
            <div className="value-card" key={idx} style={{ '--accent': item.color }}>
              <div className="card-inner">
                <div className="icon-wrapper">{item.icon}</div>
                <div className="card-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
              <div className="card-glow"></div>
            </div>
          ))}
        </div>

      </div>
      <div className="bg-blur-element"></div>
    </section>
  );
};

export default WhoWeAre;