import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Check, X, Mountain, Calendar, Users } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
import { COMPANY } from '@/lib/siteData';
import InquiryForm from '@/components/InquiryForm';

export default function ActivityDetail() {
  const { slug } = useParams();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    base44.entities.Activity.filter({ slug }, '-created_date', 1)
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        if (list.length > 0) setActivity(list[0]);
        else setNotFound(true);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center pt-20">
        <div className="w-8 h-8 border-4 border-[#0F2C2E]/20 border-t-[#A65D2E] rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !activity) {
    return (
      <div className="min-h-screen bg-transparent flex flex-col items-center justify-center pt-20 px-6 text-center">
        <h1 className="font-heading text-5xl text-[#0F2C2E] mb-4">Experience not found</h1>
        <p className="text-[#0F2C2E]/60 mb-8">This experience may have moved. Let's get you back to the forge.</p>
        <Link to="/activities" className="px-6 py-3 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#0F2C2E] transition-colors">
          Back to all experiences
        </Link>
      </div>
    );
  }

  const a = activity;

  return (
    <div className="bg-transparent pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <Image src={a.image_url} alt={a.name} fittingType="fill" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C2E]/90 via-[#0F2C2E]/30 to-[#0F2C2E]/40" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-[1400px] mx-auto text-[#FAF9F6]">
            <Link to="/activities" className="inline-flex items-center gap-2 text-sm text-[#FAF9F6]/80 hover:text-[#E6B34B] transition-colors mb-5">
              <ArrowLeft size={16} /> All experiences
            </Link>
            <div className="flex items-center gap-3 mb-4 text-sm">
              <span className="px-3 py-1 bg-[#A65D2E] rounded-sm uppercase tracking-wider text-xs font-semibold">{a.country}</span>
              <span className="text-[#E6B34B] uppercase tracking-wider text-xs">{a.category}</span>
            </div>
            <h1 className="font-heading text-4xl md:text-7xl leading-[1.02] max-w-3xl">{a.name}</h1>
          </div>
        </div>
      </section>

      {/* Meta bar */}
      <section className="border-b border-[#0F2C2E]/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <Meta icon={MapPin} label="Location" value={a.location || a.country} />
          <Meta icon={Clock} label="Duration" value={a.duration} />
          <Meta icon={Mountain} label="Difficulty" value={a.difficulty || 'Moderate'} />
          <Meta icon={Users} label="Min. age" value={a.min_age ? `${a.min_age} yrs` : 'All ages'} />
        </div>
      </section>

      {/* Body */}
      <section className="px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-5">Overview</p>
            <h2 className="font-heading text-3xl md:text-4xl text-[#0F2C2E] mb-6 leading-tight">{a.short_description}</h2>
            <p className="text-lg text-[#0F2C2E]/75 leading-relaxed whitespace-pre-line">{a.description}</p>

            {/* Gallery */}
            {Array.isArray(a.gallery) && a.gallery.length > 0 && (
              <div className="mt-10">
                <h3 className="font-heading text-2xl text-[#0F2C2E] mb-5">Gallery</h3>
                <div className={`grid gap-3 ${a.gallery.length === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'}`}>
                  {a.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-sm grain-overlay">
                      <Image src={img} alt={`${a.name} — photo ${i + 1}`} fittingType="fill" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {Array.isArray(a.highlights) && a.highlights.length > 0 && (
              <div className="mt-12">
                <h3 className="font-heading text-2xl text-[#0F2C2E] mb-5">Highlights</h3>
                <ul className="space-y-3">
                  {a.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#0F2C2E]/80">
                      <Check size={18} className="mt-1 shrink-0 text-[#A65D2E]" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Itinerary */}
            {Array.isArray(a.itinerary) && a.itinerary.length > 0 && (
              <div className="mt-14">
                <h3 className="font-heading text-2xl text-[#0F2C2E] mb-6">The Itinerary</h3>
                <div className="relative pl-8">
                  <div className="absolute left-2 top-2 bottom-2 w-px bg-[#A65D2E]/30" />
                  {a.itinerary.map((step, i) => (
                    <div key={i} className="relative pb-8">
                      <div className="absolute -left-8 top-1.5 w-4 h-4 rounded-full bg-[#A65D2E] border-4 border-[#FAF9F6]" />
                      <p className="text-xs uppercase tracking-wider text-[#A65D2E] font-semibold mb-1">{step.time}</p>
                      <h4 className="font-heading text-xl text-[#0F2C2E]">{step.title}</h4>
                      {step.detail && <p className="text-[#0F2C2E]/70 mt-1">{step.detail}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Included / Excluded */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {Array.isArray(a.included) && a.included.length > 0 && (
                <div>
                  <h3 className="font-heading text-xl text-[#0F2C2E] mb-4">What's included</h3>
                  <ul className="space-y-2">
                    {a.included.map((x, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#0F2C2E]/75 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-[#A65D2E]" />{x}</li>
                    ))}
                  </ul>
                </div>
              )}
              {Array.isArray(a.excluded) && a.excluded.length > 0 && (
                <div>
                  <h3 className="font-heading text-xl text-[#0F2C2E] mb-4">Good to know</h3>
                  <ul className="space-y-2">
                    {a.excluded.map((x, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#0F2C2E]/75 text-sm"><X size={16} className="mt-0.5 shrink-0 text-[#0F2C2E]/40" />{x}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Sticky inquiry */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="bg-[#0F2C2E] text-[#FAF9F6] rounded-sm p-6 md:p-8 mb-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#E6B34B] mb-1">From</p>
                    <p className="font-heading text-5xl text-[#FAF9F6]">${a.price}</p>
                    <p className="text-sm text-[#FAF9F6]/60 mt-1">per person · Roamkaza rate</p>
                    {a.park_fees && a.park_fees !== 'N/A' && (
                      a.park_fees.includes('|') ? (
                        <div className="mt-3 space-y-1">
                          <p className="text-xs uppercase tracking-wider text-[#E6B34B] font-semibold">Park fees (per entry)</p>
                          {a.park_fees.split('|').map((tier, i) => {
                            const [label, val] = tier.split(':').map(s => s.trim());
                            return (
                              <p key={i} className="text-sm text-[#FAF9F6]/80 flex justify-between gap-4">
                                <span>{label}</span>
                                <span className="text-[#E6B34B] font-medium">{val}</span>
                              </p>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="text-sm text-[#E6B34B] mt-2 font-medium">
                          {a.park_fees === 'Included'
                            ? 'Park fees included'
                            : `+ $${a.park_fees} park fees per person`}
                        </p>
                      )
                    )}
                    {a.park_fees === 'N/A' && (
                      <p className="text-xs text-[#FAF9F6]/50 mt-2">No park fees</p>
                    )}
                  </div>
                  <span className="px-3 py-1 bg-[#E6B34B] text-[#0F2C2E] text-xs font-bold uppercase tracking-wider rounded-sm">
                    Local price
                  </span>
                </div>
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Hi Roamkaza, I'm interested in ${a.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#E6B34B] hover:text-[#0F2C2E] transition-colors"
                >
                  Book on WhatsApp
                </a>
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-[#0F2C2E]/50 mb-4 text-center">Or send a quick inquiry</p>
              <InquiryForm activityName={a.name} compact />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Meta({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={20} className="text-[#A65D2E] shrink-0" />
      <div>
        <p className="text-xs uppercase tracking-wider text-[#0F2C2E]/50">{label}</p>
        <p className="text-[#0F2C2E] font-medium">{value}</p>
      </div>
    </div>
  );
}