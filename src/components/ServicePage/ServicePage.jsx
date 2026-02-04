import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Code2,
  Cpu,
  Database,
  Globe,
  Monitor,
  Shield,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Header from "./Header";
import {
  CloudVisual,
  ConsultingVisual,
  CybersecurityVisual,
  DataAnalyticsVisual,
  WebDevVisual,
} from "./VisualShare";

/* ======================= SERVICES ======================= */

const SERVICES = [
  {
    id: "software",
    title: "Software Solution",
    tagline: "Enterprise Backbone",
    description:
      "We build resilient architecture that handles millions of requests with zero latency. Precision engineering for the modern age.",
    icon: <Code2 />,
    color: "#6366f1",
    features: ["Microservices", "Kubernetes", "Real-time Sync"],
  },
  {
    id: "web",
    title: "Web Solution",
    tagline: "Immersive Experiences",
    description:
      "Beyond just a website. We create digital ecosystems that are fast, fluid, and conversion-optimized.",
    icon: <Monitor />,
    color: "#a855f7",
    features: ["Edge SSR", "Optimized SEO", "Web Vitals"],
  },
  {
    id: "cms",
    title: "CMS Development",
    tagline: "Content Autonomy",
    description:
      "Decoupled headless architectures that give your marketing team total control without touching a line of code.",
    icon: <Database />,
    color: "#3b82f6",
    features: ["Headless API", "Sanity / Strapi", "Multi-channel"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    tagline: "Global Transactions",
    description:
      "Frictionless checkout flows designed to maximize AOV and customer lifetime value.",
    icon: <ShoppingBag />,
    color: "#ec4899",
    features: ["Stripe / Adyen", "Inventory Engine", "Dynamic Pricing"],
  },
];

/* ======================= SNAPSHOTS ======================= */

const SoftwareSnapshot = () => (
  <div className="relative h-full w-full rounded-2xl border border-slate-200 bg-white p-8 overflow-hidden">
    <div className="absolute inset-0 grid grid-cols-6 gap-4 opacity-20">
      {[...Array(24)].map((_, i) => (
        <div key={i} className="h-2 rounded bg-indigo-400" />
      ))}
    </div>

    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <Cpu className="text-indigo-500" size={56} />
    </motion.div>
  </div>
);

const WebSnapshot = () => (
  <div className="relative h-full w-full rounded-2xl border border-slate-200 bg-white p-8">
    <div className="rounded-xl border border-slate-300 overflow-hidden">
      <div className="flex gap-2 bg-slate-100 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-yellow-400" />
        <span className="h-2 w-2 rounded-full bg-green-400" />
      </div>

      <div className="p-4 space-y-4">
        <div className="h-6 w-2/3 rounded bg-purple-200" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-16 rounded bg-blue-100" />
          <div className="h-16 rounded bg-blue-100" />
          <div className="h-16 rounded bg-blue-100" />
        </div>
      </div>
    </div>

    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="absolute bottom-6 right-6"
    >
      <Globe size={48} className="text-purple-400 opacity-60" />
    </motion.div>
  </div>
);

const CMSSnapshot = () => (
  <div className="relative h-full w-full rounded-2xl border border-slate-200 bg-white p-8 flex gap-4">
    <div className="w-1/4 rounded-lg bg-slate-100" />
    <div className="flex-1 space-y-4">
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.15 }}
          className="h-6 rounded bg-blue-100"
        />
      ))}
    </div>

    <BarChart3 className="absolute bottom-6 right-6 text-blue-500" />
  </div>
);

