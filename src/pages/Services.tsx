import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import {
  HardHat,
  Building2,
  PaintbrushVertical,
  FlaskConical,
  LineChart,
  ClipboardList,
  Wheat,
  Wrench,
  Truck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  type LucideIcon,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services: {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  features: string[]
  icon: LucideIcon
  tag: string
}[] = [
  {
    id: 'construction',
    title: 'Civil & Building Construction',
    shortDesc: 'Quality building from foundation to finish',
    fullDesc:
      'We provide comprehensive construction engineering for luxury residential estates, commercial developments, and industrial infrastructures. From precision soil tests to turnkey architectural delivery, our certified engineers guarantee safety, durability, and world-class aesthetics.',
    features: [
      'Multi-storey residential & commercial buildings',
      'Road construction & storm drainage engineering',
      'Structural remodeling & modern renovations',
      'Quality assurance with standard test cubes & reports',
      'Turnkey project management & site supervision',
      'Strict adherence to Nigerian & British building codes',
    ],
    icon: HardHat,
    tag: 'Core Engineering',
  },
  {
    id: 'real-estate',
    title: 'Real Estate Development & Brokerage',
    shortDesc: 'Buy, sell, and invest in prime properties',
    fullDesc:
      'Our real estate division manages property development, strategic land acquisitions, and verified title transfers across Enugu, Abuja, Lagos, and Delta states. We empower local and diaspora investors with guaranteed documentation and high-yield properties.',
    features: [
      'Verified property acquisitions & direct sales',
      'C of O, Governor’s Consent & Gazette verification',
      'Diaspora concierge & virtual site walkthroughs',
      'Flexible milestone-based payment structures',
      'Commercial plaza & estate development advisory',
      'Property valuation & title regularisation',
    ],
    icon: Building2,
    tag: 'Property Portfolio',
  },
  {
    id: 'painting',
    title: 'Architectural Painting & Coatings',
    shortDesc: 'Professional interior & exterior finishing',
    fullDesc:
      'Our finishes define elegance. We apply weather-resistant coatings, textured stucco, Venetian plaster, and premium paints formulated to endure harsh tropical climates while enhancing structural beauty.',
    features: [
      'Interior luxury satin & matte finishes',
      'Exterior weather-shield & anti-fungal coatings',
      'Decorative wall screeding & textured finishes',
      'Industrial protective epoxy floor coatings',
      'Color consulting & digital 3D visualization',
      'Commercial & high-rise painting execution',
    ],
    icon: PaintbrushVertical,
    tag: 'Finishing & Aesthetics',
  },
  {
    id: 'manufacturing',
    title: 'Chemical & Paint Manufacturing',
    shortDesc: 'Industrial chemical production',
    fullDesc:
      'We manufacture premium architectural paints, industrial adhesives, and construction chemicals. Our modern production plant ensures consistent viscosity, vibrant pigments, and high-coverage formulations for bulk commercial use.',
    features: [
      'Water-based emulsions & gloss enamel paints',
      'Waterproofing sealants & bonding adhesives',
      'Custom industrial formulations & bulk distribution',
      'Chemical quality control laboratory testing',
      'Contract manufacturing for contractors & distributors',
      'Eco-friendly low-VOC formulations',
    ],
    icon: FlaskConical,
    tag: 'Industrial Chemistry',
  },
  {
    id: 'consultancy',
    title: 'Real Estate & Project Consultancy',
    shortDesc: 'Expert property and project advice',
    fullDesc:
      'Our consultancy arm provides rigorous financial feasibility analyses, urban planning advisory, and legal due diligence for institutional investors, land buyers, and corporate developers.',
    features: [
      'Real estate investment ROI modeling & market studies',
      'Architectural master-planning & CAD review',
      'Title registration & statutory compliance facilitation',
      'Cost estimation & quantity surveying audits',
      'Diaspora investment risk management',
      'Contract dispute resolution & project mediation',
    ],
    icon: LineChart,
    tag: 'Advisory & Due Diligence',
  },
  {
    id: 'contract',
    title: 'General Contracting & Procurement',
    shortDesc: 'Full-service project execution',
    fullDesc:
      'As a principal contractor, we orchestrate large-scale engineering works, coordinate specialized subcontractors, procure certified building materials, and maintain strict budget discipline.',
    features: [
      'End-to-end general contracting & EPC delivery',
      'Heavy materials procurement & logistics',
      'Subcontractor quality management & safety enforcement',
      'Transparent milestone billing & escrow management',
      'Regulatory approvals & municipal permits clearance',
      'Guaranteed on-schedule project handover',
    ],
    icon: ClipboardList,
    tag: 'Turnkey Contracts',
  },
  {
    id: 'agriculture',
    title: 'Commercial Agriculture & Agribusiness',
    shortDesc: 'Sustainable farming and agribusiness',
    fullDesc:
      'Our agricultural operations focus on national food security, mechanised farming, agro-processing, and sustainable farm management across Nigeria’s fertile agrarian corridors.',
    features: [
      'Commercial crop cultivation & poultry farming',
      'Farm management & agricultural advisory',
      'Modern mechanized irrigation & storage systems',
      'Agro-allied processing & value addition',
      'Youth employment & rural development programs',
      'Supply chain linkages with FMCG distributors',
    ],
    icon: Wheat,
    tag: 'Agribusiness',
  },
  {
    id: 'facility',
    title: 'Estate & Facility Management',
    shortDesc: 'Complete property maintenance solutions',
    fullDesc:
      'We safeguard property asset values through scheduled mechanical maintenance, 24/7 estate security oversight, waste management, and dedicated tenant liaison services.',
    features: [
      'Preventive electrical & plumbing infrastructure care',
      'Access control & 24/7 security protocol coordination',
      'Common area power generation & solar microgrids',
      'Routine structural inspections & remedial repairs',
      'Tenant billing & service charge administration',
      'Janitorial, landscaping, and environmental sanitation',
    ],
    icon: Wrench,
    tag: 'Asset Management',
  },
  {
    id: 'logistics',
    title: 'Heavy Haulage & Supply Chain Logistics',
    shortDesc: 'Efficient supply chain and delivery',
    fullDesc:
      'Our logistics fleet ensures prompt transport of heavy equipment, quarry aggregates, steel reinforcement, and building components to construction sites across the country.',
    features: [
      'Heavy construction equipment hauling & lowbed transport',
      'Aggregates, granite, and bulk cement haulage',
      'Real-time GPS fleet tracking & route optimization',
      'Dedicated driver safety training & vehicle maintenance',
      'Direct-to-site delivery guarantees',
      'Warehousing and site material staging',
    ],
    icon: Truck,
    tag: 'Fleet & Haulage',
  },
]

export default function Services() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-service').forEach((el) => {
        gsap.from(el, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      <Helmet>
        <title>Our Services & Capabilities | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Civil engineering, verified real estate brokerage, chemical manufacturing, facility management, and logistics across Nigeria."
        />
        <meta property="og:title" content="Our Services | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full min-h-[46vh] bg-obsidian flex items-center pt-[130px] px-4 sm:px-8 pb-[60px] overflow-hidden">
        {/* Ambient atmospheric glow orbs matching Projects & Gallery */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(197,163,85,0.18) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)" }}
        />

        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] border border-gold/40 text-gold bg-gold/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Comprehensive Capabilities
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            Integrated Solutions for <span className="gold-text">Modern Infrastructure</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            From structural engineering and luxury property brokerage to paint manufacturing and haulage, our multidimensional expertise powers sustainable developments across Nigeria.
          </p>
        </div>
      </section>

      {/* ─── Services Showcase ────────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] py-16 sm:py-24 px-4 sm:px-8 min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <div className="flex flex-col gap-12 sm:gap-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="reveal-service cms-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start transition-all duration-300 hover:shadow-luxury"
              >
                {/* Left Column: Title & Full Description */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-obsidian shadow-gold-glow shrink-0"
                      style={{ background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 100%)' }}
                    >
                      <service.icon className="w-7 h-7 text-obsidian" strokeWidth={1.8} />
                    </div>
                    <div>
                      <span className="badge-gold text-[10px] uppercase font-bold">
                        {service.tag}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mt-1">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
                    {service.fullDesc}
                  </p>

                  <div className="pt-2">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 no-underline"
                    >
                      <span>Request Service Proposal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Key Deliverables & Features */}
                <div className="lg:col-span-5 bg-neutral-50/90 rounded-2xl p-6 border border-border/80 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Key Capabilities & Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-600 leading-snug">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ──────────────────────────── */}
      <section className="bg-obsidian py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden text-center">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 50% 120%, rgba(197,163,85,0.15) 0%, transparent 60%)' }}
        />
        <div className="reveal-service max-w-2xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] border border-gold/40 text-gold bg-gold/10">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Custom Advisory
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Need a Bespoke Engineering or Real Estate Solution?
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white/70">
            Every project has distinct technical and financial requirements. Speak with our principal engineers and property consultants today.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 no-underline"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Contact Us Today</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
