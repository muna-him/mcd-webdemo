import { Link } from 'react-router'
import { BRAND, CONTACT } from '@/const'
import { Hammer, Lightbulb, MapPin, Mail, Phone, Settings, Sprout, Truck, LayoutDashboard, Building2, BookOpen, MessageCircle, Home, Images } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#06152D] text-white px-6 py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Top: Main content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="flex flex-col">
            <img
              src="/images/MCD_Logo_bg.png"
              alt="Mcdavidson Technologies"
              className="h-[100px] w-[235px] object-contain mb-5"
            />
            <p className="text-sm text-white/60 leading-7 max-w-[280px] mb-4">
              {BRAND.fullName} — Building Africa&apos;s future through real estate
              excellence since {BRAND.founded}. 
               <p className="text-[13px] text-[#e67e22] italic mt-auto">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            </p>
            
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <div className="flex flex-col gap-3">
              <FooterServiceLink to="/" icon={<LayoutDashboard className="h-4 w-4" />}>Home</FooterServiceLink>
              <FooterServiceLink to="/about" icon={<Building2 className="h-4 w-4" />}>About Us</FooterServiceLink>
              <FooterServiceLink to="/services" icon={<Settings className="h-4 w-4" />}>Services</FooterServiceLink>
              <FooterServiceLink to="/projects" icon={<Home className="h-4 w-4" />}>Projects</FooterServiceLink>
              <FooterServiceLink to="/gallery" icon={<Images className="h-4 w-4" />}>Gallery</FooterServiceLink>
              <FooterServiceLink to="/blog" icon={<BookOpen className="h-4 w-4" />}>Blog</FooterServiceLink>
              <FooterServiceLink to="/contact" icon={<MessageCircle className="h-4 w-4" />}>Contact</FooterServiceLink>
            </div>
          </div>

          {/* Services */}
          <div>
            <FooterHeading>Our Services</FooterHeading>
            <div className="flex flex-col gap-3">
              <FooterServiceLink to="/services" icon={<Hammer className="h-4 w-4" />}>Construction</FooterServiceLink>
              <FooterServiceLink to="/services" icon={<Home className="h-4 w-4" />}>Real Estate</FooterServiceLink>
              <FooterServiceLink to="/services" icon={<Lightbulb className="h-4 w-4" />}>Consultancy</FooterServiceLink>
              <FooterServiceLink to="/services" icon={<Settings className="h-4 w-4" />}>Facility Management</FooterServiceLink>
              <FooterServiceLink to="/services" icon={<Sprout className="h-4 w-4" />}>Agriculture</FooterServiceLink>
              <FooterServiceLink to="/services" icon={<Truck className="h-4 w-4" />}>Logistics</FooterServiceLink>
            </div>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Contact Us</FooterHeading>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-[11px] text-white/40 mb-1.5 uppercase tracking-[0.14em]">
                  Phone
                </p>
                <div className="flex flex-col gap-1">
                  {CONTACT.phones.map((phone) => (
                      <a key={phone} href={`tel:+234${phone}`} className="flex items-center gap-2 text-sm text-white/75 no-underline hover:text-[#e67e22] transition-colors duration-250">
                        <Phone className="h-3.5 w-3.5 text-white/35 shrink-0" />
                        +234 {phone}
                      </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] text-white/40 mb-1.5 uppercase tracking-[0.14em]">
                  Email
                </p>
                <a href="mailto:mcdavidson2000@gmail.com" className="flex items-center gap-2 text-sm text-white/75 no-underline hover:text-[#e67e22] transition-colors duration-250">
                  <Mail className="h-3.5 w-3.5 text-white/35 shrink-0" />
                  mcdavidson2000@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[11px] text-white/40 mb-1.5 uppercase tracking-[0.14em]">
                  Address
                </p>
                <a href="https://maps.google.com/?q=Enugu,Nigeria" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-sm text-white/75 no-underline hover:text-[#e67e22] transition-colors duration-250">
                  <MapPin className="h-3.5 w-3.5 text-white/35 shrink-0 mt-0.5" />
                  <span className="leading-6">{CONTACT.address}</span>
                </a>
              </div>
              <div className="flex gap-3 mt-1">
                <SocialIcon href={CONTACT.facebook} label="Facebook">
                  <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </SocialIcon>
                <SocialIcon href={CONTACT.instagram} label="Instagram">
                  <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </SocialIcon>
                <SocialIcon href="https://wa.me/2348037077366" label="WhatsApp">
                  <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </SocialIcon>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex justify-between items-center pt-8 flex-wrap gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/careers">Careers</FooterLink>
            <FooterLink to="/testimonials">Testimonials</FooterLink>
            <FooterLink to="/admin">Admin</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.16em] text-white mb-5 uppercase pb-2 border-b border-[#e67e22]/30 w-fit">
      {children}
    </p>
  )
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="text-xs text-white/40 no-underline hover:text-[#e67e22] transition-colors duration-250"
    >
      {children}
    </Link>
  )
}

function FooterServiceLink({ to, icon, children }: { to: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 text-sm text-white/55 no-underline hover:text-[#e67e22] transition-colors duration-250"
    >
      <span className="text-[#e67e22]/60">{icon}</span>
      {children}
    </Link>
  )
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center h-8 w-8 rounded-full bg-white/5 text-white/50 hover:bg-[#e67e22]/20 hover:text-[#e67e22] transition-all duration-250"
    >
      {children}
    </a>
  )
}
