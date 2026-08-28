import { Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Sparkles,
  ArrowRight,
  MapPin,
  Briefcase,
  Clock,
  CheckCircle2,
  Users,
  GraduationCap,
  Heart,
  TrendingUp,
  Award,
  HandshakeIcon,
  FileText,
  Send,
} from 'lucide-react'

const formatJobType = (type: string) => {
  const map: Record<string, string> = { full_time: 'Full-time', part_time: 'Part-time', contract: 'Contract', internship: 'Internship' }
  return map[type] ?? type
}

const benefits = [
  { label: 'Competitive Salary', icon: TrendingUp },
  { label: 'Career Growth', icon: GraduationCap },
  { label: 'Health Insurance', icon: Heart },
  { label: 'Professional Training', icon: Award },
  { label: 'Performance Bonuses', icon: TrendingUp },
  { label: 'Supportive Team', icon: HandshakeIcon },
]

export default function Careers() {
  const { data, isLoading, isError } = trpc.job.list.useQuery()
  const jobs = data?.items ?? []

  return (
    <>
      <Helmet>
        <title>Careers & Open Positions | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Join our team at Mcdavidson Technologies. Explore career opportunities in real estate, construction, and more."
        />
        <meta property="og:title" content="Careers | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full min-h-[46vh] bg-obsidian flex items-center pt-[130px] px-4 sm:px-8 pb-[60px] overflow-hidden">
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
            Join Our Team
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            Build Your Future With <span className="gold-text">Mcdavidson</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            Be part of a team that's shaping Africa's infrastructure. Explore current opportunities across engineering, real estate, and corporate operations.
          </p>
        </div>
      </section>

      {/* ─── Benefits Strip ──────────────────────── */}
      <section className="bg-white border-b border-border/60 px-4 sm:px-8 py-10">
        <div className="max-w-[1000px] mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 100%)' }}
            >
              <Users className="w-5 h-5 text-obsidian" />
            </div>
            <div>
              <span className="badge-gold text-[10px] uppercase font-bold">Employee Benefits</span>
              <h2 className="text-lg font-bold text-neutral-900 tracking-tight mt-0.5">Why Work With Us?</h2>
            </div>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.label}
                className="cms-card px-4 py-3.5 flex items-center gap-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/60 flex items-center justify-center shrink-0">
                  <benefit.icon className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="text-sm font-semibold text-neutral-800">{benefit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Open Positions ──────────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] px-4 sm:px-8 py-16 sm:py-24 min-h-[50vh]">
        <div className="max-w-[1000px] mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-neutral-900">
              Open Positions {!isLoading && <span className="text-gold">({jobs.length})</span>}
            </h2>
          </div>

          {isError ? (
            <div className="text-center cms-card p-10 max-w-md mx-auto space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7" />
              </div>
              <p className="text-lg font-bold text-neutral-900">Unable to Load Positions</p>
              <p className="text-sm text-neutral-500">Please check your connection and try again.</p>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {isLoading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="cms-card p-7">
                    <Skeleton className="w-[60%] h-6 mb-3" />
                    <div className="flex gap-3 mb-4">
                      <Skeleton className="w-20 h-5 rounded-full" />
                      <Skeleton className="w-24 h-5 rounded-full" />
                      <Skeleton className="w-16 h-5 rounded-full" />
                    </div>
                    <Skeleton className="w-full h-4 mb-2" />
                    <Skeleton className="w-[80%] h-4" />
                  </div>
                ))
              ) : jobs.length === 0 ? (
                <div className="text-center py-24 px-5">
                  <div className="w-16 h-16 rounded-2xl bg-neutral-100 border border-border/80 flex items-center justify-center mx-auto mb-5">
                    <Briefcase className="w-8 h-8 text-neutral-400" />
                  </div>
                  <p className="text-xl font-bold text-neutral-900 mb-2">No Open Positions</p>
                  <p className="text-sm text-neutral-500">Check back later for new career opportunities.</p>
                </div>
              ) : (
                jobs.map((job) => (
                  <div
                    key={job.id}
                    className="cms-card p-6 sm:p-8 transition-all duration-300 hover:shadow-luxury hover:-translate-y-0.5"
                  >
                    <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
                      <div className="space-y-2">
                        <h3 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">
                          {job.title}
                        </h3>
                        <div className="flex gap-2.5 flex-wrap">
                          {job.department && (
                            <span className="badge-gold text-[10px] uppercase font-bold">{job.department}</span>
                          )}
                          {job.location && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/60">
                              <MapPin className="w-3 h-3" />
                              {job.location}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neutral-100 text-neutral-600 border border-neutral-200/60">
                            <Clock className="w-3 h-3" />
                            {formatJobType(job.type)}
                          </span>
                        </div>
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 no-underline shrink-0"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">{job.description}</p>

                    {job.requirements && job.requirements.length > 0 && (
                      <div className="pt-4 border-t border-border/60">
                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-800 mb-3 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          Key Requirements
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {job.requirements.map((req: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-600 leading-snug">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* ─── Bottom CTA ────────────────────────── */}
          <div className="cms-card p-8 sm:p-10 text-center space-y-4 mt-12 bg-obsidian relative overflow-hidden rounded-3xl">
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(circle at 50% 120%, rgba(197,163,85,0.15) 0%, transparent 60%)' }}
            />
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-gold/30 text-gold bg-gold/8">
                <Send className="w-3 h-3 text-gold" />
                Open Applications
              </div>
              <p className="text-lg sm:text-xl font-bold text-white">
                Don't See a Role That Fits?
              </p>
              <p className="text-sm text-white/60 max-w-md mx-auto">
                We're always looking for talented individuals. Send us your CV and we'll keep you in mind for future opportunities.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 no-underline"
              >
                <Send className="w-4 h-4" />
                <span>Send Your CV</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
