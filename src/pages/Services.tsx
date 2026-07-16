import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    id: 'construction',
    title: 'Construction',
    shortDesc: 'Quality building from foundation to finish',
    fullDesc: 'We provide comprehensive construction services for residential, commercial, and industrial projects. From initial groundwork to final finishing touches, our experienced team ensures every structure we build meets the highest standards of safety, durability, and aesthetic appeal.',
    features: [
      'Residential building construction',
      'Commercial and industrial structures',
      'Road and infrastructure development',
      'Renovation and remodeling',
      'Project management and supervision',
      'Quality assurance at every stage',
    ],
    icon: '🏗️',
  },
  {
    id: 'real-estate',
    title: 'Real Estate Development',
    shortDesc: 'Buy, sell, and invest in prime properties',
    fullDesc: 'Our real estate division handles property sales, acquisitions, and development across Enugu, Abuja, and Lagos. Whether you are a first-time buyer, seasoned investor, or diaspora client, we provide end-to-end support to help you make informed property decisions.',
    features: [
      'Property sales and purchases',
      'Real estate investment advisory',
      'Land acquisition and verification',
      'Property valuation services',
      'Diaspora client support',
      'Verified listings only',
    ],
    icon: '🏘️',
  },
  {
    id: 'painting',
    title: 'Painting & Finishing',
    shortDesc: 'Professional interior & exterior finishing',
    fullDesc: 'Our painting and finishing services add the perfect final touch to any building. We use premium-quality paints and materials to deliver flawless finishes that stand the test of time, enhancing both the beauty and value of your property.',
    features: [
      'Interior and exterior painting',
      'Decorative wall finishes',
      'Waterproof coating solutions',
      'Texture and special effects',
      'Color consultation',
      'Commercial-grade applications',
    ],
    icon: '🎨',
  },
  {
    id: 'manufacturing',
    title: 'Chemical Manufacturing',
    shortDesc: 'Industrial chemical production',
    fullDesc: 'We manufacture a range of industrial and construction chemicals including paints, coatings, sealants, and adhesives. Our state-of-the-art production facility ensures consistent quality and competitive pricing for bulk orders.',
    features: [
      'Paint and coating production',
      'Construction chemicals',
      'Industrial adhesives',
      'Custom formulations',
      'Bulk supply capabilities',
      'Quality certified products',
    ],
    icon: '🏭',
  },
  {
    id: 'consultancy',
    title: 'Consultancy',
    shortDesc: 'Expert property and project advice',
    fullDesc: 'Our consultancy division provides expert guidance on property investment, project feasibility, architectural planning, and construction management. We help clients make data-driven decisions that maximize returns and minimize risks.',
    features: [
      'Property investment advisory',
      'Project feasibility studies',
      'Architectural planning support',
      'Construction management consulting',
      'Legal and documentation assistance',
      'Market analysis and reports',
    ],
    icon: '📊',
  },
  {
    id: 'contract',
    title: 'General Contract',
    shortDesc: 'Full-service project execution',
    fullDesc: 'As a general contractor, we manage entire projects from conception to completion. We coordinate subcontractors, procure materials, handle permits, and ensure every aspect of the project is delivered on time and within budget.',
    features: [
      'End-to-end project management',
      'Subcontractor coordination',
      'Material procurement',
      'Permit and compliance handling',
      'Budget management',
      'Timeline optimization',
    ],
    icon: '📋',
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    shortDesc: 'Sustainable farming and agribusiness',
    fullDesc: 'Our agricultural division is committed to food security and sustainable farming. We operate farms, provide agricultural consultancy, and invest in modern farming technologies to boost productivity and create employment opportunities.',
    features: [
      'Commercial farming operations',
      'Agricultural consultancy',
      'Farm management services',
      'Agro-processing support',
      'Rural development initiatives',
      'Employment creation',
    ],
    icon: '🌾',
  },
  {
    id: 'facility',
    title: 'Facility Management',
    shortDesc: 'Complete property maintenance solutions',
    fullDesc: 'We provide comprehensive facility management services to ensure your properties remain in optimal condition. From routine maintenance to emergency repairs, our team keeps your buildings functioning efficiently and looking their best.',
    features: [
      'Routine maintenance services',
      'Emergency repair response',
      'Security management',
      'Cleaning and sanitation',
      'Utility management',
      'Property inspection reports',
    ],
    icon: '🏢',
  },
  {
    id: 'logistics',
    title: 'Logistics',
    shortDesc: 'Efficient supply chain and delivery',
    fullDesc: 'Our logistics division supports construction and real estate operations with efficient transportation, material handling, and supply chain management. We ensure materials and equipment arrive where they are needed, when they are needed.',
    features: [
      'Material transportation',
      'Equipment hauling',
      'Supply chain management',
      'Warehouse operations',
      'Fleet management',
      'On-time delivery guarantee',
    ],
    icon: '🚛',
  },
]

