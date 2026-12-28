import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Globe, External link} from 'lucide-react';
import { COMPANY, NATIONS, NAV_LINKS } from '@/lib/siteData';

export default function Footer() {
  return (
    <footer className="bg-[#0F2C2E] text-[#FAF9F6]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <h2 className="font-heading text-4xl md:text-5xl leading-tight">
              Begin your journey<br />across the frontier.
            </h2>
            <p className="mt-6 text-[#FAF9F6]/70 max-w-md">
              Locally owned and operated from Chinotimba, Victoria Falls. We move you through
              Zimbabwe, Zambia, Botswana and Namibia with the people who call them home.
            </p>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#E6B34B] hover:text-[#0F2C2E] transition-colors"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.25em] text-[#E6B34B] mb-5">Explore</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[#FAF9F6]/80 hover:text-[#E6B34B] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.25em] text-[#E6B34B] mb-5">Direct Line</p>
            <ul className="space-y-4 text-[#FAF9F6]/85">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#E6B34B]" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-[#E6B34B]" />
                <div className="flex flex-col">
                  <a href={`tel:${COMPANY.phone}`} className="hover:text-[#E6B34B] transition-colors">
                    {COMPANY.phoneDisplay}
                  </a>
                  <a href={`tel:${COMPANY.phone2}`} className="hover:text-[#E6B34B] transition-colors">
                    {COMPANY.phoneDisplay2}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-[#E6B34B]" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-[#E6B34B] transition-colors break-all">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Instagram size={18} className="mt-1 shrink-0 text-[#E6B34B]" />
                <a href={`https://instagram.com/${COMPANY.instagram}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6B34B] transition-colors">
                  @{COMPANY.instagram}
                </a>
              </li
                <li className="flex items-start gap-3">
  <ExternalLink size={18} className="mt-1 shrink-0 text-[#E6B34B]" />
  <a href={COMPANY.tripadvisor} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6B34B] transition-colors">
    Tripadvisor
  </a>
</li>
            <li className="flex items-start gap-3">              <Globe size={18} className="mt-1 shrink-0 text-[#E6B34B]" />
                <a href={`https://${COMPANY.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6B34B] transition-colors">
                  {COMPANY.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#FAF9F6]/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#FAF9F6]/50">
            © {new Date().getFullYear()} {COMPANY.name}.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#FAF9F6]/50">
            {NATIONS.map((n, i) => (
              <span key={n.name} className="flex items-center gap-x-3">
                {i > 0 && <span className="text-[#E6B34B]/40">·</span>}
                {n.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
