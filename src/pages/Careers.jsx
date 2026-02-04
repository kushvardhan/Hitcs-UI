import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Coffee,
  Globe2,
  Heart,
  Laptop,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";
import "./Careers.css";

const Careers = () => {
  return (
    <div className="careers-page">
      {/* Hero Section */}
      <HeroSection />

      {/* Open Positions */}
      <OpenPositions />

      {/* Company Benefits */}
      <BenefitsSection />

      {/* Team Culture */}
      <CultureSection />

      {/* Application CTA */}
      <CareersCTA />
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="careers-hero">
      <div className="careers-hero-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="careers-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-badge"
        >
          <Briefcase size={14} />
          <span>Join Our Team</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="careers-hero-title"
        >
          Build Your Career <br />
          <span className="gradient-text">With Purpose & Impact</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="careers-hero-desc"
        >
          Join a team of passionate innovators creating cutting-edge digital
          solutions. We're looking for talented individuals who want to make a
          real difference.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero-stats"
        >
          {[
            { value: "50+", label: "Team Members" },
            { value: "12", label: "Open Positions" },
            { value: "4.8/5", label: "Employee Rating" },
          ].map((stat, idx) => (
            <div key={idx} className="stat-item">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Open Positions Section
const OpenPositions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const positions = [
    {
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Ranchi / Remote",
      type: "Full-time",
      experience: "5+ years",
      description:
        "Lead development of scalable web applications using React, Node.js, and cloud technologies.",
    },
    {
      title: "UI/UX Designer",
      department: "Design",
      location: "Ranchi / Hybrid",
      type: "Full-time",
      experience: "3+ years",
      description:
        "Create beautiful, intuitive user experiences for web and mobile applications.",
    },
    {
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      experience: "4+ years",
      description:
        "Build and maintain CI/CD pipelines, manage cloud infrastructure, and ensure system reliability.",
    },
    {
      title: "Digital Marketing Specialist",
      department: "Marketing",
      location: "Ranchi",
      type: "Full-time",
      experience: "2+ years",
      description:
        "Drive digital marketing campaigns, SEO strategies, and social media engagement.",
    },
    {
      title: "Product Manager",
      department: "Product",
      location: "Ranchi / Hybrid",
      type: "Full-time",
      experience: "5+ years",
      description:
        "Define product vision, strategy, and roadmap for our digital solutions.",
    },
    {
      title: "Frontend Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      experience: "2+ years",
      description:
        "Build responsive, performant user interfaces using modern JavaScript frameworks.",
    },
  ];

  const departments = ["All", "Engineering", "Design", "Marketing", "Product"];

  const filteredPositions = positions.filter((pos) => {
    const matchesDept =
      selectedDepartment === "All" || pos.department === selectedDepartment;
    const matchesSearch =
      pos.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pos.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <section className="open-positions-section" ref={ref}>
      <div className="positions-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="positions-header"
        >
          <div className="section-badge">
            <Briefcase size={14} />
            <span>Open Positions</span>
          </div>
          <h2 className="section-title">Find Your Perfect Role</h2>
          <p className="section-desc">
            Explore opportunities across different departments and find where
            you fit best
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="positions-filters"
        >
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search positions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="department-filters">
            {departments.map((dept, idx) => (
              <button
                key={idx}
                className={`filter-btn ${selectedDepartment === dept ? "active" : ""}`}
                onClick={() => setSelectedDepartment(dept)}
              >
                {dept}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Positions Grid */}
        <div className="positions-grid">
          {filteredPositions.map((position, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              whileHover={{ y: -8 }}
              className="position-card"
            >
              <div className="position-header">
                <div className="position-dept">{position.department}</div>
                <div className="position-type">{position.type}</div>
              </div>

              <h3 className="position-title">{position.title}</h3>
              <p className="position-desc">{position.description}</p>

              <div className="position-meta">
                <div className="meta-item">
                  <MapPin size={16} />
                  <span>{position.location}</span>
                </div>
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{position.experience}</span>
                </div>
              </div>

              <motion.button
                className="apply-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Apply Now</span>
                <ArrowRight size={18} />
              </motion.button>

              <div className="position-glow"></div>
            </motion.div>
          ))}
        </div>

        {filteredPositions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="no-results"
          >
            <p>No positions found matching your criteria.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

// Benefits Section
const BenefitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    {
      icon: <Heart />,
      title: "Health & Wellness",
      description:
        "Comprehensive health insurance for you and your family, plus wellness programs.",
      color: "#ec4899",
    },
    {
      icon: <Laptop />,
      title: "Remote Flexibility",
      description:
        "Work from anywhere with flexible hours and remote-first culture.",
      color: "#6366f1",
    },
    {
      icon: <TrendingUp />,
      title: "Career Growth",
      description:
        "Continuous learning opportunities, mentorship, and clear career progression paths.",
      color: "#10b981",
    },
    {
      icon: <Award />,
      title: "Competitive Salary",
      description:
        "Industry-leading compensation packages with performance bonuses.",
      color: "#f59e0b",
    },
    {
      icon: <Coffee />,
      title: "Work-Life Balance",
      description:
        "Generous PTO, paid holidays, and a culture that respects your time.",
      color: "#a855f7",
    },
    {
      icon: <Users />,
      title: "Amazing Team",
      description:
        "Collaborate with talented, passionate people who love what they do.",
      color: "#3b82f6",
    },
  ];

  return (
    <section className="benefits-section" ref={ref}>
      <div className="benefits-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="benefits-header"
        >
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Benefits & Perks</span>
          </div>
          <h2 className="section-title">Why Join HITCS?</h2>
          <p className="section-desc">
            We invest in our people because they're our greatest asset
          </p>
        </motion.div>

        <div className="benefits-grid">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="benefit-card"
              style={{ "--benefit-color": benefit.color }}
            >
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.description}</p>
              <div className="benefit-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Culture Section
const CultureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const cultureValues = [
    {
      title: "Innovation First",
      description:
        "We encourage experimentation and embrace new technologies to stay ahead.",
      icon: <Zap />,
    },
    {
      title: "Collaborative Spirit",
      description:
        "Teamwork makes the dream work. We win together and support each other.",
      icon: <Users />,
    },
    {
      title: "Continuous Learning",
      description:
        "Growth mindset is in our DNA. We invest in learning and development.",
      icon: <TrendingUp />,
    },
    {
      title: "Customer Obsessed",
      description:
        "Our clients' success is our success. We go above and beyond.",
      icon: <Heart />,
    },
  ];

  return (
    <section className="culture-section" ref={ref}>
      <div className="culture-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="culture-header"
        >
          <div className="section-badge">
            <Globe2 size={14} />
            <span>Our Culture</span>
          </div>
          <h2 className="section-title">Built on Strong Values</h2>
          <p className="section-desc">
            Our culture is the foundation of everything we do
          </p>
        </motion.div>

        <div className="culture-grid">
          {cultureValues.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="culture-card"
            >
              <div className="culture-icon">{value.icon}</div>
              <div className="culture-content">
                <h3 className="culture-title">{value.title}</h3>
                <p className="culture-desc">{value.description}</p>
              </div>
              <CheckCircle2 className="check-icon" size={24} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CareersCTA = () => {
  return (
    <section className="careers-cta-section">
      <div className="careers-cta-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="careers-cta-card"
        >
          <div className="cta-glow-bg"></div>
          <Sparkles size={48} className="cta-sparkle" />
          <h2 className="cta-heading">Ready to Make an Impact?</h2>
          <p className="cta-subtext">
            Don't see the perfect role? Send us your resume anyway. We're always
            looking for exceptional talent.
          </p>
          <div className="cta-buttons">
            <motion.a
              href="#positions"
              className="cta-primary-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View Open Positions</span>
              <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="mailto:careers@hitcs.in"
              className="cta-secondary-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Send Resume</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Careers;
