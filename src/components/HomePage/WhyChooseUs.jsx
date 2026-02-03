import React from 'react';
import { Target, Zap, ShieldCheck, BarChart3, Globe2, Sparkles } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const stats = [
    { label: "Client Retention", value: "98%", icon: <Target /> },
    { label: "Global Reach", value: "15+", icon: <Globe2 /> },
    { label: "Uptime Growth", value: "200%", icon: <Zap /> },
  ];

  return (
    <section className="choose-master">
      <div className="gradient-background"></div>
      
      <div className="choose-container">
        {/* Left Side: The "Hook" */}
        <div className="choose-text-side">
          <div className="premium-badge">
            <Sparkles size={14} />
            <span>Success Guaranteed</span>
          </div>
          
          <h2 className="elevate-title">
            Take Your <br />
            <div className="dynamic-word-wrapper">
              <span className="word-scroll">Business</span>
              <span className="word-scroll">Trade</span>
              <span className="word-scroll">Work</span>
            </div>
            <span className="text-gradient-gold">To The Next Level</span>
          </h2>

          <p className="choose-description">
            We are a <strong>Digital Architecture Agency</strong>. We don't just build software; 
            we engineer the engine that powers your enterprise across Web, E-commerce, 
            and Mobile App ecosystems.
          </p>

          <div className="stats-row">
            {stats.map((stat, i) => (
              <div className="stat-pill" key={i}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-data">
                  <span className="stat-val">{stat.value}</span>
                  <span className="stat-lab">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: The "Authenticity" Grid */}
        <div className="choose-cards-side">
          <div className="feature-tile main-tile">
            <ShieldCheck size={40} className="tile-icon" />
            <h3>Why Choose HITCS?</h3>
            <p>Our methodology is rooted in <strong>Transparency</strong> and <strong>Precision</strong>. We eliminate the gap between your vision and the final product.</p>
          </div>
          
          <div className="feature-tile glass-tile">
            <BarChart3 className="tile-icon" />
            <h4>Data-Driven</h4>
            <p>Every line of code is optimized for conversion and scalability.</p>
          </div>

          <div className="feature-tile glass-tile">
            <div className="pulse-dot"></div>
            <h4>Active Support</h4>
            <p>24/7 dedicated engineering team at your disposal.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;