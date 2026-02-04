import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Award,
  Building2,
  Globe2,
  Quote,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import "./Clients.css";

const Clients = () => {
  return (
    <div className="clients-page">
      {/* Hero Section */}
      <HeroSection />

      {/* Client Logos Marquee */}
      <ClientMarquee />

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Industry Sectors */}
      <IndustrySectors />

      {/* Success Stories */}
      <SuccessStories />

      {/* CTA Section */}
      <ClientCTA />
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="clients-hero">
      <div className="clients-hero-bg">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
      </div>

      <div className="clients-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="clients-badge"
        >
          <Building2 size={14} />
          <span>Trusted by Industry Leaders</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="clients-hero-title"
        >
          Powering Success for <br />
          <span className="gradient-text">60+ Global Enterprises</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="clients-hero-desc"
        >
          From startups to Fortune 500 companies, we've helped businesses across
          the globe achieve digital excellence and drive measurable growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="clients-hero-metrics"
        >
          {[
            { value: "60+", label: "Active Clients" },
            { value: "15+", label: "Countries" },
            { value: "98%", label: "Satisfaction" },
          ].map((metric, idx) => (
            <div key={idx} className="metric-item">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Client Marquee
const ClientMarquee = () => {
  const clients = [
    { id: 1, name: "FJCCI", logo: "/clients/fjcci.png" },
    { id: 2, name: "Group 728", logo: "/clients/Group-728.png" },
    { id: 3, name: "Group 730", logo: "/clients/Group-730.png" },
    { id: 4, name: "JBB", logo: "/clients/jbb.png" },
    { id: 5, name: "JCI", logo: "/clients/jci.png" },
    { id: 6, name: "JSMC", logo: "/clients/jsmc.jpg" },
    { id: 7, name: "Nursing", logo: "/clients/nursing.png" },
    { id: 8, name: "Samit Lal", logo: "/clients/samitlal.png" },
    { id: 9, name: "SJHA", logo: "/clients/sjha.png" },
    { id: 10, name: "Skill", logo: "/clients/skill.png" },
  ];

  const x = useMotionValue(0);
  const springX = useSpring(x, { damping: 60, stiffness: 300, mass: 1 });
  const contentWidth = 2520;

  const wrappedX = useTransform(springX, (value) => {
    const wrapped = ((value % contentWidth) - contentWidth) % contentWidth;
    return wrapped;
  });

  useAnimationFrame((t, delta) => {
    const moveBy = delta * 0.05;
    x.set(x.get() - moveBy);
  });

  const list = [...clients, ...clients];

  return (
    <section className="client-marquee-section">
      <div className="marquee-wrapper">
        <div className="marquee-fade left"></div>
        <div className="marquee-fade right"></div>

        <motion.div className="marquee-content" style={{ x: wrappedX }}>
          {list.map((client, index) => (
            <div key={`${client.id}-${index}`} className="client-logo-card">
              <img src={client.logo} alt={client.name} draggable="false" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: <Users />, value: "60+", label: "Happy Clients", color: "#6366f1" },
    {
      icon: <Globe2 />,
      value: "15+",
      label: "Countries Served",
      color: "#a855f7",
    },
    {
      icon: <Award />,
      value: "150+",
      label: "Projects Completed",
      color: "#3b82f6",
    },
    {
      icon: <TrendingUp />,
      value: "98%",
      label: "Client Retention",
      color: "#10b981",
    },
    {
      icon: <Star />,
      value: "4.9/5",
      label: "Average Rating",
      color: "#f59e0b",
    },
    {
      icon: <Zap />,
      value: "24/7",
      label: "Support Available",
      color: "#ec4899",
    },
  ];

  return (
    <section className="clients-stats-section" ref={ref}>
      <div className="clients-stats-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="stats-header"
        >
          <h2 className="stats-title">Numbers That Speak</h2>
          <p className="stats-desc">
            Our commitment to excellence reflected in measurable results
          </p>
        </motion.div>

        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="stat-box"
              style={{ "--stat-color": stat.color }}
            >
              <div className="stat-icon-wrapper">{stat.icon}</div>
              <div className="stat-number">{stat.value}</div>
              <div className="stat-text">{stat.label}</div>
              <div className="stat-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      quote:
        "HITCS transformed our digital presence completely. Their team's expertise and dedication are unmatched. We saw a 300% increase in online engagement within 3 months.",
      author: "Rajesh Mehta",
      position: "CEO, TechVentures India",
      rating: 5,
      company: "TechVentures",
    },
    {
      quote:
        "Working with HITCS was a game-changer for our e-commerce platform. They delivered a solution that exceeded our expectations in every way.",
      author: "Priya Sharma",
      position: "Founder, ShopEase",
      rating: 5,
      company: "ShopEase",
    },
    {
      quote:
        "The level of professionalism and technical expertise HITCS brings is exceptional. They're not just service providers, they're true partners in our success.",
      author: "Amit Kumar",
      position: "CTO, FinTech Solutions",
      rating: 5,
      company: "FinTech Solutions",
    },
  ];

  return (
    <section className="testimonials-section" ref={ref}>
      <div className="testimonials-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="testimonials-header"
        >
          <div className="section-badge">
            <Quote size={14} />
            <span>Client Testimonials</span>
          </div>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-desc">
            Don't just take our word for it - hear from the businesses we've
            helped transform
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="testimonial-card"
            >
              <div className="quote-icon">
                <Quote size={32} />
              </div>
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className="testimonial-quote">{testimonial.quote}</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <Users size={24} />
                </div>
                <div className="author-info">
                  <div className="author-name">{testimonial.author}</div>
                  <div className="author-position">{testimonial.position}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Industry Sectors
const IndustrySectors = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const sectors = [
    { name: "E-Commerce", icon: <Building2 />, count: "15+", color: "#6366f1" },
    { name: "Healthcare", icon: <Heart />, count: "12+", color: "#ec4899" },
    { name: "Finance", icon: <TrendingUp />, count: "10+", color: "#10b981" },
    { name: "Education", icon: <Target />, count: "8+", color: "#f59e0b" },
    { name: "Technology", icon: <Zap />, count: "20+", color: "#a855f7" },
    { name: "Manufacturing", icon: <Shield />, count: "5+", color: "#3b82f6" },
  ];

  return (
    <section className="industry-section" ref={ref}>
      <div className="industry-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="industry-header"
        >
          <div className="section-badge">
            <Globe2 size={14} />
            <span>Industries We Serve</span>
          </div>
          <h2 className="section-title">Diverse Expertise Across Sectors</h2>
        </motion.div>

        <div className="industry-grid">
          {sectors.map((sector, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="industry-card"
              style={{ "--industry-color": sector.color }}
            >
              <div className="industry-icon">{sector.icon}</div>
              <h3 className="industry-name">{sector.name}</h3>
              <div className="industry-count">{sector.count} Clients</div>
              <div className="industry-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Success Stories
const SuccessStories = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stories = [
    {
      title: "300% Revenue Growth",
      client: "E-Commerce Platform",
      description:
        "Transformed their online presence with a custom e-commerce solution, resulting in triple revenue within 6 months.",
      metrics: [
        { label: "Revenue Increase", value: "300%" },
        { label: "User Engagement", value: "250%" },
      ],
      color: "#6366f1",
    },
    {
      title: "Digital Transformation",
      client: "Healthcare Provider",
      description:
        "Implemented a comprehensive patient management system that streamlined operations and improved patient care.",
      metrics: [
        { label: "Efficiency Gain", value: "180%" },
        { label: "Patient Satisfaction", value: "95%" },
      ],
      color: "#ec4899",
    },
    {
      title: "Market Leadership",
      client: "FinTech Startup",
      description:
        "Built a scalable platform that helped them become the leading financial services provider in their region.",
      metrics: [
        { label: "User Base Growth", value: "500%" },
        { label: "Market Share", value: "40%" },
      ],
      color: "#10b981",
    },
  ];

  return (
    <section className="success-section" ref={ref}>
      <div className="success-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="success-header"
        >
          <div className="section-badge">
            <Award size={14} />
            <span>Success Stories</span>
          </div>
          <h2 className="section-title">Real Results, Real Impact</h2>
        </motion.div>

        <div className="success-grid">
          {stories.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="success-card"
              style={{ "--success-color": story.color }}
            >
              <div className="success-badge">{story.client}</div>
              <h3 className="success-title">{story.title}</h3>
              <p className="success-desc">{story.description}</p>
              <div className="success-metrics">
                {story.metrics.map((metric, i) => (
                  <div key={i} className="metric">
                    <div className="metric-value">{metric.value}</div>
                    <div className="metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>
              <div className="success-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const ClientCTA = () => {
  return (
    <section className="client-cta-section">
      <div className="client-cta-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="client-cta-card"
        >
          <div className="cta-glow-bg"></div>
          <Sparkles size={48} className="cta-sparkle" />
          <h2 className="cta-heading">Join Our Success Stories</h2>
          <p className="cta-subtext">
            Let's create something extraordinary together. Start your digital
            transformation journey today.
          </p>
          <motion.a
            href="/contact"
            className="cta-action-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Get Started</span>
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;
