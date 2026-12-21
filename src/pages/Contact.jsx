import { MapPin, Phone, Mail, MessageCircle, Clock, Instagram, Globe } from 'lucide-react';
import { COMPANY, NATIONS } from '@/lib/siteData';
import InquiryForm from '@/components/InquiryForm';
import TourFAQs from '@/components/TourFAQs';

export default function Contact() {
  return (
    <div className="bg-transparent pt-20">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-5">Direct Line</p>
          <h1 className="font-heading text-5xl md:text-7xl text-[#0F2C2E] leading-[1.02] max-w-3xl">
            Skip the queue. Reach the founders.
          </h1>
          <p className="mt-6 text-lg text-[#0F2C2E]/70 max-w-2xl">
            We answer every inquiry ourselves — usually within a few hours. Tell us what you're planning
            and we'll come back with options, honest prices and the borders handled.
          </p>
        </div>
      </section>

      {/* Direct line big type */}
      <section className="px-6 md:px-12 py-12 md:py-16 border-y border-[#0F2C2E]/10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <a href={`tel:${COMPANY.phone}`} className="group">
            <p className="text-xs uppercase tracking-[0.25em] text-[#A65D2E] mb-3 flex items-center gap-2"><Phone size={14} /> Call</p>
            <p className="font-heading text-4xl md:text-6xl text-[#0F2C2E] group-hover:text-[#A65D2E] transition-colors leading-none">
              {COMPANY.phoneDisplay}
            </p>
            <p className="font-heading text-2xl md:text-3xl text-[#0F2C2E]/70 mt-2 leading-none">
              {COMPANY.phoneDisplay2}
            </p>
          </a>
          <a href={`mailto:${COMPANY.email}`} className="group">
            <p className="text-xs uppercase tracking-[0.25em] text-[#A65D2E] mb-3 flex items-center gap-2"><Mail size={14} /> Email</p>
            <p className="font-heading text-3xl md:text-5xl text-[#0F2C2E] group-hover:text-[#A65D2E] transition-colors leading-tight break-all">
              {COMPANY.email}
            </p>
          </a>
        </div>
      </section>

      <TourFAQs />

      {/* Form + details */}
      <section className="px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-3xl md:text-4xl text-[#0F2C2E] mb-6">Send us a message</h2>
            <InquiryForm />
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl md:text-4xl text-[#0F2C2E] mb-6">Find us</h2>
            <div className="space-y-6">
              <Detail icon={MapPin} title="Office">
                {COMPANY.address}
              </Detail>
              <Detail icon={MessageCircle} title="WhatsApp">
                <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-[#A65D2E] hover:underline">
                  Chat with us — {COMPANY.phoneDisplay}
                </a>
              </Detail>
              <Detail icon={Instagram} title="Instagram">
                <a href={`https://instagram.com/${COMPANY.instagram}`} target="_blank" rel="noopener noreferrer" className="text-[#A65D2E] hover:underline">
                  @{COMPANY.instagram}
                </a>
              </Detail>
              <Detail icon={Globe} title="Website">
                <a href={`https://${COMPANY.website}`} target="_blank" rel="noopener noreferrer" className="text-[#A65D2E] hover:underline">
                  {COMPANY.website}
                </a>
              </Detail>
              <Detail icon={Clock} title="Hours">
                Daily, 06:00 – 20:00 (CAT)<br />
                <span className="text-[#0F2C2E]/60 text-sm">We respond to messages outside these hours too.</span>
              </Detail>
            </div>

            {/* KAZA map silhouette */}
            <div className="mt-10 bg-[#0F2C2E] rounded-sm p-8 md:p-10 text-[#FAF9F6]">
              <p className="text-xs uppercase tracking-[0.25em] text-[#E6B34B] mb-4">Where we operate</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {NATIONS.map((n) => (
                  <div key={n.name} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#A65D2E]" />
                    <span className="font-heading text-xl">{n.name}</span>
                    <span className="text-sm text-[#FAF9F6]/50">{n.tagline}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-[#FAF9F6]/60">
                The Kavango-Zambezi Transfrontier Conservation Area spans ~519,000 km² across these four nations —
                the largest transfrontier conservation area on earth. We cover it end to end.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Detail({ icon: Icon, title, children }) {
  return (
    <div className="flex items-start gap-4 border-b border-[#0F2C2E]/10 pb-6">
      <Icon size={22} className="text-[#A65D2E] shrink-0 mt-1" />
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#0F2C2E]/50 mb-1.5">{title}</p>
        <div className="text-[#0F2C2E] text-lg">{children}</div>
      </div>
    </div>
  );
}