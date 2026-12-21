import { Link } from 'react-router'
import { BRAND, CONTACT } from '@/const'
import { BrandLogo } from '@/components/BrandLogo'
import {
  Hammer, MapPin, Mail, Phone,
  Wrench, Sprout, Truck, Building2,
  BookOpen, MessageCircle, LayoutDashboard,
  FolderOpen, BriefcaseBusiness, LineChart,
  PaintbrushVertical, FlaskConical, ClipboardList,
  ChevronRight, Sparkles, ShieldCheck,
} from 'lucide-react'

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-obsidian text-white overflow-hidden relative"
    >
      {/* Ambient glow — consistent with page heroes */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(197,163,85,0.10) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)" }}
      />

      {/* ─── Top CTA Banner ──────────────────────── */}
      <div className="relative z-10 border-b border-white/8">
        <div className="max-w-7xl mx-auto w-full px-6 py-10 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-gold/30 text-gold bg-gold/8 mb-3">
              <Sparkles className="w-3 h-3 text-gold" />
              Start Your Investment Journey
            </div>
            <p className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
              Ready to secure premium property in Nigeria?
            </p>
            <p className="text-xs text-white/50 mt-1">
              Speak with our advisory team for verified listings and flexible payment plans.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 no-underline shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span>Book a Consultation</span>
          </Link>
        </div>
      </div>

      {/* ─── Main Content Grid ───────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-14 pb-20 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-12 gap-y-10 pb-12 border-b border-white/8">
          {/* Brand Column */}
          <div className="flex flex-col">
            <div className="mb-5">
              <BrandLogo variant="light" className="h-14 sm:h-16" />
            </div>
            <p className="text-sm text-white/70 leading-7 max-w-[280px] mb-3">
              {BRAND.fullName} — Building Africa&apos;s future through real estate,
              construction, and engineering excellence since {BRAND.founded}.
            </p>
            {/* Verified Titles badge (CAC badge hidden until RC number is supplied) */}
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/8">
              <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/60 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                Verified Titles
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <div className="flex flex-col gap-2.5">
              <FooterNavLink to="/"          icon={LayoutDashboard}>Home</FooterNavLink>
              <FooterNavLink to="/about"     icon={Building2}>About Us</FooterNavLink>
              <FooterNavLink to="/services"  icon={BriefcaseBusiness}>Services</FooterNavLink>
              <FooterNavLink to="/projects"  icon={FolderOpen}>Projects</FooterNavLink>
              <FooterNavLink to="/gallery"   icon={PaintbrushVertical}>Gallery</FooterNavLink>
              <FooterNavLink to="/blog"      icon={BookOpen}>Blog</FooterNavLink>
              <FooterNavLink to="/contact"   icon={MessageCircle}>Contact</FooterNavLink>
            </div>
          </div>

          {/* Services */}
          <div>
            <FooterHeading>Our Services</FooterHeading>
            <div className="flex flex-col gap-2.5">
              <FooterNavLink to="/services" icon={Hammer}>Construction</FooterNavLink>
              <FooterNavLink to="/services" icon={Building2}>Real Estate</FooterNavLink>
              <FooterNavLink to="/services" icon={LineChart}>Consultancy</FooterNavLink>
              <FooterNavLink to="/services" icon={Wrench}>Facility Mgmt</FooterNavLink>
              <FooterNavLink to="/services" icon={FlaskConical}>Manufacturing</FooterNavLink>
              <FooterNavLink to="/services" icon={Sprout}>Agriculture</FooterNavLink>
              <FooterNavLink to="/services" icon={ClipboardList}>General Contract</FooterNavLink>
              <FooterNavLink to="/services" icon={Truck}>Logistics</FooterNavLink>
            </div>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Contact Us</FooterHeading>
            <div className="flex flex-col gap-5">
              {/* Phone */}
              <div>
                <p className="text-[10px] text-gold/60 mb-2 uppercase tracking-[0.14em] font-bold">Phone</p>
                <div className="flex flex-col gap-1.5">
                  {CONTACT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+234${phone}`}
                      className="flex items-center gap-2.5 text-sm text-white/70 no-underline hover:text-gold transition-colors duration-250 group"
                    >
                      <span
                        className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-all duration-250 group-hover:bg-gold/15"
                        style={{ background: 'rgba(255,255,255,0.04)' }}
                      >
                        <Phone className="h-3.5 w-3.5 text-white/40 group-hover:text-gold transition-colors duration-250" />
                      </span>
                      +234 {phone}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div>
                <p className="text-[10px] text-gold/60 mb-2 uppercase tracking-[0.14em] font-bold">Email</p>
                <a
                  href="mailto:mcdavidson2000@gmail.com"
                  className="flex items-center gap-2.5 text-sm text-white/70 no-underline hover:text-gold transition-colors duration-250 group"
                >
                  <span
                    className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-all duration-250 group-hover:bg-gold/15"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    <Mail className="h-3.5 w-3.5 text-white/40 group-hover:text-gold transition-colors duration-250" />
                  </span>
                  mcdavidson2000@gmail.com
                </a>
              </div>

              {/* Address */}
              <div>
                <p className="text-[10px] text-gold/60 mb-2 uppercase tracking-[0.14em] font-bold">Address</p>
                <a
                  href="https://maps.google.com/?q=Enugu,Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-white/70 no-underline hover:text-gold transition-colors duration-250 group"
                >
                  <span
                    className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0 mt-0.5 transition-all duration-250 group-hover:bg-gold/15"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    <MapPin className="h-3.5 w-3.5 text-white/40 group-hover:text-gold transition-colors duration-250" />
                  </span>
                  <span className="leading-6">{CONTACT.address}</span>
                </a>
              </div>

              {/* Socials */}
              <div className="flex gap-2.5 mt-1">
                <SocialIcon href={CONTACT.facebook} label="Facebook" color="#1877F2">
                  <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </SocialIcon>
                <SocialIcon href={CONTACT.instagram} label="Instagram" color="#E1306C">
                  <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </SocialIcon>
                <SocialIcon href={`https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}`} label="WhatsApp" color="#25D366">
                  <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </SocialIcon>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Bottom Bar ────────────────────────── */}
        <div className="flex justify-between items-center pt-8 flex-wrap gap-4">
          <div className="space-y-1">
            <p className="text-xs text-white/60 font-medium">
              &copy; {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
            </p>
            <p className="text-[11px] text-white/45 italic">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 items-center">
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/careers">Careers</FooterLink>
            <FooterLink to="/testimonials">Testimonials</FooterLink>
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
            <FooterLink to="/terms">Terms of Service</FooterLink>
            <FooterLink to="/login">Admin Portal</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── Sub-components ─────────────────────────────────── */

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase mb-5 pb-2 border-b border-gold/20 w-fit">
      {children}
    </p>
  )
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center min-h-[44px] px-1 text-xs text-white/65 no-underline hover:text-gold transition-colors duration-200 font-medium"
    >
      {children}
    </Link>
  )
}

function FooterNavLink({
  to, icon: Icon, children,
}: {
  to: string
  icon: React.ElementType
  children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-2.5 min-h-[44px] py-1 text-sm text-white/70 no-underline hover:text-white transition-colors duration-200"
    >
      {/* Icon badge */}
      <span
        className="flex items-center justify-center w-6 h-6 rounded-md shrink-0 transition-all duration-300 group-hover:bg-gold/15 group-hover:scale-110"
        style={{ background: 'rgba(255,255,255,0.04)' }}
      >
        <Icon className="h-3.5 w-3.5 text-white/35 group-hover:text-gold transition-colors duration-250" />
      </span>
      {children}
      <ChevronRight className="h-3 w-3 ml-auto opacity-0 -translate-x-1 group-hover:opacity-40 group-hover:translate-x-0 transition-all duration-250" />
    </Link>
  )
}

function SocialIcon({
  href, label, color, children,
}: {
  href: string
  label: string
  color: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group relative flex items-center justify-center h-11 w-11 rounded-xl overflow-hidden text-white/65 transition-all duration-300 hover:scale-110 hover:text-white"
      style={{ background: 'rgba(255,255,255,0.04)' }}
    >
      {/* Brand-colour glow on hover */}
      <span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
        style={{ background: `${color}22`, boxShadow: `0 0 16px 2px ${color}44` }}
      />
      <span className="relative z-10">{children}</span>
    </a>
  )
}
