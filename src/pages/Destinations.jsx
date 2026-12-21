import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { NATIONS } from '@/lib/siteData';
import { Image } from '@/components/ui/image';
import ActivityCard from '@/components/ActivityCard';

export default function Destinations() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    base44.entities.Activity.list('-created_date', 100)
      .then((data) => setActivities(Array.isArray(data) ? data : []))
      .catch(() => setActivities([]));
  }, []);

  return (
    <div className="bg-transparent pt-20">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-16">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-5">The KAZA Circuit</p>
          <h1 className="font-heading text-5xl md:text-7xl text-[#0F2C2E] leading-[1.02] max-w-3xl">
            Four nations — without the friction.
          </h1>
          <p className="mt-6 text-lg text-[#0F2C2E]/70 max-w-2xl">
            From the smoke that thunders to the Caprivi frontier — we move you across
            Zimbabwe, Zambia, Botswana and Namibia, handling every border post and transfer.
          </p>
        </div>
      </section>

      {/* Tailor-made journeys */}
      <section className="px-6 md:px-12 py-12 md:py-16 bg-[#0F2C2E] text-[#FAF9F6]">
        <div className="max-w-[1400px] mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#E6B34B] mb-4">Tailor-made journeys</p>
          <h2 className="font-heading text-3xl md:text-5xl leading-tight max-w-3xl mx-auto">
            Tailor-made itineraries across all four nations
          </h2>
          <p className="mt-5 text-[#FAF9F6]/70 max-w-2xl mx-auto">
            We design tailor-made itineraries across Zimbabwe, Zambia, Botswana and Namibia —
            from the dunes of Sossusvlei to the South Luangwa valley. Tell us where you want to roam
            and we'll build the itinerary.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#E6B34B] hover:text-[#0F2C2E] transition-colors"
          >
            Request a tailor-made itinerary <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {NATIONS.map((n, idx) => {
        const nationActivities = activities.filter((a) => a.country === n.name).slice(0, 3);
        return (
          <section key={n.name} className={`px-6 md:px-12 py-12 md:py-20 ${idx % 2 === 1 ? 'bg-[#0F2C2E] text-[#FAF9F6]' : ''}`}>
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm grain-overlay">
                  <Image src={n.image} alt={n.name} fittingType="fill" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C2E]/60 to-transparent" />
                  <div className="absolute bottom-5 left-5 text-[#FAF9F6]">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6B34B]">{n.code}</p>
                    <p className="font-heading text-3xl">{n.name}</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className={`text-xs uppercase tracking-[0.3em] mb-4 ${idx % 2 === 1 ? 'text-[#E6B34B]' : 'text-[#A65D2E]'}`}>
                  {n.tagline}
                </p>
                <h2 className={`font-heading text-4xl md:text-5xl leading-tight mb-5 ${idx % 2 === 1 ? 'text-[#FAF9F6]' : 'text-[#0F2C2E]'}`}>
                  {n.name}
                </h2>
                <p className={`text-lg leading-relaxed mb-6 ${idx % 2 === 1 ? 'text-[#FAF9F6]/75' : 'text-[#0F2C2E]/75'}`}>
                  {n.blurb}
                </p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 mb-8">
                  {n.highlights.map((h) => (
                    <li key={h} className={`flex items-center gap-2 text-sm ${idx % 2 === 1 ? 'text-[#FAF9F6]/80' : 'text-[#0F2C2E]/80'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A65D2E]" /> {h}
                    </li>
                  ))}
                </ul>

                {nationActivities.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {nationActivities.map((a) => (
                      <ActivityCard key={a.id} activity={a} />
                    ))}
                  </div>
                )}
                <Link
                  to="/activities"
                  className={`mt-8 inline-flex items-center gap-2 font-semibold hover:gap-3 transition-all ${idx % 2 === 1 ? 'text-[#E6B34B]' : 'text-[#A65D2E]'}`}
                >
                  Browse {n.name} experiences <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}