export default function Services() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-service').forEach((el) => {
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
        <title>Our Services | Mcdavidson Technologies</title>
        <meta name="description" content="Construction, real estate, painting, manufacturing, consultancy — comprehensive industrial services across Nigeria." />
        <meta property="og:title" content="Our Services | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* Page Hero */}
      <section style={{ position: 'relative', width: '100%', minHeight: '50vh', backgroundColor: '#0a1628', display: 'flex', alignItems: 'center', padding: '120px clamp(20px, 4vw, 60px) 80px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/construction.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2 }} />
        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '11px', letterSpacing: '0.24em', color: '#e67e22', textTransform: 'uppercase', marginBottom: '18px' }}>What We Do</p>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.05, color: '#ffffff', maxWidth: '800px' }}>
            Our Services
          </h1>
          <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'rgba(255,255,255,0.75)', maxWidth: '600px', marginTop: '20px' }}>
            From construction to consultancy, we offer a comprehensive range of services designed to meet all your real estate and industrial needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ backgroundColor: '#ffffff', padding: '100px clamp(20px, 4vw, 60px)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {services.map((service, index) => (
              <div
                key={service.id}
                className="reveal-service"
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${index % 2 === 0 ? '350px' : '350px'}), 1fr))`,
                  gap: '60px',
                  alignItems: 'start',
                }}
              >
                <div style={{ order: index % 2 === 0 ? 0 : 1 }}>
                  <span style={{ fontSize: '48px', display: 'block', marginBottom: '20px' }}>{service.icon}</span>
                  <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, color: '#0a1628', marginBottom: '16px' }}>
                    {service.title}
                  </h2>
                  <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#444444', marginBottom: '24px' }}>
                    {service.fullDesc}
                  </p>
                  <Link
                    to="/contact"
                    style={{ fontSize: '13px', fontWeight: 500, letterSpacing: '0.14em', color: '#e67e22', textTransform: 'uppercase', textDecoration: 'none' }}
                  >
                    Enquire Now →
                  </Link>
                </div>
                <div style={{ order: index % 2 === 0 ? 1 : 0 }}>
                  <div style={{ backgroundColor: '#f4f4f5', padding: '40px', borderLeft: '3px solid #e67e22' }}>
                    <p style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#e67e22', textTransform: 'uppercase', marginBottom: '20px', fontWeight: 500 }}>
                      What We Offer
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {service.features.map((feature) => (
                        <li key={feature} style={{ fontSize: '15px', color: '#444444', paddingLeft: '20px', position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, top: '10px', width: '8px', height: '2px', backgroundColor: '#e67e22' }} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#0a1628', padding: '80px clamp(20px, 4vw, 60px)' }}>
        <div className="reveal-service" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, color: '#ffffff', marginBottom: '20px' }}>
            Need a Custom Solution?
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.7)', marginBottom: '32px', lineHeight: 1.7 }}>
            Every project is unique. Contact us to discuss how we can tailor our services to meet your specific requirements.
          </p>
          <Link
            to="/contact"
            style={{ fontSize: '13px', fontWeight: 500, letterSpacing: '0.14em', color: '#0a1628', backgroundColor: '#e67e22', padding: '16px 36px', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-block' }}
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}