const EcommerceSnapshot = () => (
  <div className="relative h-full w-full rounded-2xl border border-slate-200 bg-white p-8 flex items-center justify-center">
    <motion.div
      whileHover={{ y: -10 }}
      className="w-44 rounded-xl border border-slate-300 bg-white p-4"
    >
      <div className="mb-3 h-24 rounded bg-slate-100" />
      <div className="mb-2 h-3 rounded bg-slate-200" />
      <div className="h-8 rounded bg-pink-400" />
    </motion.div>

    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 2.5, repeat: Infinity }}
      className="absolute top-6 right-6"
    >
      <Zap className="text-pink-500" />
    </motion.div>

    <motion.div
      animate={{ y: [0, 12, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
      className="absolute bottom-6 left-6"
    >
      <Shield className="text-pink-500" />
    </motion.div>
  </div>
);

/* ======================= SERVICE ITEM ======================= */

const ServiceItem = ({ service, index, setActive }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  useEffect(() => {
    if (inView) setActive(service.id);
  }, [inView, service.id, setActive]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative rounded-3xl border p-6 sm:p-8 transition-all duration-500 overflow-hidden ${
        inView
          ? "border-indigo-400 bg-gradient-to-br from-indigo-50/60 to-purple-50/40 shadow-xl shadow-indigo-100/50"
          : "border-slate-200 bg-white hover:border-indigo-200 hover:shadow-lg"
      }`}
    >
      {/* Background Gradient Glow */}
      <div
        className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${inView ? "opacity-100" : "group-hover:opacity-50"}`}
        style={{
          background: `radial-gradient(circle at top right, ${service.color}15, transparent 70%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Header with Icon */}
        <div className="mb-6 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
              style={{ backgroundColor: service.color }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {service.icon}
            </motion.div>
            <div>
              <div className="mb-1 flex items-center gap-3 text-xs font-bold text-slate-400">
                <span className="text-lg">0{index + 1}</span>
                <span className="uppercase tracking-wider">
                  {service.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>

        <h2 className="mb-4 text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {service.title}
        </h2>

        <p className="mb-6 text-base sm:text-lg text-slate-600 leading-relaxed">
          {service.description}
        </p>

        {/* Features Grid */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {service.features.map((f, idx) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-3 rounded-xl bg-white/60 backdrop-blur-sm px-4 py-3 text-sm font-semibold text-slate-700 border border-slate-100"
            >
              <motion.span
                className="h-2 w-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: service.color }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
              />
              {f}
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          className="inline-flex items-center gap-2 font-bold text-base px-6 py-3 rounded-xl transition-all duration-300"
          style={{
            color: service.color,
            backgroundColor: `${service.color}10`,
          }}
          whileHover={{
            gap: "12px",
            backgroundColor: service.color,
            color: "#ffffff",
            scale: 1.02,
          }}
          whileTap={{ scale: 0.98 }}
        >
          Explore Solution <ArrowRight size={18} />
        </motion.button>
      </div>

      {/* Decorative Corner Element */}
      <div
        className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full blur-3xl opacity-20 transition-opacity duration-500"
        style={{ backgroundColor: service.color }}
      />
    </motion.div>
  );
};

/* ======================= PAGE ======================= */

export default function ServicePage() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div ref={containerRef} className="bg-white">
      <Header />

      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-12 lg:gap-20 px-4 sm:px-6 py-16 sm:py-20 lg:py-24 lg:grid-cols-2">
        {/* LEFT - Service Cards */}
        <div className="space-y-8 sm:space-y-12 lg:space-y-16">
          {SERVICES.map((s, i) => (
            <ServiceItem
              key={s.id}
              service={s}
              index={i}
              setActive={setActiveId}
            />
          ))}
        </div>

        {/* RIGHT - Interactive Dashboard */}
        <div className="lg:sticky lg:top-24 h-[400px] sm:h-[480px] lg:h-[520px] order-first lg:order-last">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="h-full w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            >
              {activeId === "software" && <WebDevVisual />}
              {activeId === "web" && <CybersecurityVisual />}
              {activeId === "cms" && <CloudVisual />}
              {activeId === "ecommerce" && <DataAnalyticsVisual />}
              {activeId === "consultaion" && <ConsultingVisual />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
