import React, { useRef, useState, useMemo } from 'react';
import { motion, useSpring, useMotionValue, useAnimationFrame, useTransform } from 'framer-motion';
import './ClientShowcase.css';

const CLIENTS = [
  { id: 1, logo: "/clients/fjcci.png" }, { id: 2, logo: "/clients/Group-728.png" },
  { id: 3, logo: "/clients/Group-730.png" }, { id: 4, logo: "/clients/jbb.png" },
  { id: 5, logo: "/clients/jci.png" }, { id: 6, logo: "/clients/jsmc.jpg" },
  { id: 7, logo: "/clients/nursing.png" }, { id: 8, logo: "/clients/samitlal.png" },
  { id: 9, logo: "/clients/sjha.png" }, { id: 10, logo: "/clients/skill.png" },
];

const ClientShowcase = () => {
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  
  // High damping + Low mass = smooth stop without sliding forever
  const springX = useSpring(x, { damping: 60, stiffness: 300, mass: 1 });

  // Calculate total width of one set of items (10 items * (220px + 32px gap) = 2520px)
  // Adjust this based on your actual rendered card width
  const contentWidth = 2520; 

  // Infinite wrapping: transforms the infinite X into a loop within the content width
  const wrappedX = useTransform(springX, (value) => {
    const wrapped = ((value % contentWidth) - contentWidth) % contentWidth;
    return wrapped;
  });

  useAnimationFrame((t, delta) => {
    // Delta-based movement ensures speed is consistent regardless of monitor refresh rate (60Hz vs 144Hz)
    const moveBy = (delta * 0.05); 
    x.set(x.get() - moveBy);
  });

  // Duplicate only once for the loop logic to work with the wrap function
  const list = useMemo(() => [...CLIENTS, ...CLIENTS], []);

  // Huge travelling wave paths
  const path1 = "M-200,200 C200,-150 600,550 1000,200 C1400,-150 1800,550 2200,200";
  const path2 = "M-200,100 C400,600 800,-200 1200,300 C1600,700 2000,-100 2400,200";

  return (
    <section className="showcase-wrapper">
      <div className="bg-graph-container">
        <svg viewBox="0 0 1400 400" preserveAspectRatio="none" fill="none">
           {/* Moving Wave 1 */}
           <motion.path 
            d={path1} stroke="url(#grad1)" strokeWidth="3" opacity="0.3"
            animate={{ x: [0, -400, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle r="5" fill="#6366f1" shadow="0 0 10px #6366f1">
            <animateMotion dur="6s" repeatCount="indefinite" path={path1} />
          </motion.circle>

          {/* Moving Wave 2 */}
          <motion.path 
            d={path2} stroke="url(#grad2)" strokeWidth="3" opacity="0.3"
            animate={{ x: [-200, 200, -200] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle r="5" fill="#a855f7">
            <animateMotion dur="10s" repeatCount="indefinite" path={path2} keyPoints="1;0" keyTimes="0;1" />
          </motion.circle>

          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <h2 className="showcase-label">Trusted by 60+ Global Enterprises</h2>

      <div className="marquee-container" ref={containerRef}>
        <div className="marquee-overlay left"></div>
        <div className="marquee-overlay right"></div>

        <motion.div
          className="marquee-track"
          drag="x"
          // This allows dragging while the auto-scroll updates the same value
          style={{ x: wrappedX }}
          dragConstraints={{ left: -10000, right: 10000 }}
          onDrag={(e, info) => {
            // Update the source MotionValue directly so auto-scroll continues from drag point
            x.set(x.get() + info.delta.x);
          }}
        >
          {list.map((client, index) => (
            <div key={`${client.id}-${index}`} className="client-card">
              <img src={client.logo} alt="Partner" className="client-logo" draggable="false" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientShowcase;