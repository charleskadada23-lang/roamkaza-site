import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, PawPrint, Waves, Plane, Zap, Mountain, Music, Home, Car } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { NATIONS } from '@/lib/siteData';
import ActivityCard from '@/components/ActivityCard';

const CATEGORY_ORDER = [
  { key: 'Safari Activities', label: 'Safari Activities', icon: PawPrint, blurb: 'Game drives, walking safaris and wildlife encounters across all four KAZA nations.' },
  { key: 'Water Activities', label: 'Water Activities', icon: Waves, blurb: 'Cruises, rafting, jet boats and river-based adventures on the Zambezi.' },
  { key: 'Air Activities', label: 'Air Activities', icon: Plane, blurb: 'See the Falls from above on a scenic helicopter or microlight flight.' },
  { key: 'Adrenaline Activities', label: 'Adrenaline Activities', icon: Zap, blurb: 'Gorge swings, zip lines and flying fox in the Batoka Gorge.' },
  { key: 'Bridge Activities', label: 'Bridge Activities', icon: Mountain, blurb: 'Bungee, bridge swing and the bridge tour on the Victoria Falls Bridge.' },
  { key: 'Simunye', label: 'Simunye: The Spirit of Africa', icon: Music, blurb: 'An award-winning African theatre show at the Victoria Falls Theatre.' },
  { key: 'Cultural Activities', label: 'Cultural Activities', icon: Home, blurb: 'Township home-hosted meals and authentic local community experiences in Victoria Falls.' },
  { key: 'Transfers', label: 'Transfers', icon: Car, blurb: 'Airport and cross-border transfers across all four KAZA nations.' },
];

