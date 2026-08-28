import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { BRAND } from '@/const'
import {
  Sparkles,
  ShieldCheck,
  Building2,
  Award,
  Users,
  Target,
  Compass,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Globe2,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const coreValues = [
  { title: 'Focus', desc: 'We concentrate our resources and technical expertise to deliver exceptional architectural results in every project.' },
  { title: 'Diligence', desc: 'Every detail matters. We approach each structural and real estate task with rigorous precision and thoroughness.' },
  { title: 'Professionalism', desc: 'Our team maintains international engineering codes of ethics, statutory compliance, and transparent advisory.' },
  { title: 'Dynamism', desc: 'We adapt to evolving modern architectural trends and client needs with speed, modern software, and agile execution.' },
  { title: 'Integrity', desc: 'Absolute honesty and legal clarity form the unshakable foundation of all land acquisitions and construction contracts.' },
  { title: 'Relationships', desc: 'We prioritize lifelong multi-generational partnerships with homeowners, institutional investors, and communities.' },
  { title: 'Quality', desc: 'We never compromise on the quality of our concrete grades, structural steel, European fixtures, or exterior finishes.' },
]

const stats = [
  { value: '17+', label: 'Years of Excellence', sub: 'Established 2007' },
  { value: '500+', label: 'Projects Delivered', sub: 'Commercial & Residential' },
  { value: '1,000+', label: 'Satisfied Clients', sub: 'Nigeria & Diaspora' },
  { value: '4', label: 'Key Regional Hubs', sub: 'Enugu · Abuja · Lagos · Asaba' },
]

export default function About() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-about').forEach((el) => {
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
        <title>About Us | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Learn about Mcdavidson Technologies — 17+ years of engineering excellence, verified real estate, and property development across Nigeria."
        />
        <meta property="og:title" content="About Us | Mcdavidson Technologies" />
        <meta property="og:description" content="17+ years of excellence in real estate, construction, and property development." />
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
            Our Corporate Legacy
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            Pioneering Luxury & <span className="gold-text">Engineering Excellence</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            Since {BRAND.founded}, {BRAND.fullName} has evolved into an indigenous multi-sector powerhouse delivering verified property developments, sustainable agriculture, and state-of-the-art civil infrastructure.
          </p>
        </div>
      </section>

      {/* ─── Stats Bar ────────────────────────────── */}
      <section className="bg-white border-b border-border/80 py-10 px-4 sm:px-8">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-2 space-y-1">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight gold-text">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-bold text-neutral-800 tracking-wide">
                {stat.label}
              </p>
              <p className="text-[11px] text-neutral-400 font-medium">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Story Section ────────────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] py-16 sm:py-24 px-4 sm:px-8">
        <div className="reveal-about max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2">
              <span className="badge-gold">Our Foundation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
              From Humble Beginnings to National Impact
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
              Founded in {BRAND.founded}, Mcdavidson Technologies Limited began with a clear purpose: to transform Nigeria's real estate and construction industry through uncompromising structural integrity, transparent documentation, and authentic customer care.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
              What began as a focused engineering firm in Enugu has expanded into a diversified industrial group encompassing civil engineering, residential estate development, chemical manufacturing, commercial agriculture, and corporate logistics.
            </p>
            <div className="p-5 rounded-2xl bg-white border border-border shadow-xs border-l-4 border-l-gold space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gold">Our Guiding Principle</p>
              <blockquote className="text-base font-bold text-neutral-900 italic">
                "{BRAND.tagline}"
              </blockquote>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-border shadow-luxury">
              <img
                src="/images/team.jpg"
                alt="Mcdavidson Leadership and Team"
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Mission & Vision Glass Cards ─────────── */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-8 border-y border-border/80">
        <div className="reveal-about max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="rounded-3xl bg-obsidian p-8 sm:p-10 text-white relative overflow-hidden shadow-luxury space-y-4">
            <div
              aria-hidden
              className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(197,163,85,0.2) 0%, transparent 70%)" }}
            />
            <div className="w-12 h-12 rounded-2xl bg-gold/20 border border-gold/40 flex items-center justify-center">
              <Target className="w-6 h-6 text-gold" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Corporate Mission</p>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
              Constructive Innovation & Wealth Creation
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-white/75">
              To be the largest industrial empire in Africa through constructive innovation, real estate development, and technology — eradicating poverty through job creation, unmatched customer satisfaction, and human capital development.
            </p>
          </div>

          {/* Vision */}
          <div className="rounded-3xl cms-card p-8 sm:p-10 border border-border shadow-luxury space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Compass className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Strategic Vision</p>
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight leading-snug">
              Africa's Benchmark for Real Estate & Industry
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
              To attain and remain the greatest single industrial empire on earth, transforming lives across Africa through world-class building technologies, verified property investments, and long-term socio-economic growth.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Core Values ──────────────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="reveal-about text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="badge-gold">Guiding Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
              Our 7 Pillars of Excellence
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500">
              The fundamental standards that direct every blueprint, negotiation, and construction site.
            </p>
          </div>

          <div className="reveal-about grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, i) => (
              <div
                key={value.title}
                className="cms-card p-7 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono text-gold bg-gold/10 px-2.5 py-0.5 rounded-full">
                      0{i + 1}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 tracking-tight">{value.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Leadership Team ──────────────────────── */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-8 border-t border-border/80">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="reveal-about text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="badge-gold">Executive Direction</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
              Leadership Team
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500">
              Experienced industry visionaries guiding Mcdavidson's growth across Africa.
            </p>
          </div>

          <div className="reveal-about grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <TeamCard
              name="Engr. Makuachukwu Chidiebere"
              role="Founder & Chief Executive Officer"
              desc="With over 20 years of structural engineering and project management experience, Engr. Makuachukwu spearheads the company's visionary developments and strategic investments."
            />
            <TeamCard
              name="Dr. Makuachukwu Obiageli"
              role="Managing Director"
              desc="Directs corporate operations, international investor relations, quality assurance frameworks, and organizational governance."
            />
            <TeamCard
              name="Engr. Makuachukwu Praise"
              role="Head of Real Estate & Acquisitions"
              desc="Leads property sales, diaspora portfolio management, and land verification networks across Enugu, Abuja, Lagos, and Delta states."
            />
          </div>
        </div>
      </section>
    </>
  )
}

function TeamCard({ name, role, desc }: { name: string; role: string; desc: string }) {
  const initials = name
    .replace(/(Engr\.|Dr\.)/g, '')
    .trim()
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="cms-card p-8 text-center space-y-4 hover:shadow-luxury transition-all duration-300 hover:-translate-y-1">
      <div
        className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-xl font-bold text-obsidian shadow-gold-glow"
        style={{ background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 100%)' }}
      >
        {initials}
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-bold text-neutral-900 tracking-tight">{name}</h3>
        <p className="text-xs font-semibold text-primary uppercase tracking-wider">{role}</p>
      </div>
      <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
    </div>
  )
}
