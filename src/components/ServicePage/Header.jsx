import { motion } from "framer-motion";
import { ArrowRight, Code2, Cpu, Database, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Header = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-white px-4 sm:px-6 md:px-10 py-20 sm:py-24"
    >
      {/* --- BACKGROUND ENGINE --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Visible Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:50px_50px]" />

        {/* Enhanced Mouse Spotlight */}
        <div
          className="absolute inset-0 opacity-60 transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.08), transparent 80%)`,
          }}
        />

        {/* Colorful Gradient Bubbles */}
        <DataParticles />
      </div>

      {/* --- FLOATING ICONS (Larger & More Visible) --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <FloatingIcon
          icon={<Code2 size={32} />}
          top="15%"
          left="10%"
          delay={0}
          color="text-indigo-500"
        />
        <FloatingIcon
          icon={<Database size={32} />}
          top="20%"
          right="12%"
          delay={2}
          color="text-purple-500"
        />
        <FloatingIcon
          icon={<Globe size={32} />}
          bottom="20%"
          left="15%"
          delay={1}
          color="text-blue-500"
        />
        <FloatingIcon
          icon={<Cpu size={32} />}
          bottom="25%"
          right="10%"
          delay={3}
          color="text-pink-500"
        />
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 flex flex-col items-center max-w-6xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 sm:mb-12 flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 rounded-full border border-indigo-100 bg-indigo-50/30 backdrop-blur-md"
        >
          <div className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-indigo-600/80">
            Systems Engineering 2.0
          </span>
        </motion.div>

        {/* Text Stack with Increased Y-Spacing */}
        <div className="space-y-6 sm:space-y-8 md:space-y-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6.5rem] font-black text-slate-900 tracking-tight leading-[1.05] sm:leading-[0.95] px-2"
          >
            Powering the next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600">
              digital architecture.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed px-4"
          >
            We transform legacy constraints into fluid digital experiences
            through high-performance code and visionary UI design.
          </motion.p>
        </div>

        {/* --- BUTTONS (Enhanced Padding & Effects) --- */}
        <div className="mt-10 sm:mt-14 md:mt-16 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6 w-full max-w-md sm:max-w-none px-4">
          <button className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-slate-900 text-white text-sm sm:text-base font-bold rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl transition-all hover:scale-105 active:scale-95 hover:shadow-indigo-200/50">
            <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
              Get Started{" "}
              <ArrowRight
                size={18}
                className="sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
              />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>

          <button className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white text-slate-900 text-sm sm:text-base font-bold rounded-xl sm:rounded-2xl border-2 border-slate-200 hover:border-indigo-200 hover:bg-slate-50 transition-all active:scale-95 shadow-sm hover:shadow-md">
            Our Capabilities
          </button>
        </div>
      </div>
    </section>
  );
};

const DataParticles = () => {
  const bubbles = [
    { color: "bg-blue-400", size: "h-32 w-32", top: "10%", left: "10%" },
    { color: "bg-indigo-400", size: "h-48 w-48", bottom: "15%", right: "5%" },
    { color: "bg-purple-400", size: "h-40 w-40", top: "40%", left: "80%" },
    { color: "bg-pink-400", size: "h-24 w-24", bottom: "10%", left: "5%" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden">
      {bubbles.map((b, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute rounded-full blur-[80px] ${b.color} ${b.size}`}
          style={{ top: b.top, left: b.left, right: b.right, bottom: b.bottom }}
        />
      ))}
    </div>
  );
};

const FloatingIcon = ({ icon, top, left, right, bottom, delay, color }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{
      opacity: 1,
      y: [0, -25, 0],
      rotate: [0, 8, -8, 0],
    }}
    transition={{
      y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
      rotate: { duration: 7, repeat: Infinity, ease: "easeInOut", delay },
      opacity: { duration: 1 },
    }}
    style={{ top, left, right, bottom, willChange: "transform" }}
    className={`absolute p-5 bg-white/60 backdrop-blur-md border border-slate-200 rounded-3xl shadow-xl ${color} hidden lg:flex items-center justify-center`}
  >
    {icon}
  </motion.div>
);

export default Header;
