import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Heart } from 'lucide-react';
import { COMPANY, NATIONS } from '@/lib/siteData';
import { Image } from '@/components/ui/image';

export default function About() {
  return (
    <div className="bg-transparent pt-20">
      {/* Hero */}
      <section className="relative h-[55vh] md:h-[65vh] overflow-hidden">
        <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_05.jpg/1280px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_05.jpg" alt="Victoria Falls" fittingType="fill" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C2E]/90 via-[#0F2C2E]/30 to-[#0F2C2E]/40" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-[1400px] mx-auto text-[#FAF9F6]">
            <p className="text-xs uppercase tracking-[0.3em] text-[#E6B34B] mb-4">Our Story</p>
            <h1 className="font-heading text-5xl md:text-7xl leading-[1.02] max-w-3xl">
              From Chinotimba, with the whole frontier in view.
            </h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-5">The Founder's Ledger</p>
            <h2 className="font-heading text-4xl md:text-5xl text-[#0F2C2E] leading-tight">
              We are not a booking agent.<br />We are the people of the place.
            </h2>
          </div>
          <div className="md:col-span-7 space-y-5 text-lg text-[#0F2C2E]/75 leading-relaxed">
            <p>
              Roamkaza Travel was born in Chinotimba — the old township of Victoria Falls, where the
              streets carry the spray of Mosi-oa-Tunya on a good wind. Grace grew up here, born to the
              place. Martin arrived from Harare in the nineties, came for a look and stayed for the
              beauty of it — and never left.
            </p>
            <p>
              We built Roamkaza to do it differently: the same helicopters over the gorge, the same
              rafts through the Batoka Gorge, the same herds of Chobe — but run by guides who call
              this corner of the world home, and priced so the journey doesn't end at the activity.
            </p>
            <p>
              Today we operate across all four KAZA nations — Zimbabwe, Zambia, Botswana and Namibia —
              stitching together cross-border itineraries that the corporate giants rarely bother with.
              You deal with us directly. That is the whole point.
            </p>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-[#0F2C2E] text-[#FAF9F6] px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-[#E6B34B] mb-5 text-center">The People</p>
          <h2 className="font-heading text-4xl md:text-6xl text-center mb-16 leading-tight">
            Your direct line to the team.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {COMPANY.founders.map((f) => (
              <div key={f.name} className="bg-[#FAF9F6]/5 border border-[#FAF9F6]/10 rounded-sm overflow-hidden">
                <div className={`aspect-[4/3] overflow-hidden ${f.contain ? 'bg-[#173A3C]' : ''}`}>
                  <Image src={f.image} alt={f.name} fittingType={f.contain ? 'fit' : 'fill'} className="w-full h-full" />
                </div>
                <div className="p-8 md:p-10">
                  <h3 className="font-heading text-3xl mb-1">{f.name}</h3>
                  <p className="text-[#E6B34B] text-sm uppercase tracking-wider mb-5">{f.role}</p>
                  <p className="text-[#FAF9F6]/75 leading-relaxed">{f.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {[
            { icon: Heart, title: 'Locally rooted', text: 'Every cent stays in Chinotimba and the communities of KAZA. We employ local guides, drivers and partners — always.' },
            { icon: MapPin, title: 'Four nations, one team', text: 'We hold the relationships on both sides of every border. Your itinerary never breaks at a frontier.' },
          ].map((v) => (
            <div key={v.title}>
              <v.icon size={30} className="text-[#A65D2E] mb-5" />
              <h3 className="font-heading text-2xl text-[#0F2C2E] mb-3">{v.title}</h3>
              <p className="text-[#0F2C2E]/70 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-[1400px] mx-auto bg-[#0F2C2E] text-[#FAF9F6] rounded-sm p-10 md:p-16 text-center">
          <h2 className="font-heading text-3xl md:text-5xl mb-5">Talk to the team directly.</h2>
          <p className="text-[#FAF9F6]/70 max-w-xl mx-auto mb-8">
            No call centres, no queues. Just us, and the frontier we know by heart.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#E6B34B] hover:text-[#0F2C2E] transition-colors">
            Get in touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}