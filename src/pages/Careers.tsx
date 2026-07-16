import { Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'

const formatJobType = (type: string) => {
  const map: Record<string, string> = { full_time: 'Full-time', part_time: 'Part-time', contract: 'Contract', internship: 'Internship' }
  return map[type] ?? type
}

export default function Careers() {
  const { data, isLoading, isError } = trpc.job.list.useQuery()
  const jobs = data?.items ?? []

  return (
    <>
      <Helmet>
        <title>Careers | Mcdavidson Technologies</title>
        <meta name="description" content="Join our team at Mcdavidson Technologies. Explore career opportunities in real estate, construction, and more." />
        <meta property="og:title" content="Careers | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="relative w-full min-h-[40vh] bg-[#0a1628] flex items-center pt-[120px] px-[clamp(20px,4vw,60px)] pb-[60px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Join Our Team</p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white">
            Careers
          </h1>
          <p className="text-base leading-7 text-white/75 max-w-[600px] mt-4">
            Be part of a team that's building Africa's future. Explore current opportunities at Mcdavidson Technologies.
          </p>
        </div>
      </section>

      <section className="bg-white px-[clamp(20px,4vw,60px)] py-20">
        <div className="max-w-[1000px] mx-auto">
          <div className="mb-12 p-8 bg-neutral-100">
            <h2 className="text-[22px] font-medium text-[#0a1628] mb-3">Why Work With Us?</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-5 mt-5">
              {['Competitive Salary', 'Career Growth', 'Health Insurance', 'Professional Training', 'Performance Bonuses', 'Supportive Team'].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <span className="text-[#e67e22] text-base">✓</span>
                  <span className="text-sm text-neutral-600">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <h2 className="text-2xl font-normal tracking-[-0.02em] text-[#0a1628] mb-8">
            Open Positions {isLoading ? '' : `(${jobs.length})`}
          </h2>

          {isError ? (
            <div className="min-h-[40vh] flex items-center justify-center">
              <div className="text-center">
                <p className="text-lg font-medium text-gray-900 mb-2">Unable to load content</p>
                <p className="text-gray-600 mb-4">Please check your connection and try again.</p>
                <button onClick={() => window.location.reload()} className="text-primary underline hover:no-underline">
                  Retry
                </button>
              </div>
            </div>
          ) : (
          <div className="flex flex-col gap-4">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="border border-neutral-200 py-7 px-8">
                  <Skeleton className="w-[60%] h-[22px] mb-3" />
                  <div className="flex gap-4 mb-4">
                    <Skeleton className="w-[60px] h-3.5" />
                    <Skeleton className="w-[100px] h-3.5" />
                    <Skeleton className="w-[60px] h-3.5" />
                  </div>
                  <Skeleton className="w-full h-3.5 mb-2" />
                  <Skeleton className="w-[80%] h-3.5" />
                </div>
              ))
            ) : jobs.length === 0 ? (
              <div className="text-center py-20 px-5">
                <p className="text-xl text-[#0a1628] mb-3">No open positions</p>
                <p className="text-sm text-neutral-500">Check back later for new opportunities.</p>
              </div>
            ) : (
              jobs.map((job) => (
                <div key={job.id} className="border border-neutral-200 py-7 px-8 transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                  <div className="flex justify-between items-start flex-wrap gap-4 mb-3">
                    <div>
                      <h3 className="text-xl font-medium text-[#0a1628] mb-2">{job.title}</h3>
                      <div className="flex gap-4 flex-wrap">
                        {job.department && <span className="text-xs text-[#e67e22] tracking-[0.1em] uppercase">{job.department}</span>}
                        {job.location && <span className="text-xs text-neutral-500">{job.location}</span>}
                        <span className="text-xs text-neutral-500">{formatJobType(job.type)}</span>
                      </div>
                    </div>
                    <Link
                      to="/contact"
                      className="text-xs font-medium tracking-[0.12em] text-white bg-[#e67e22] py-2.5 px-6 uppercase no-underline shrink-0"
                    >
                      Apply
                    </Link>
                  </div>
                  <p className="text-[15px] text-neutral-600 leading-relaxed mb-4">{job.description}</p>
                  {job.requirements && job.requirements.length > 0 && (
                    <div>
                      <p className="text-xs text-neutral-500 tracking-[0.1em] uppercase mb-2">Requirements:</p>
                      <ul className="list-none p-0 m-0 flex flex-col gap-1.5">
                        {job.requirements.map((req: string, i: number) => (
                          <li key={i} className="text-sm text-neutral-600 pl-4 relative">
                            <span className="absolute left-0 text-[#e67e22]">•</span>
                            {req}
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

          <div className="text-center mt-12 p-10 bg-neutral-100">
            <p className="text-base text-[#0a1628] mb-2">Don't see a role that fits?</p>
            <p className="text-sm text-neutral-500 mb-5">We're always looking for talented individuals. Send us your CV.</p>
            <Link to="/contact" className="text-[13px] font-medium tracking-[0.14em] text-[#0a1628] border border-[#0a1628] py-3.5 px-8 uppercase no-underline inline-block">
              Send Your CV
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
