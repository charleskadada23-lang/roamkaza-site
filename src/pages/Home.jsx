import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { COMPANY, NATIONS } from '@/lib/siteData';
import { Image } from '@/components/ui/image';
import ActivityCard from '@/components/ActivityCard';

const HERO_VIDEO = 'https://media.base44.com/videos/public/6a986ece80e1f6c2c4683c2e/a665c2874_Victoria_Falls_Hero.mp4';

export default function Home() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    base44.entities.Activity.list('-created_date', 50)
      .then((data) => setActivities(Array.isArray(data) ? data : []))
      .catch(() => setActivities([]));
  }, []);

  const featured = activities.filter((a) => a.featured).slice(0, 5);
  const grid = featured.length >= 4 ? featured : activities.slice(0, 5);

  return (
    <div className="bg-transparent">
      {/* HERO — Video */}
      <section className="relative h-[100svh] w-full overflow-hidden bg-[#0F2C2E]">
        <video
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C2E]/90 via-[#0F2C2E]/30 to-[#0F2C2E]/50" />

        <div className="relative h-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[#FAF9F6]"
          >
            <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-[#E6B34B] mb-4">
              Zimbabwe · Zambia · Botswana · Namibia
            </p>
            <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl leading-[0.95] max-w-4xl text-balance">
              Where the wild begins.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-[#FAF9F6]/80 max-w-xl">
              Authentic safaris and adventures across the Kavango-Zambezi frontier —
              guided by those who call it home.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                to="/activities"
                className="px-7 py-3.5 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#E6B34B] hover:text-[#0F2C2E] transition-colors"
              >
                Explore experiences
              </Link>
              <Link
                to="/contact"
                className="px-7 py-3.5 border border-[#FAF9F6]/40 text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#FAF9F6]/10 transition-colors"
              >
                Plan your trip
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-[#FAF9F6]/15 bg-[#0F2C2E]/40 backdrop-blur-md">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-center gap-2 text-[#FAF9F6]/80 text-sm">
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-[#E6B34B]" /> {COMPANY.address}
            </span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-5">The Roamkaza Way</p>
            <h2 className="font-heading text-4xl md:text-6xl leading-[1.05] text-[#0F2C2E]">
              Born beside the Falls.<br />Built for the frontier.
            </h2>
          </div>
          <div className="md:col-span-7 md:pt-4">
            <p className="text-lg md:text-xl text-[#0F2C2E]/75 leading-relaxed">
              Roamkaza was born in Chinotimba, a stone's throw from the spray of Mosi-oa-Tunya.
              We are local guides who turned a lifelong love of this place into a travel company
              that moves a few travellers properly — not thousands through a gate.
            </p>
            <p className="mt-4 text-lg md:text-xl text-[#0F2C2E]/75 leading-relaxed">
              The same helicopters, the same rapids, the same elephant herds of Chobe —
              guided by people who grew up in their shadow, at rates that leave room for the journey.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-[#A65D2E] font-semibold hover:gap-3 transition-all"
            >
              Meet the team <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED EXPERIENCES */}
      <section className="px-6 md:px-12 pb-20 md:pb-28">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-4">Featured Experiences</p>
              <h2 className="font-heading text-4xl md:text-6xl text-[#0F2C2E] leading-tight">
                Handpicked across the KAZA frontier
              </h2>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-2 text-[#0F2C2E] font-semibold border-b border-[#A65D2E] pb-1 hover:text-[#A65D2E] transition-colors w-fit"
            >
              View all experiences <ArrowRight size={18} />
            </Link>
          </div>

          {grid.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[minmax(0,1fr)]">
              {grid.slice(0, 5).map((a, i) => (
                <ActivityCard key={a.id} activity={a} large={i === 0} />
              ))}
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-[#0F2C2E]/40">Loading experiences…</div>
          )}
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-[#0F2C2E] text-[#FAF9F6]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-[#E6B34B] mb-5">The KAZA Circuit</p>
          <h2 className="font-heading text-4xl md:text-6xl mb-4 leading-tight">
            Four nations, one frontier
          </h2>
          <p className="text-[#FAF9F6]/70 max-w-2xl mb-12">
            From the smoke that thunders to the Caprivi frontier — four nations, one team,
            every border handled so you can explore freely.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NATIONS.map((n) => (
              <Link key={n.name} to={`/activities?country=${n.name}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm grain-overlay">
                  <Image src={n.image} alt={n.name} fittingType="fill" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C2E]/90 to-[#0F2C2E]/10" />
                  <div className="absolute bottom-0 p-5 text-[#FAF9F6]">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#E6B34B] mb-1">{n.code}</p>
                    <h3 className="font-heading text-2xl">{n.name}</h3>
                    <p className="text-sm text-[#FAF9F6]/70 mt-1">{n.tagline}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-6xl text-[#0F2C2E] leading-tight max-w-2xl mx-auto">
            Let's plan your crossing.
          </h2>
          <p className="mt-5 text-lg text-[#0F2C2E]/70 max-w-xl mx-auto">
            Tell us what you're dreaming of. We'll build the itinerary and walk you through every border.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="px-7 py-3.5 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#0F2C2E] transition-colors">
              Start an inquiry
            </Link>
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border border-[#0F2C2E]/30 text-[#0F2C2E] font-semibold rounded-sm hover:bg-[#0F2C2E]/5 transition-colors">
              WhatsApp us
            </a>
          </div>
          <Link to="/contact#tour-faqs" className="mt-8 inline-block font-heading text-2xl md:text-3xl text-[#0F2C2E] hover:text-[#A65D2E] transition-colors">
            Tour FAQs and Policies
          </Link>
        </div>
      </section>
    </div>
  );
}