const COUNTRY_TABS = ['All', 'Zimbabwe', 'Botswana', 'Zambia', 'Namibia'];
const CUSTOM_COUNTRIES = ['Zambia', 'Namibia'];

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Safari Activities');
  const [activeCountry, setActiveCountry] = useState('All');

  useEffect(() => {
    base44.entities.Activity.list('-created_date', 200)
      .then((data) => { setActivities(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => { setActivities([]); setLoading(false); });
  }, []);

  const [searchParams] = useSearchParams();
  const countryParam = searchParams.get('country');

  useEffect(() => {
    if (countryParam && COUNTRY_TABS.includes(countryParam)) {
      setActiveCountry(countryParam);
    }
  }, [countryParam]);

  const grouped = useMemo(() => {
    const map = {};
    for (const a of activities) {
      if (!map[a.category]) map[a.category] = [];
      map[a.category].push(a);
    }
    for (const k of Object.keys(map)) {
      map[k].sort((a, b) => (b.featured === true) - (a.featured === true));
    }
    return map;
  }, [activities]);

  const current = grouped[activeCategory] || [];

  const countryList = useMemo(() => {
    if (activeCountry === 'All') return [];
    return activities
      .filter((a) => a.country === activeCountry)
      .sort((a, b) => (b.featured === true) - (a.featured === true));
  }, [activities, activeCountry]);

  const isCustomOnly = CUSTOM_COUNTRIES.includes(activeCountry);

  return (
    <div className="bg-transparent pt-20">
      {/* Header */}
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-5">Experiences</p>
          <h1 className="font-heading text-5xl md:text-7xl text-[#0F2C2E] leading-[1.02] max-w-3xl">
            Every experience, guided by locals.
          </h1>
          <p className="mt-6 text-lg text-[#0F2C2E]/70 max-w-2xl">
            From the spray of the Falls to the elephant herds of Chobe — the same operators as the big names,
            guided by the people who call this place home.
          </p>
        </div>
      </section>

      {/* Country tabs — primary filter */}
      <section className="px-6 md:px-12 sticky top-20 z-30 bg-[#FAF9F6]/90 backdrop-blur-md border-y border-[#0F2C2E]/10">
        <div className="max-w-[1400px] mx-auto py-4 flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {COUNTRY_TABS.map((country) => {
            const count = country === 'All'
              ? activities.length
              : activities.filter((a) => a.country === country).length;
            return (
              <button
                key={country}
                onClick={() => setActiveCountry(country)}
                className={`shrink-0 px-4 py-2 text-sm rounded-sm transition-colors flex items-center gap-2 ${
                  activeCountry === country ? 'bg-[#0F2C2E] text-[#FAF9F6]' : 'text-[#0F2C2E]/70 hover:bg-[#0F2C2E]/10'
                }`}
              >
                {country}
                {count > 0 && <span className="text-[10px] opacity-60">{count}</span>}
              </button>
            );
          })}
        </div>
      </section>

      {/* Content */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto">
          {activeCountry === 'All' ? (
            <>
              {/* Category tabs — secondary filter */}
              <div className="mb-12 flex items-center gap-3 overflow-x-auto scrollbar-hide pb-2">
                {CATEGORY_ORDER.map((c) => {
                  const count = (grouped[c.key] || []).length;
                  if (count === 0 && !loading) return null;
                  const Icon = c.icon;
                  const active = activeCategory === c.key;
                  return (
                    <button
                      key={c.key}
                      onClick={() => setActiveCategory(c.key)}
                      className={`shrink-0 flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-sm border-2 transition-all ${
                        active
                          ? 'bg-[#A65D2E] text-[#FAF9F6] border-[#A65D2E] shadow-md'
                          : 'bg-[#FAF9F6] text-[#0F2C2E] border-[#0F2C2E]/15 hover:border-[#A65D2E] hover:text-[#A65D2E]'
                      }`}
                    >
                      <Icon size={22} className={active ? 'text-[#E6B34B]' : 'text-[#A65D2E]'} />
                      <span className="text-base md:text-lg font-semibold whitespace-nowrap">{c.label}</span>
                      {count > 0 && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          active ? 'bg-[#FAF9F6]/20 text-[#FAF9F6]' : 'bg-[#0F2C2E]/8 text-[#0F2C2E]/55'
                        }`}>{count}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {loading ? (
                <div className="h-64 flex items-center justify-center text-[#0F2C2E]/40">Loading experiences…</div>
              ) : current.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-[#0F2C2E]/50">
                  No experiences in this category yet.
                </div>
              ) : (
                <>
                  {CATEGORY_ORDER.filter((c) => c.key === activeCategory).map((c) => (
                    <div key={c.key} className="mb-10">
                      <h2 className="font-heading text-3xl md:text-5xl text-[#0F2C2E] leading-tight">{c.label}</h2>
                      <p className="mt-3 text-[#0F2C2E]/60 max-w-2xl">{c.blurb}</p>
                    </div>
                  ))}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {current.map((a) => (
                      <ActivityCard key={a.id} activity={a} />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : isCustomOnly ? (
            /* Tailor-made itineraries message for Zambia / Namibia */
            <div className="text-center py-16 md:py-24 max-w-2xl mx-auto">
              <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-4">Tailor-made</p>
              <h2 className="font-heading text-3xl md:text-5xl text-[#0F2C2E] leading-tight">
                Tailor-made itineraries for {activeCountry}
              </h2>
              <p className="mt-5 text-lg text-[#0F2C2E]/70">
                We don't run set departures in {activeCountry} — instead we design tailor-made
                itineraries built around you. Tell us what you're dreaming of and we'll put it together,
                border to border.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#0F2C2E] transition-colors"
              >
                Enquire about a tailor-made itinerary <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            /* Country-filtered grid */
            <>
              <div className="mb-10">
                <h2 className="font-heading text-3xl md:text-5xl text-[#0F2C2E] leading-tight">
                  {activeCountry} experiences
                </h2>
                <p className="mt-3 text-[#0F2C2E]/60 max-w-2xl">
                  {countryList.length} {countryList.length === 1 ? 'experience' : 'experiences'} across {activeCountry}.
                </p>
              </div>
              {loading ? (
                <div className="h-64 flex items-center justify-center text-[#0F2C2E]/40">Loading experiences…</div>
              ) : countryList.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-[#0F2C2E]/50">
                  No experiences listed yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {countryList.map((a) => (
                    <ActivityCard key={a.id} activity={a} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Nation strip */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-[1400px] mx-auto border-t border-[#0F2C2E]/10 pt-12">
          <p className="text-sm text-[#0F2C2E]/60">
            Operating across {NATIONS.map((n, i) => (
              <span key={n.name}>{i > 0 && ', '}{n.name}</span>
            ))}. Every border crossing handled.
          </p>
        </div>
      </section>
    </div>
  );
}