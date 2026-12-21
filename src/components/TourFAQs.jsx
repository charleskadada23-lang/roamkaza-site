import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_SECTIONS = [
  {
    icon: '💳',
    title: 'Booking & Payments',
    items: [
      {
        q: 'How do I book a tour?',
        a: 'You can book directly through our website by selecting your desired tour, date, and number of participants. Follow the on-screen prompts to complete your reservation securely online.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards (Visa, Mastercard, American Express) and secure online payment platforms. Full payment or a designated deposit is required at the time of booking to secure your spot.',
      },
      {
        q: 'When is the final payment due?',
        a: 'For tours requiring a deposit, the remaining balance must be paid in full 30 days before the scheduled departure date. If you book a tour within 30 days of departure, full payment is required immediately.',
      },
    ],
  },
  {
    icon: '❌',
    title: 'Cancellations & Refunds',
    items: [
      {
        q: 'What is your cancellation policy?',
        a: 'We understand plans change. Our standard refund structure is as follows:',
        list: [
          '30+ days before departure: Full refund minus a small administrative fee.',
          '14 to 29 days before departure: 50% refund.',
          'Less than 14 days before departure: No refund is available.',
        ],
      },
      {
        q: 'What happens if it rains or there is bad weather?',
        a: 'Our tours operate rain or shine unless the weather poses a safety hazard. If we must cancel a tour due to extreme weather or safety conditions, you will be offered an alternative date or a 100% full refund.',
      },
      {
        q: 'Can I reschedule my tour date?',
        a: 'Yes, you can request a date change up to 7 days before your tour, subject to availability. Changes requested within 7 days of the tour may incur a rescheduling fee.',
      },
    ],
  },
  {
    icon: '🎒',
    title: 'On the Tour: Logistics & Safety',
    items: [
      {
        q: 'What is included in the price of the tour?',
        a: 'The base price includes your certified guide, entry fees to scheduled attractions, and all mandatory safety gear. Meals, beverages, and optional gratuities are generally not included unless explicitly stated on the specific tour page.',
      },
      {
        q: 'Where do we meet, and what time should I arrive?',
        a: 'Meeting location details and exact times are included in your booking confirmation email. Please arrive 15 minutes early to check in, as tours depart strictly on schedule and cannot wait for late arrivals.',
      },
      {
        q: 'Are your tours physically demanding?',
        a: 'We offer tours for various fitness levels. Each tour page features a physical rating level (Easy, Moderate, or Strenuous). Please review these carefully before booking to ensure the tour matches your capabilities.',
      },
    ],
  },
  {
    icon: '🛑',
    title: 'Health, Safety & Restrictions',
    items: [
      {
        q: 'Are your tours family-friendly or suitable for children?',
        a: 'Most of our tours are family-friendly, but age restrictions apply to specific adventure activities. Please check the individual tour descriptions for minimum age and height requirements.',
      },
      {
        q: 'How do you handle dietary restrictions or allergies?',
        a: 'For tours that include food or snacks, we can accommodate most dietary needs (vegetarian, vegan, gluten-free, nut allergies) if notified in advance. Please inform us of any allergies during checkout.',
      },
    ],
  },
];

export default function TourFAQs() {
  const [open, setOpen] = useState(0);

  return (
    <section id="tour-faqs" className="px-6 md:px-12 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-[#A65D2E] mb-5">Tour FAQs &amp; Policies</p>
        <h2 className="font-heading text-4xl md:text-6xl text-[#0F2C2E] leading-tight mb-10 max-w-2xl">
          Good to know before you go.
        </h2>
        <div className="border-y border-[#0F2C2E]/10">
          {FAQ_SECTIONS.map((section, idx) => {
            const isOpen = open === idx;
            return (
              <div key={section.title} className="border-b border-[#0F2C2E]/10 last:border-b-0">
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="flex items-center gap-3 font-heading text-2xl md:text-3xl text-[#0F2C2E]">
                    <span className="text-2xl">{section.icon}</span>
                    {section.title}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`shrink-0 text-[#A65D2E] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-7 space-y-5">
                    {section.items.map((item) => (
                      <div key={item.q}>
                        <p className="font-semibold text-[#0F2C2E] text-lg">{item.q}</p>
                        <p className="mt-1.5 text-[#0F2C2E]/70 leading-relaxed">{item.a}</p>
                        {item.list && (
                          <ul className="mt-2.5 space-y-1.5">
                            {item.list.map((li, i) => (
                              <li key={i} className="text-[#0F2C2E]/70 flex gap-2.5">
                                <span className="text-[#A65D2E] mt-0.5">•</span>
                                <span>{li}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}