import React from 'react';
import { 
  Globe, Cpu, ShoppingCart, Share2, 
  Search, Smartphone, Server, Palette, ArrowUpRight 
} from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    { id: '01', icon: <Cpu />, title: "Software Solutions", desc: "Customized architecture for complex business logic.", size: "large", color: "#6366f1" },
    { id: '02', icon: <Globe />, title: "Web Design", desc: "24/7 digital presence with elite aesthetics.", size: "small", color: "#06b6d4" },
    { id: '03', icon: <ShoppingCart />, title: "E-Commerce", desc: "World-class platforms for global trade.", size: "small", color: "#a855f7" },
    { id: '04', icon: <Search />, title: "SEO Strategy", desc: "An investment in your brand's visibility.", size: "medium", color: "#f59e0b" },
    { id: '05', icon: <Smartphone />, title: "Mobile Apps", desc: "Expertise in every hand-held screen.", size: "medium", color: "#10b981" },
    { id: '06', icon: <Share2 />, title: "Social Branding", desc: "Global reach through strategic social media.", size: "small", color: "#ec4899" },
    { id: '07', icon: <Server />, title: "Cloud Hosting", desc: "Secure domain and high-speed infrastructure.", size: "small", color: "#6366f1" },
  ];

  return (
    <section className="services-master">
      <div className="services-header">
        <span className="service-tag">Our Capabilities</span>
        <h2 className="service-main-title">Modern Solutions <br/> <span className="text-thin">at your fingertips</span></h2>
      </div>

      <div className="bento-grid">
        {services.map((service, index) => (
          <div 
            key={index} 
            className={`bento-item ${service.size}`}
            style={{ '--accent': service.color }}
          >
            <div className="bento-inner">
              <div className="service-id">{service.id}</div>
              <div className="service-icon-box">{service.icon}</div>
              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
              <div className="service-action">
                <ArrowUpRight size={20} />
              </div>
            </div>
            <div className="bento-bg-glow"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;