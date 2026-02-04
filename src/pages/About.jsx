import {motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Award,
  Clock,
  Code2,
  CheckCircle2,
  Globe2,
  Heart,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import "./About.css";

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="about-page" ref={containerRef}>
      {/* Hero Section */}
      <motion.section className="about-hero" style={{ opacity, scale }}>
        <div className="about-hero-bg">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>

        <div className="about-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-badge"
          >
            <Sparkles size={14} />
            <span>Est. 2018 • Ranchi, India</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="about-hero-title"
          >
            We Build Digital <br />
            <span className="gradient-text">Experiences</span> That Matter
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="about-hero-desc"
          >
            HITCS is a premium digital architecture agency specializing in
            enterprise-grade software solutions. From our headquarters in
            Ranchi, we serve global clients with cutting-edge technology and
            unmatched expertise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hero-stats-grid"
          >
            {[
              { icon: <Users />, value: "60+", label: "Global Clients" },
              { icon: <Award />, value: "150+", label: "Projects Delivered" },
              { icon: <TrendingUp />, value: "98%", label: "Client Retention" },
              { icon: <Globe2 />, value: "15+", label: "Countries Served" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="stat-card"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Mission & Vision */}
      <MissionVision />

      {/* Our Story */}
      <OurStory />

      {/* Core Values */}
      <CoreValues />

      {/* Team Section */}
      <TeamSection />

      {/* Why Choose Us */}
      <WhyChooseSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

// Mission & Vision Component
const MissionVision = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="mission-vision-section" ref={ref}>
      <div className="mission-vision-container">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mission-card"
        >
          <div className="card-icon-wrapper">
            <Target size={32} className="card-icon" />
          </div>
          <h2 className="card-title">Our Mission</h2>
          <p className="card-description">
            To empower businesses worldwide with innovative digital solutions
            that drive growth, efficiency, and competitive advantage. We believe
            in transforming complex challenges into elegant, scalable software
            architectures.
          </p>
          <div className="card-highlight">
            <Rocket size={18} />
            <span>Innovation-Driven Excellence</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="vision-card"
        >
          <div className="card-icon-wrapper vision">
            <Sparkles size={32} className="card-icon" />
          </div>
          <h2 className="card-title">Our Vision</h2>
          <p className="card-description">
            To be the world's most trusted digital transformation partner,
            recognized for delivering exceptional value through cutting-edge
            technology, creative excellence, and unwavering commitment to client
            success.
          </p>
          <div className="card-highlight vision">
            <Star size={18} />
            <span>Global Impact, Local Roots</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Our Story Component
const OurStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    {
      year: "2018",
      title: "Foundation",
      desc: "Started with a vision to revolutionize digital services in Eastern India",
    },
    {
      year: "2019",
      title: "First Enterprise Client",
      desc: "Secured our first major enterprise contract, setting quality standards",
    },
    {
      year: "2020",
      title: "Global Expansion",
      desc: "Expanded services to international markets across 5 countries",
    },
    {
      year: "2022",
      title: "60+ Clients",
      desc: "Reached milestone of serving 60+ satisfied clients globally",
    },
    {
      year: "2024",
      title: "Industry Leader",
      desc: "Recognized as a leading digital architecture agency in India",
    },
  ];

  return (
    <section className="story-section" ref={ref}>
      <div className="story-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="story-header"
        >
          <div className="section-badge">
            <Clock size={14} />
            <span>Our Journey</span>
          </div>
          <h2 className="section-title">The Story Behind HITCS</h2>
          <p className="section-desc">
            From humble beginnings to global recognition, our journey is defined
            by relentless innovation and unwavering commitment to excellence.
          </p>
        </motion.div>

        <div className="timeline">
          {milestones.map((milestone, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="timeline-item"
            >
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-year">{milestone.year}</div>
                <h3 className="timeline-title">{milestone.title}</h3>
                <p className="timeline-desc">{milestone.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Core Values Component
const CoreValues = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: <Shield />,
      title: "Integrity",
      desc: "We operate with complete transparency and honesty in every client interaction.",
      color: "#6366f1",
    },
    {
      icon: <Zap />,
      title: "Innovation",
      desc: "Constantly pushing boundaries to deliver cutting-edge solutions.",
      color: "#f59e0b",
    },
    {
      icon: <Heart />,
      title: "Client-Centric",
      desc: "Your success is our success. We go above and beyond for every project.",
      color: "#ec4899",
    },
    {
      icon: <Code2 />,
      title: "Excellence",
      desc: "Uncompromising quality in every line of code and every pixel designed.",
      color: "#10b981",
    },
  ];

  return (
    <section className="values-section" ref={ref}>
      <div className="values-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="values-header"
        >
          <div className="section-badge">
            <Star size={14} />
            <span>What Drives Us</span>
          </div>
          <h2 className="section-title">Our Core Values</h2>
        </motion.div>

        <div className="values-grid">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="value-card"
              style={{ "--value-color": value.color }}
            >
              <div className="value-icon-wrapper">{value.icon}</div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-desc">{value.desc}</p>
              <div className="value-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Team Section Component
const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "/team/ceo.jpg",
      expertise: "Enterprise Architecture",
    },
    {
      name: "Priya Sharma",
      role: "CTO",
      image: "/team/cto.jpg",
      expertise: "Cloud Solutions",
    },
    {
      name: "Amit Patel",
      role: "Head of Design",
      image: "/team/design.jpg",
      expertise: "UI/UX Strategy",
    },
    {
      name: "Sneha Verma",
      role: "Lead Developer",
      image: "/team/dev.jpg",
      expertise: "Full-Stack Development",
    },
  ];

  return (
    <section className="team-section" ref={ref}>
      <div className="team-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="team-header"
        >
          <div className="section-badge">
            <Users size={14} />
            <span>Meet The Team</span>
          </div>
          <h2 className="section-title">The Minds Behind Innovation</h2>
          <p className="section-desc">
            A diverse team of passionate professionals dedicated to your success
          </p>
        </motion.div>

        <div className="team-grid">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="team-card"
            >
              <div className="team-image-wrapper">
                <div className="team-image-placeholder">
                  <Users size={48} />
                </div>
                <div className="team-overlay"></div>
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <div className="team-expertise">
                  <CheckCircle2 size={14} />
                  <span>{member.expertise}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Section
const WhyChooseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reasons = [
    {
      icon: <Award />,
      title: "Proven Track Record",
      desc: "150+ successful projects delivered",
    },
    {
      icon: <Shield />,
      title: "Enterprise Security",
      desc: "Bank-grade security protocols",
    },
    {
      icon: <Zap />,
      title: "Rapid Delivery",
      desc: "Agile methodology for faster results",
    },
    {
      icon: <Globe2 />,
      title: "Global Standards",
      desc: "International quality benchmarks",
    },
    {
      icon: <Heart />,
      title: "24/7 Support",
      desc: "Round-the-clock dedicated assistance",
    },
    {
      icon: <TrendingUp />,
      title: "Scalable Solutions",
      desc: "Built to grow with your business",
    },
  ];

  return (
    <section className="why-choose-section" ref={ref}>
      <div className="why-choose-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="why-choose-header"
        >
          <h2 className="section-title-large">Why Choose HITCS?</h2>
          <p className="section-desc-large">
            We combine technical excellence with business acumen to deliver
            solutions that truly matter
          </p>
        </motion.div>

        <div className="reasons-grid">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.05 }}
              className="reason-card"
            >
              <div className="reason-icon">{reason.icon}</div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-desc">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="about-cta-section">
      <div className="about-cta-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="about-cta-card"
        >
          <div className="cta-glow-effect"></div>
          <Building2 size={48} className="cta-icon" />
          <h2 className="cta-title">Ready to Transform Your Business?</h2>
          <p className="cta-desc">
            Let's discuss how we can help you achieve your digital goals
          </p>
          <motion.a
            href="/contact"
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Start Your Project</span>
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
