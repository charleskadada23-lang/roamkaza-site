import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { Image } from '@/components/ui/image';

export default function ActivityCard({ activity, large = false }) {
  return (
    <Link
      to={`/activities/${activity.slug}`}
      className={`group relative block overflow-hidden rounded-sm bg-[#0F2C2E] grain-overlay ${
        large ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      <div className={`relative w-full ${large ? 'aspect-[16/10]' : 'aspect-[4/3]'} overflow-hidden`}>
        <Image
          src={activity.image_url}
          alt={activity.name}
          fittingType="fill"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C2E]/85 via-[#0F2C2E]/10 to-transparent" />
      </div>

      <span className="absolute top-4 left-4 px-3 py-1 bg-[#A65D2E] text-[#FAF9F6] text-[11px] font-semibold uppercase tracking-wider rounded-sm">
        {activity.country}
      </span>

      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-[#FAF9F6]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6B34B] mb-1">{activity.category}</p>
            <h3 className={`font-heading ${large ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'} leading-tight`}>
              {activity.name}
            </h3>
          </div>
          <ArrowUpRight
            size={large ? 28 : 22}
            className="shrink-0 text-[#FAF9F6]/70 group-hover:text-[#E6B34B] group-hover:rotate-45 transition-all duration-300"
          />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[#FAF9F6]/20 pt-3">
          <span className="flex items-center gap-1.5 text-sm text-[#FAF9F6]/75">
            <Clock size={14} /> {activity.duration}
          </span>
          <span className="font-heading text-2xl text-[#E6B34B]">
            ${activity.price}
          </span>
        </div>
        {activity.park_fees && activity.park_fees !== 'N/A' && (
          <p className="mt-2 text-[11px] uppercase tracking-wider text-[#FAF9F6]/55">
            {activity.park_fees === 'Included'
              ? 'Park fees included'
              : activity.park_fees.includes('|')
                ? 'Park fees vary by residency'
                : `+ $${activity.park_fees} park fees pp`}
          </p>
        )}
      </div>
    </Link>
  );
}