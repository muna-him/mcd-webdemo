import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { BRAND } from '@/const'

gsap.registerPlugin(ScrollTrigger)

const coreValues = [
  { title: 'Focus', desc: 'We concentrate our resources and expertise to deliver exceptional results in every project.' },
  { title: 'Diligence', desc: 'Every detail matters. We approach each task with careful attention and thoroughness.' },
  { title: 'Professionalism', desc: 'Our team maintains the highest standards of ethics and competence in all dealings.' },
  { title: 'Dynamism', desc: 'We adapt to changing market conditions and client needs with agility and innovation.' },
  { title: 'Integrity', desc: 'Honesty and transparency form the foundation of every relationship we build.' },
  { title: 'Relationships', desc: 'We prioritize long-term partnerships with clients, partners, and communities.' },
  { title: 'Quality', desc: 'We never compromise on the quality of our construction, materials, or service.' },
]

const stats = [
  { value: '17+', label: 'Years of Excellence' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '1000+', label: 'Satisfied Clients' },
  { value: '3', label: 'States in Nigeria' },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-about').forEach((el) => {
        gsap.from(el, {
          y: 50, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      <Helmet>
        <title>About Us | Mcdavidson Technologies</title>
        <meta name="description" content="Learn about Mcdavidson Technologies — 17+ years of excellence in real estate, construction, and property development across Nigeria." />
        <meta property="og:title" content="About Us | Mcdavidson Technologies" />
        <meta property="og:description" content="17+ years of excellence in real estate, construction, and property development." />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* Page Hero */}
      <section className="relative w-full min-h-[50vh] bg-[#0a1628] flex items-center pt-[120px] pb-20 px-[clamp(20px,4vw,60px)]">
        <div className="absolute inset-0 bg-[url(/images/hero-bg.jpg)] bg-cover bg-center opacity-20" />
        <div className="max-w-[1400px] mx-auto relative z-10">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">About Us</p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white max-w-[800px]">
            {BRAND.fullName}
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-[100px] px-[clamp(20px,4vw,60px)]">
        <div className="reveal-about max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-[80px] items-center">
          <div>
            <h2 className="text-[clamp(28px,3.5vw,44px)] font-normal tracking-[-0.03em] leading-[1.15] text-[#0a1628] mb-[28px]">
              Our Story
            </h2>
            <p className="text-base leading-[1.8] text-neutral-600 mb-5">
              Founded in {BRAND.founded}, Mcdavidson Technologies Limited began with a simple vision: to transform the real estate landscape in Nigeria through integrity, innovation, and unwavering commitment to quality.
            </p>
            <p className="text-base leading-[1.8] text-neutral-600 mb-5">
              What started as a small construction firm in Enugu has grown into a multi-faceted industrial empire spanning real estate development, construction, manufacturing, agriculture, and logistics. Our journey has been guided by our founding principle — <em className="text-[#e67e22]">"We ain't smarter, It's all God's Grace."</em>
            </p>
            <p className="text-base leading-[1.8] text-neutral-600">
              Today, we are proud to be one of the most trusted names in Nigerian real estate, with a portfolio that includes luxury residential estates, commercial complexes, and industrial facilities across Enugu, Abuja, and Lagos.
            </p>
          </div>
          <div>
            <img src="/images/team.jpg" alt="Our Team" loading="lazy" className="w-full h-auto block" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-neutral-100 py-[100px] px-[clamp(20px,4vw,60px)]">
        <div className="reveal-about max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-10">
          <div className="bg-[#0a1628] p-12">
            <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-5">Our Mission</p>
            <p className="text-[clamp(18px,2vw,24px)] font-normal leading-[1.6] text-white">
              To be the largest industrial empire in Africa through constructive innovation, real estate development and technology — eradicating poverty through job creation, customer satisfaction, and human development.
            </p>
          </div>
          <div className="bg-white p-12 border-2 border-[#e67e22]">
            <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-5">Our Vision</p>
            <p className="text-[clamp(18px,2vw,24px)] font-normal leading-[1.6] text-[#0a1628]">
              To attain and remain the greatest single industrial empire on earth, eradicating poverty in Africa through constructive innovation, job creation, customer satisfaction, and human development.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-[100px] px-[clamp(20px,4vw,60px)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal-about text-center mb-[60px]">
            <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">What Drives Us</p>
            <h2 className="text-[clamp(36px,5vw,64px)] font-normal tracking-[-0.03em] leading-none text-[#0a1628]">
              Core Values
            </h2>
          </div>

          <div className="reveal-about grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-8">
            {coreValues.map((value) => (
              <div key={value.title} className="p-8 bg-neutral-100 border-t-[3px] border-t-[#e67e22]">
                <h3 className="text-xl font-medium text-[#0a1628] mb-3">{value.title}</h3>
                <p className="text-[15px] text-neutral-600 leading-[1.65]">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0a1628] py-20 px-[clamp(20px,4vw,60px)]">
        <div className="reveal-about max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-[clamp(32px,4vw,48px)] font-semibold text-[#e67e22] tracking-[-0.02em] leading-none">{stat.value}</p>
              <p className="text-[13px] text-white/60 tracking-[0.1em] uppercase mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team/Leadership */}
      <section className="bg-white py-[100px] px-[clamp(20px,4vw,60px)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal-about text-center mb-[60px]">
            <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Our People</p>
            <h2 className="text-[clamp(36px,5vw,64px)] font-normal tracking-[-0.03em] leading-none text-[#0a1628]">
              Leadership Team
            </h2>
          </div>

          <div className="reveal-about grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-10">
            <TeamCard name="Engr. Makuachukwu Chidiebere" role="Founder & CEO" desc="With over 20 years of experience in construction and real estate, Engr. Makuachukwu leads the company's strategic vision." />
            <TeamCard name="Dr. Makuachukwu Obiageli" role="Managing Director" desc="Oversees daily operations and ensures every project meets our exacting standards of quality." />
            <TeamCard name="Engr. Makuachukwu Praise" role="Head of Real Estate" desc="Leading our property sales and acquisitions with deep market expertise across Enugu, Abuja, and Lagos." />
            <TeamCard name="Arc. Ngozi Adebayo" role="Chief Architect" desc="Designs stunning spaces that blend functionality with aesthetic excellence for every project." />
          </div>
        </div>
      </section>
    </>
  )
}

function TeamCard({ name, role, desc }: { name: string; role: string; desc: string }) {
  return (
    <div className="text-center p-8">
      <div className="w-[120px] h-[120px] rounded-full bg-[#0a1628] mx-auto mb-6 flex items-center justify-center text-[40px] text-[#e67e22] font-semibold">
        {name.split(' ').map(n => n[0]).join('')}
      </div>
      <h3 className="text-xl font-medium text-[#0a1628] mb-1.5">{name}</h3>
      <p className="text-[13px] text-[#e67e22] tracking-[0.1em] uppercase mb-3">{role}</p>
      <p className="text-sm text-neutral-600 leading-[1.6]">{desc}</p>
    </div>
  )
}
