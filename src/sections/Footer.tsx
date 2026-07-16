import { Link } from 'react-router'
import { BRAND, CONTACT } from '@/const'
import { cn } from '@/lib/utils'

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#06152D] text-white px-6 py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Top: Main content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <img
              src="/images/MCD_Logo_bg.png"
              alt="Mcdavidson Technologies"
              className="h-[100px] w-[220px] object-contain mb-5"
            />
            <p className="text-sm text-white/65 leading-7 max-w-[280px] mb-5">
              {BRAND.fullName} — Building Africa&apos;s future through real estate
              excellence since {BRAND.founded}.
            </p>
            <p className="text-[13px] text-[#e67e22] italic">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-white mb-6 uppercase">
              Quick Links
            </p>
            <div className="flex flex-col gap-3.5">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/projects">Projects</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-white mb-6 uppercase">
              Our Services
            </p>
            <div className="flex flex-col gap-3.5">
              <FooterLink to="/services">Construction</FooterLink>
              <FooterLink to="/services">Real Estate</FooterLink>
              <FooterLink to="/services">Consultancy</FooterLink>
              <FooterLink to="/services">Facility Management</FooterLink>
              <FooterLink to="/services">Agriculture</FooterLink>
              <FooterLink to="/services">Logistics</FooterLink>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-white mb-6 uppercase">
              Contact Us
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-[11px] text-white/50 mb-1 uppercase tracking-wider">
                  Phone
                </p>
                {CONTACT.phones.map((phone) => (
                  <p key={phone} className="text-sm text-white/80 leading-7">
                    +234 {phone}
                  </p>
                ))}
              </div>
              <div>
                <p className="text-[11px] text-white/50 mb-1 uppercase tracking-wider">
                  Email
                </p>
                <p className="text-sm text-white/80">
                  {CONTACT.email}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/50 mb-1 uppercase tracking-wider">
                  Address
                </p>
                <p className="text-sm text-white/80 leading-6">
                  {CONTACT.address}
                </p>
              </div>
              <div className="flex gap-4 mt-2">
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Facebook"
                  className="text-[13px] text-white/60 no-underline hover:text-[#e67e22] transition-colors duration-250"
                >
                  Facebook
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Instagram"
                  className="text-[13px] text-white/60 no-underline hover:text-[#e67e22] transition-colors duration-250"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex justify-between items-center pt-8 flex-wrap gap-4">
          <p className="text-xs text-white/45">
            &copy; {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/careers">Careers</FooterLink>
            <FooterLink to="/testimonials">Testimonials</FooterLink>
            <FooterLink to="/admin">Admin</FooterLink>
          </div>
        </div>

        {/* Giant brand name */}
      </div>
    </footer>
  )
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="text-sm text-white/60 no-underline hover:text-[#e67e22] transition-colors duration-250"
    >
      {children}
    </Link>
  )
}
