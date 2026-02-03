import React from 'react';
import { 
  ArrowRight, Code2, Globe, Laptop, 
  Smartphone, Database, Rocket, ShieldCheck
} from 'lucide-react';
import './Hero.css';



const Hero = () => {
  return (
    <section className="hero-master">
      <div className="mesh-gradient"></div>
      
      <div className="hero-container">
        {/* LEFT: Strategic Content */}
        <div className="hero-content-left">


<div className="badge-wrap">
  {/* Premium Tag */}
  <div className="premium-tag">
    <Rocket size={12} />
    <span>Trusted IT Partner</span>
  </div>

  {/* Trust Badge */}
  <div className="trust-badge">
    <div className="badge-stats">
      <span className="stat-number">60+</span>
      <span className="stat-label">Partners</span>
    </div>
    <span className="status-dot"></span>
  </div>
</div>



          <h1 className="main-title">
            Engineering <span className="text-accent">Elite</span> Digital <br />
            Experiences <span className="text-outline">at Scale</span>
          </h1>
          
          <p className="hero-description">
  Empowering global enterprises with <strong>precision-engineered</strong> software. 
  From Ranchi to the world, we scale your vision.
</p>

<div className="action-hub">
  <button className="btn-modern">
    <span>Start Your Journey</span>
    <div className="btn-icon">
      <ArrowRight size={18} strokeWidth={2.5} />
    </div>
  </button>
  
</div>
        </div>

        {/* RIGHT: The "Architect" Visual (No more ugly cards) */}
<div className="hero-visual-right">
  <div className="scene-3d">
    <div className="tape-track">
      {/* Original Set */}
      {[
        { id: 'p1', icon: <Code2 size={18} />, title: 'Software', body: 'Enterprise Architecture', accent: '#6366f1' },
        { id: 'p2', icon: <Laptop size={18} />, title: 'Web Hub', body: 'High-Scale E-Commerce', accent: '#ec4899' },
        { id: 'p3', icon: <Smartphone size={18} />, title: 'Mobility', body: 'Native iOS & Android', accent: '#f59e0b' },
        { id: 'p4', icon: <Database size={18} />, title: 'Cloud', body: 'Bare-Metal Hosting', accent: '#10b981' },
      ].map((item, idx) => (
        <div key={idx} className={`glass-panel ${item.id}`} style={{ '--accent': item.accent }}>
          <div className="panel-glow"></div>
          <div className="panel-header">
            <div className="icon-box">{item.icon}</div>
            <span>{item.title}</span>
            <div className="status-dot"></div>
          </div>
          <div className="panel-body">{item.body}</div>
        </div>
      ))}
      
      {/* Duplicate Set for Seamless Looping */}
      {[
        { id: 'p1', icon: <Code2 size={18} />, title: 'Software', body: 'Enterprise Architecture', accent: '#6366f1' },
        { id: 'p2', icon: <Laptop size={18} />, title: 'Web Hub', body: 'High-Scale E-Commerce', accent: '#ec4899' },
        { id: 'p3', icon: <Smartphone size={18} />, title: 'Mobility', body: 'Native iOS & Android', accent: '#f59e0b' },
        { id: 'p4', icon: <Database size={18} />, title: 'Cloud', body: 'Bare-Metal Hosting', accent: '#10b981' },
      ].map((item, idx) => (
        <div key={`dup-${idx}`} className={`glass-panel ${item.id}`} style={{ '--accent': item.accent }}>
          <div className="panel-glow"></div>
          <div className="panel-header">
            <div className="icon-box">{item.icon}</div>
            <span>{item.title}</span>
            <div className="status-dot"></div>
          </div>
          <div className="panel-body">{item.body}</div>
        </div>
      ))}
    </div>

    <div className="grid-overlay"></div>
  </div>
</div>
      </div>
    </section>
  );
};

export default Hero;