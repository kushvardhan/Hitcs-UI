import React, { useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, Laptop, Smartphone, Database } from 'lucide-react';

const PANELS = [
  { id: 1, icon: <Code2 size={18} />, title: 'Software', body: 'Enterprise Architecture', accent: '#6366f1' },
  { id: 2, icon: <Laptop size={18} />, title: 'Web Hub', body: 'High-Scale E-Commerce', accent: '#ec4899' },
  { id: 3, icon: <Smartphone size={18} />, title: 'Mobility', body: 'Native iOS & Android', accent: '#f59e0b' },
  { id: 4, icon: <Database size={18} />, title: 'Cloud', body: 'Bare-Metal Hosting', accent: '#10b981' },
];

const RollingFilmStrip = () => {
  const [isDragging, setIsDragging] = useState(false);
  const yProgress = useMotionValue(0);
  const smoothY = useSpring(yProgress, { damping: 25, stiffness: 120 });

  useAnimationFrame((time, delta) => {
    if (!isDragging) {
      // Auto-scroll logic: add to the value constantly
      yProgress.set(yProgress.get() - 0.03 * delta);
    }
  });

  return (
    <div className="scene-3d">
      <motion.div 
        className="roll-container"
        drag="y"
        // Allow dragging but don't let the container itself move
        onDrag={(e, info) => {
          yProgress.set(yProgress.get() + info.delta.y);
        }}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        style={{ height: '100%', width: '100%' }}
      >
        {/* We render two sets to ensure there is always a card visible during the roll */}
        {[...PANELS, ...PANELS].map((item, index) => (
          <Panel 
            key={`${item.id}-${index}`} 
            item={item} 
            index={index} 
            total={PANELS.length * 2} 
            yProgress={smoothY} 
          />
        ))}
      </motion.div>
    </div>
  );
};

const Panel = ({ item, index, total, yProgress }) => {
  const radius = 260; // Distance from center
  
  const rotateX = useTransform(yProgress, (y) => {
    // This calculates the circular position
    const spacing = 360 / total;
    return (y * 0.1) + (index * spacing);
  });

  // Calculate if the card is facing the front
  const opacity = useTransform(rotateX, (r) => {
    const angle = (r % 360 + 360) % 360;
    return angle > 90 && angle < 270 ? 0.1 : 1;
  });

  return (
    <motion.div
      className="glass-panel"
      style={{
        '--accent': item.accent,
        rotateX: rotateX,
        transformStyle: "preserve-3d",
        translateZ: radius,
        position: 'absolute',
        top: '40%',
        left: '50%',
        x: '-50%',
        opacity: opacity,
        backfaceVisibility: 'hidden'
      }}
      whileHover={{ scale: 1.05, translateZ: radius + 40 }}
    >
      <div className="panel-header">
        <div className="icon-box">{item.icon}</div>
        <span>{item.title}</span>
      </div>
      <div className="panel-body">{item.body}</div>
    </motion.div>
  );
};

export default RollingFilmStrip;