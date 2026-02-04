import React, { useState, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useInView
} from 'framer-motion'
import {
  Code2,
  Monitor,
  Database,
  ShoppingBag,
  ArrowRight,
  Cpu,
  Zap,
  Shield,
  BarChart3,
  Globe
} from 'lucide-react'
import Header from './Header'
import { CloudVisual, ConsultingVisual, CybersecurityVisual, DataAnalyticsVisual, WebDevVisual } from './VisualShare'

/* ======================= SERVICES ======================= */

const SERVICES = [
  {
    id: 'software',
    title: 'Software Solution',
    tagline: 'Enterprise Backbone',
    description:
      'We build resilient architecture that handles millions of requests with zero latency. Precision engineering for the modern age.',
    icon: <Code2 />,
    color: '#6366f1',
    features: ['Microservices', 'Kubernetes', 'Real-time Sync']
  },
  {
    id: 'web',
    title: 'Web Solution',
    tagline: 'Immersive Experiences',
    description:
      'Beyond just a website. We create digital ecosystems that are fast, fluid, and conversion-optimized.',
    icon: <Monitor />,
    color: '#a855f7',
    features: ['Edge SSR', 'Optimized SEO', 'Web Vitals']
  },
  {
    id: 'cms',
    title: 'CMS Development',
    tagline: 'Content Autonomy',
    description:
      'Decoupled headless architectures that give your marketing team total control without touching a line of code.',
    icon: <Database />,
    color: '#3b82f6',
    features: ['Headless API', 'Sanity / Strapi', 'Multi-channel']
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    tagline: 'Global Transactions',
    description:
      'Frictionless checkout flows designed to maximize AOV and customer lifetime value.',
    icon: <ShoppingBag />,
    color: '#ec4899',
    features: ['Stripe / Adyen', 'Inventory Engine', 'Dynamic Pricing']
  }
]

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
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <Cpu className="text-indigo-500" size={56} />
    </motion.div>
  </div>
)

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
)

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
)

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
)

/* ======================= SERVICE ITEM ======================= */

const ServiceItem = ({ service, index, setActive }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-40% 0px -40% 0px' })

  useEffect(() => {
    if (inView) setActive(service.id)
  }, [inView, service.id, setActive])

  return (
    <div
      ref={ref}
      className={`rounded-2xl border p-8 transition-all ${
        inView
          ? 'border-indigo-400 bg-indigo-50/40'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="mb-4 flex items-center gap-4 text-sm text-slate-500">
        <span className="font-bold">0{index + 1}</span>
        <span>{service.tagline}</span>
      </div>

      <h2 className="mb-3 text-2xl font-bold text-slate-900">
        {service.title}
      </h2>

      <p className="mb-6 text-slate-600">{service.description}</p>

      <div className="mb-6 grid grid-cols-2 gap-3">
        {service.features.map(f => (
          <div key={f} className="flex items-center gap-2 text-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: service.color }}
            />
            {f}
          </div>
        ))}
      </div>

      <button className="inline-flex items-center gap-2 font-semibold text-indigo-600 transition-all hover:gap-3">
        Explore Solution <ArrowRight size={16} />
      </button>
    </div>
  )
}

/* ======================= PAGE ======================= */

export default function ServicePage() {
  const [activeId, setActiveId] = useState(SERVICES[0].id)
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  })

  return (
    <div ref={containerRef} className="bg-white">
      <Header />

      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-20 px-6 py-24 lg:grid-cols-2">
        {/* LEFT */}
        <div className="space-y-16">
          {SERVICES.map((s, i) => (
            <ServiceItem
              key={s.id}
              service={s}
              index={i}
              setActive={setActiveId}
            />
          ))}
        </div>

        {/* RIGHT */}
        <div className="sticky top-24 h-[520px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="h-full"
            >
              {activeId === 'software' && <WebDevVisual />}
              {activeId === 'web' && <CybersecurityVisual />}
              {activeId === 'cms' && <CloudVisual />}
              {activeId === 'ecommerce' && <DataAnalyticsVisual />}
              {activeId === 'consultaion' &&  <ConsultingVisual/>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
