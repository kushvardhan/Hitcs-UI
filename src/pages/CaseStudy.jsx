import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  GraduationCap,
  Heart,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { useRef, useState } from "react";
import "./CaseStudy.css";

const CaseStudy = () => {
  return (
    <div className="case-study-page">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Case Studies */}
      <FeaturedCaseStudies />

      {/* Industry Filter & Grid */}
      <CaseStudiesGrid />

      {/* CTA Section */}
      <CaseStudyCTA />
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="case-study-hero">
      <div className="case-study-hero-bg">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
      </div>

      <div className="case-study-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-badge"
        >
          <Award size={14} />
          <span>Success Stories</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="case-study-hero-title"
        >
          Real Results, <br />
          <span className="gradient-text">Real Impact</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="case-study-hero-desc"
        >
          Explore how we've helped businesses transform their digital presence
          and achieve measurable success across industries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero-metrics"
        >
          {[
            { value: "150+", label: "Projects Delivered" },
            { value: "300%", label: "Avg. ROI Increase" },
            { value: "98%", label: "Client Satisfaction" },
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

// Featured Case Studies
const FeaturedCaseStudies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredCases = [
    {
      title: "E-Commerce Revolution",
      client: "ShopEase India",
      industry: "E-Commerce",
      description:
        "Transformed a traditional retail business into a thriving online marketplace with 300% revenue growth.",
      challenge: "Limited online presence and outdated technology stack",
      solution:
        "Built a modern, scalable e-commerce platform with AI-powered recommendations",
      results: [
        { label: "Revenue Growth", value: "300%" },
        { label: "User Engagement", value: "250%" },
        { label: "Conversion Rate", value: "180%" },
      ],
      color: "#6366f1",
      icon: <ShoppingCart />,
    },
    {
      title: "Healthcare Digital Transformation",
      client: "MediCare Plus",
      industry: "Healthcare",
      description:
        "Revolutionized patient care with a comprehensive digital health platform.",
      challenge: "Fragmented patient data and inefficient appointment systems",
      solution:
        "Developed an integrated patient management system with telemedicine capabilities",
      results: [
        { label: "Efficiency Gain", value: "180%" },
        { label: "Patient Satisfaction", value: "95%" },
        { label: "Cost Reduction", value: "40%" },
      ],
      color: "#ec4899",
      icon: <Heart />,
    },
    {
      title: "EdTech Platform Launch",
      client: "LearnHub Academy",
      industry: "Education",
      description:
        "Created an innovative online learning platform serving 50,000+ students.",
      challenge: "Need for engaging, scalable online education solution",
      solution:
        "Built interactive learning platform with live classes and AI-driven personalization",
      results: [
        { label: "Student Enrollment", value: "50K+" },
        { label: "Course Completion", value: "85%" },
        { label: "User Retention", value: "92%" },
      ],
      color: "#10b981",
      icon: <GraduationCap />,
    },
  ];

  return (
    <section className="featured-cases-section" ref={ref}>
      <div className="featured-cases-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="featured-header"
        >
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Featured Projects</span>
          </div>
          <h2 className="section-title">Our Best Work</h2>
          <p className="section-desc">
            Dive deep into our most impactful projects and see how we drive
            results
          </p>
        </motion.div>

        <div className="featured-cases-grid">
          {featuredCases.map((caseStudy, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="featured-case-card"
              style={{ "--case-color": caseStudy.color }}
            >
              <div
                className="case-icon-wrapper"
                style={{ background: `${caseStudy.color}15` }}
              >
                {caseStudy.icon}
              </div>

              <div className="case-industry">{caseStudy.industry}</div>
              <h3 className="case-title">{caseStudy.title}</h3>
              <p className="case-client">{caseStudy.client}</p>
              <p className="case-description">{caseStudy.description}</p>

              <div className="case-details">
                <div className="detail-item">
                  <div className="detail-label">Challenge</div>
                  <p className="detail-text">{caseStudy.challenge}</p>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Solution</div>
                  <p className="detail-text">{caseStudy.solution}</p>
                </div>
              </div>

              <div className="case-results">
                <div className="results-label">Results</div>
                <div className="results-grid">
                  {caseStudy.results.map((result, i) => (
                    <div key={i} className="result-metric">
                      <div
                        className="result-value"
                        style={{ color: caseStudy.color }}
                      >
                        {result.value}
                      </div>
                      <div className="result-label">{result.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <motion.button
                className="view-case-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>View Full Case Study</span>
                <ArrowRight size={18} />
              </motion.button>

              <div className="case-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Case Studies Grid with Filter
const CaseStudiesGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const allCases = [
    {
      title: "FinTech Platform Scaling",
      client: "PaySecure",
      industry: "Finance",
      description:
        "Scaled a payment platform to handle 1M+ daily transactions with 99.99% uptime.",
      metrics: [
        { label: "Transactions/Day", value: "1M+" },
        { label: "Uptime", value: "99.99%" },
      ],
      color: "#10b981",
    },
    {
      title: "Retail Digital Transformation",
      client: "FashionHub",
      industry: "E-Commerce",
      description:
        "Modernized retail operations with omnichannel commerce solution.",
      metrics: [
        { label: "Sales Growth", value: "220%" },
        { label: "Customer Reach", value: "500K+" },
      ],
      color: "#6366f1",
    },
    {
      title: "Manufacturing Automation",
      client: "TechManufacture",
      industry: "Technology",
      description:
        "Implemented IoT-based automation reducing production costs by 35%.",
      metrics: [
        { label: "Cost Reduction", value: "35%" },
        { label: "Efficiency", value: "160%" },
      ],
      color: "#a855f7",
    },
    {
      title: "Education Platform Growth",
      client: "SkillUp Academy",
      industry: "Education",
      description:
        "Built scalable LMS serving 100K+ students across 15 countries.",
      metrics: [
        { label: "Students", value: "100K+" },
        { label: "Countries", value: "15" },
      ],
      color: "#f59e0b",
    },
  ];

  const industries = [
    "All",
    "E-Commerce",
    "Healthcare",
    "Finance",
    "Education",
    "Technology",
  ];

  const filteredCases =
    selectedIndustry === "All"
      ? allCases
      : allCases.filter((c) => c.industry === selectedIndustry);

  return (
    <section className="case-studies-grid-section" ref={ref}>
      <div className="case-studies-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid-header"
        >
          <div className="section-badge">
            <Building2 size={14} />
            <span>All Projects</span>
          </div>
          <h2 className="section-title">Explore More Success Stories</h2>
        </motion.div>

        {/* Industry Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="industry-filter"
        >
          {industries.map((industry, idx) => (
            <button
              key={idx}
              className={`industry-btn ${selectedIndustry === industry ? "active" : ""}`}
              onClick={() => setSelectedIndustry(industry)}
            >
              {industry}
            </button>
          ))}
        </motion.div>

        {/* Cases Grid */}
        <div className="cases-grid">
          {filteredCases.map((caseItem, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="case-grid-card"
              style={{ "--card-color": caseItem.color }}
            >
              <div className="card-industry">{caseItem.industry}</div>
              <h3 className="card-title">{caseItem.title}</h3>
              <p className="card-client">{caseItem.client}</p>
              <p className="card-desc">{caseItem.description}</p>

              <div className="card-metrics">
                {caseItem.metrics.map((metric, i) => (
                  <div key={i} className="metric-box">
                    <div
                      className="metric-value"
                      style={{ color: caseItem.color }}
                    >
                      {metric.value}
                    </div>
                    <div className="metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="card-footer">
                <CheckCircle2 size={18} className="check-icon" />
                <span>Completed</span>
              </div>

              <div className="card-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CaseStudyCTA = () => {
  return (
    <section className="case-study-cta-section">
      <div className="case-study-cta-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="case-study-cta-card"
        >
          <div className="cta-glow-bg"></div>
          <Sparkles size={48} className="cta-sparkle" />
          <h2 className="cta-heading">Ready to Write Your Success Story?</h2>
          <p className="cta-subtext">
            Let's collaborate to create innovative solutions that drive real
            business results. Your success story starts here.
          </p>
          <motion.a
            href="/contact"
            className="cta-action-button"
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

export default CaseStudy;
