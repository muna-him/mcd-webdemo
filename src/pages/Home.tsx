import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { cn } from '@/lib/utils'
import { BRAND } from '@/const'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import type { AppRouter } from '../../api/router'

gsap.registerPlugin(ScrollTrigger)

type DbProperty = Awaited<ReturnType<AppRouter['property']['featured']>>[number]

const formatPrice = (price: string | number) => {
  const num = typeof price === 'string' ? parseFloat(price) : price
  return `₦${num.toLocaleString()}`
}

const formatPropertyType = (type: string) =>
  type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatStatus = (status: string) =>
  status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatSize = (p: DbProperty) => {
  if (p.landSize) return `${p.landSize.toLocaleString()}m²`
  if (p.propertySize) return `${p.propertySize.toLocaleString()}m²`
  return ''
}

const services = [
  { icon: '🏗️', title: 'Construction', desc: 'Quality building from foundation to finish' },
  { icon: '🏘️', title: 'Real Estate', desc: 'Buy, sell, and invest in prime properties' },
  { icon: '🎨', title: 'Painting', desc: 'Professional interior & exterior finishing' },
  { icon: '🏭', title: 'Manufacturing', desc: 'Industrial chemical production' },
  { icon: '📊', title: 'Consultancy', desc: 'Expert property and project advice' },
  { icon: '🌾', title: 'Agriculture', desc: 'Sustainable farming and agribusiness' },
]

const stats = [
  { value: '17+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Completed' },
  { value: '1000+', label: 'Happy Clients' },
  { value: '4', label: 'States Covered' },
]

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [hoveredBtn, setHoveredBtn] = useState(false)
  const { data: featuredProperties, isLoading: featuredLoading, isError: featuredError } = trpc.property.featured.useQuery()

  useEffect(() => {
    const video = videoRef.current
    if (video) video.play().catch(() => {})
  }, [])

  useEffect(() => {
    const content = contentRef.current
    if (!content) return
    const ctx = gsap.context(() => {
      gsap.from(content.children, {
        y: 40, opacity: 0, duration: 1.1, stagger: 0.18, ease: 'power3.out', delay: 0.4,
      })
    })
    return () => ctx.revert()
  }, [])

  useScrollReveal('.reveal-section')

  return (
    <>
      <Helmet>
        <title>Real Estate & Construction | Mcdavidson Technologies</title>
        <meta name="description" content="Enugu's most trusted name in real estate, construction, and property development. Verified listings, transparent pricing, exceptional service." />
        <meta property="og:title" content="Real Estate & Construction | Mcdavidson Technologies" />
        <meta property="og:description" content="Enugu's most trusted name in real estate, construction, and property development." />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative w-full h-screen min-h-[640px] overflow-hidden bg-[#06152D]"
      >
        <video
          ref={videoRef}
          src="/videos/hero-video.mp4"
          muted loop playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,22,40,0.7)_0%,rgba(10,22,40,0.4)_35%,rgba(10,22,40,0.75)_100%)]" />

        <div
          ref={contentRef}
          className="relative z-[2] w-full h-full flex flex-col items-start justify-center gap-7 px-[clamp(32px,4.5vw,72px)]"
        >
          <span className="text-xs font-medium tracking-[0.28em] text-[#e67e22] uppercase">
            Trusted Real Estate Since {BRAND.founded}
          </span>
          <h1 className="text-[clamp(44px,7vw,108px)] font-normal tracking-[-0.03em] leading-[1.02] text-white max-w-[920px] [text-shadow:0_2px_24px_rgba(0,0,0,0.25)]">
            Your Dream
            <br />
            <span className="text-[#e67e22]">Property</span> Awaits
          </h1>
          <p className="text-[clamp(15px,1.2vw,18px)] font-light leading-[1.65] text-white max-w-[520px]">
            Mcdavidson Technologies Limited — Enugu's most trusted name in real estate, construction, and property development. Verified listings, transparent pricing, exceptional service.
          </p>
          <div className="flex gap-4 mt-3 flex-wrap">
            <Link
              to="/projects"
              onMouseEnter={() => setHoveredBtn(true)}
              onMouseLeave={() => setHoveredBtn(false)}
              className={cn(
                "text-[13px] font-medium tracking-[0.14em] uppercase no-underline py-4 px-9 border border-[#e67e22] cursor-pointer transition-all duration-300 font-['Helvetica_Neue',sans-serif]",
                hoveredBtn ? "text-[#06152D] bg-[#e67e22]" : "text-white bg-transparent"
              )}
            >
              Browse Properties
            </Link>
            <Link
              to="/contact"
              className="text-[13px] font-medium tracking-[0.14em] text-white bg-transparent border border-white/50 py-4 px-9 cursor-pointer uppercase font-['Helvetica_Neue',sans-serif] no-underline transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#06152D] border-t border-white/10 py-10 px-[clamp(20px,4vw,60px)]">
        <div className="reveal-section max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-[clamp(32px,4vw,48px)] font-semibold text-[#e67e22] tracking-[-0.02em] leading-none">{stat.value}</p>
              <p className="text-xs text-white/60 tracking-[0.1em] uppercase mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-white py-[120px] px-[clamp(20px,4vw,60px)]">
        <div className="reveal-section max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-20 items-center">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">About Us</p>
            <h2 className="text-[clamp(32px,4vw,52px)] font-normal tracking-[-0.03em] leading-[1.1] text-[#06152D] mb-6">
              Building Africa's Future, One Property at a Time
            </h2>
            <p className="text-base leading-[1.8] text-[#444444] mb-5">
              Since {BRAND.founded}, Mcdavidson Technologies Limited has been at the forefront of real estate development in Nigeria. From luxury residential estates to commercial complexes, we deliver projects that stand the test of time.
            </p>
            <p className="text-base leading-[1.8] text-[#444444] mb-8">
              Our commitment to integrity, quality construction, and timely delivery has made us the trusted choice for families, investors, and businesses across Enugu, Delta, Abuja, and Lagos.
            </p>
            <Link to="/about" className="text-[13px] font-medium tracking-[0.14em] text-[#06152D] no-underline uppercase border-b-2 border-[#e67e22] pb-1">
              Learn More About Us →
            </Link>
          </div>
          <div className="relative">
            <img src="/images/construction.jpg" alt="Construction" loading="lazy" className="w-full h-auto block" />
            <div className="absolute -bottom-6 -left-6 bg-[#e67e22] py-6 px-8">
              <p className="text-3xl font-semibold text-white">17+</p>
              <p className="text-xs text-white tracking-[0.1em] uppercase">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-neutral-100 py-[120px] px-[clamp(20px,4vw,60px)]">
        <div className="max-w-[1560px] mx-auto">
          <div className="reveal-section flex justify-between items-baseline mb-[60px] border-b border-neutral-900 pb-5 flex-wrap gap-4">
            <div>
              <h2 className="text-[clamp(36px,5vw,64px)] font-normal tracking-[-0.03em] leading-none text-black">
                Featured Properties
              </h2>
              <p className="text-sm text-neutral-500 mt-2">Handpicked listings in across our major locations</p>
            </div>
            <Link to="/projects" className="text-[13px] tracking-[0.14em] text-[#06152D] uppercase no-underline font-medium">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6">
            {featuredError ? (
              <div className="min-h-[40vh] flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-medium text-gray-900 mb-2">Unable to load content</p>
                  <p className="text-gray-600 mb-4">Please check your connection and try again.</p>
                  <button onClick={() => window.location.reload()} className="text-primary underline hover:no-underline">
                    Retry
                  </button>
                </div>
              </div>
            ) : featuredLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white overflow-hidden">
                  <Skeleton className="w-full h-[240px]" />
                  <div className="p-6">
                    <Skeleton className="w-20 h-3 mb-2" />
                    <Skeleton className="w-[90%] h-[18px] mb-2" />
                    <Skeleton className="w-[60%] h-3.5 mb-4" />
                    <div className="flex justify-between border-t border-neutral-200 pt-4">
                      <Skeleton className="w-[100px] h-[22px]" />
                      <Skeleton className="w-20 h-4" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              (featuredProperties ?? []).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-[#06152D] py-[120px] px-[clamp(20px,4vw,60px)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal-section text-center mb-[60px]">
            <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">What We Do</p>
            <h2 className="text-[clamp(36px,5vw,64px)] font-normal tracking-[-0.03em] leading-none text-white">
              Our Services
            </h2>
          </div>

          <div className="reveal-section grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-[2px] bg-white/10 border border-white/10">
            {services.map((service, i) => (
              <ServiceCard key={service.title} index={i} {...service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="text-[13px] font-medium tracking-[0.14em] text-white border border-white/40 py-4 px-9 uppercase no-underline inline-block transition-all duration-300 hover:bg-[#e67e22] hover:border-[#e67e22]"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-[120px] px-[clamp(20px,4vw,60px)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal-section text-center mb-[60px]">
            <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Why Us</p>
            <h2 className="text-[clamp(36px,5vw,64px)] font-normal tracking-[-0.03em] leading-none text-[#06152D]">
              Why Choose Mcdavidson
            </h2>
          </div>

          <div className="reveal-section grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-10">
            <WhyCard
              number="01"
              title="Verified Listings"
              desc="Every property is thoroughly verified with proper documentation. No scams, no surprises — just genuine listings you can trust."
            />
            <WhyCard
              number="02"
              title="Transparent Pricing"
              desc="We believe in honest, upfront pricing. No hidden fees or unexpected costs. What you see is exactly what you get."
            />
            <WhyCard
              number="03"
              title="Timely Delivery"
              desc="Our track record speaks for itself. We complete projects on schedule, every time. Your time is valuable, and we respect that."
            />
            <WhyCard
              number="04"
              title="Diaspora Friendly"
              desc="Buying from abroad? We provide virtual tours, document verification, and dedicated support for Nigerians in the diaspora."
            />
            <WhyCard
              number="05"
              title="After-Sale Support"
              desc="Our relationship doesn't end at the sale. We provide ongoing property management and support services for all clients."
            />
            <WhyCard
              number="06"
              title="Local Expertise"
              desc="With deep roots in Enugu, Delta, Abuja, and Lagos, we know every neighborhood and can guide you to the perfect location."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#06152D] py-[100px] px-[clamp(20px,4vw,60px)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-15" />
        <div className="reveal-section max-w-[800px] mx-auto text-center relative z-[1]">
          <h2 className="text-[clamp(32px,4vw,56px)] font-normal tracking-[-0.03em] leading-[1.1] text-white mb-6">
            Ready to Find Your <span className="text-[#e67e22]">Perfect Property</span>?
          </h2>
          <p className="text-base leading-[1.7] text-white/75 mb-9">
            Whether you're looking for a family home, an investment property, or commercial space, our team is here to help you every step of the way.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="text-[13px] font-medium tracking-[0.14em] text-[#06152D] bg-[#e67e22] py-4 px-9 uppercase no-underline transition-all duration-300 hover:bg-[#d35400]"
            >
              Get In Touch
            </Link>
            <Link
              to="/projects"
              className="text-[13px] font-medium tracking-[0.14em] text-white border border-white/40 py-4 px-9 uppercase no-underline transition-all duration-300 hover:bg-white/10"
            >
              Browse Listings
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function PropertyCard({ property }: { property: DbProperty }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      to={`/projects/${property.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="no-underline block"
    >
      <div className={cn(
        "bg-white rounded-none overflow-hidden transition-shadow duration-300",
        hovered ? "shadow-[0_12px_40px_rgba(0,0,0,0.12)]" : "shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
      )}>
        <div className="relative pb-[65%] overflow-hidden">
          <img
            src={property.mainImage}
            alt={property.title}
            loading="lazy"
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-transform duration-500",
              hovered ? "scale-105" : "scale-100"
            )}
          />
          <div className="absolute top-4 left-4 bg-[#e67e22] text-white py-1.5 px-3.5 text-[11px] tracking-[0.1em] uppercase font-medium">
            {formatStatus(property.listingStatus)}
          </div>
        </div>
        <div className="p-6">
          <p className="text-[11px] text-[#e67e22] tracking-[0.14em] uppercase mb-2">{formatPropertyType(property.propertyType)}</p>
          <h3 className="text-lg font-medium text-[#06152D] mb-2 tracking-tight">{property.title}</h3>
          <p className="text-sm text-neutral-500 mb-4">{property.city}, {property.state}</p>
          <div className="flex justify-between items-center border-t border-neutral-200 pt-4">
            <p className="text-xl font-semibold text-[#06152D]">{formatPrice(property.price)}</p>
            <div className="flex gap-4 text-sm text-neutral-500">
              {(property.bedrooms ?? 0) > 0 && <span>{property.bedrooms} Beds</span>}
              {formatSize(property) && <span>{formatSize(property)}</span>}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

function ServiceCard({ icon, title, desc, index }: { icon: string; title: string; desc: string; index: number }) {
  return (
    <div className="py-10 px-8 transition-colors duration-300 cursor-default bg-[rgba(10,22,40,0.8)] hover:bg-[rgba(230,126,34,0.15)]">
      <span className="text-[11px] text-white/40 tracking-[0.14em] block mb-4">{String(index + 1).padStart(2, '0')}</span>
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-xl font-medium text-white mb-2.5 tracking-tight">{title}</h3>
      <p className="text-sm text-white/65 leading-[1.55]">{desc}</p>
    </div>
  )
}

function WhyCard({ number, title, desc }: { number: string; title: string; desc: string }) {
  return (
    <div className="py-8 border-t-2 border-[#e67e22]">
      <span className="text-[11px] text-[#e67e22] tracking-[0.14em] font-medium">{number}</span>
      <h3 className="text-xl font-medium text-[#06152D] my-3 tracking-tight">{title}</h3>
      <p className="text-[15px] text-[#444444] leading-[1.65]">{desc}</p>
    </div>
  )
}

function useScrollReveal(selector: string) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
        gsap.from(el, {
          y: 50, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      })
    })
    return () => ctx.revert()
  }, [selector])
}
