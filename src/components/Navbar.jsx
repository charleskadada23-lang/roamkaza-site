import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '@/lib/siteData';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#0F2C2E]/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-white rounded-sm shadow-sm px-2.5 py-1.5">
              <img src="/logo.jpg" alt="Roamkaza Travel" className="h-10 md:h-12 w-auto" />
            </div>
            <span className={`font-heading text-2xl md:text-3xl tracking-tight transition-colors ${scrolled ? 'text-[#0F2C2E]' : 'text-[#FAF9F6]'}`}>
              Roamkaza
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium tracking-wide transition-colors relative ${
                  location.pathname === link.to
                    ? 'text-[#A65D2E]'
                    : 'text-[#0F2C2E]/80 hover:text-[#A65D2E]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#A65D2E] text-[#FAF9F6] text-sm font-semibold rounded-sm hover:bg-[#0F2C2E] transition-colors"
            >
              <Phone size={15} /> Enquire
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="md:hidden p-2 text-[#0F2C2E]"
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[70] bg-[#0F2C2E]"
          >
            <div
              className="absolute inset-0 opacity-20 bg-cover bg-center"
              style={{ backgroundImage: `url(${NATIONS_BG})` }}
            />
            <div className="relative h-full flex flex-col">
              <div className="flex items-center justify-between h-20 px-6">
                <div className="flex items-center gap-3">
                  <div className="bg-white rounded-sm px-3 py-1.5">
                    <img src={LOGO_URL} alt="Roamkaza Travel" className="h-10 w-auto" />
                  </div>
                  <span className="font-heading text-2xl text-[#FAF9F6]">Roamkaza</span>
                </div>
                <button onClick={() => setOpen(false)} className="p-2 text-[#FAF9F6]" aria-label="Close menu">
                  <X size={28} />
                </button>
              </div>
              <nav className="flex-1 flex flex-col items-center justify-center gap-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  >
                    <Link
                      to={link.to}
                      className="font-heading text-4xl md:text-6xl text-[#FAF9F6] hover:text-[#E6B34B] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="px-6 pb-10 text-center">
                <a href={`tel:${COMPANY.phone}`} className="text-[#E6B34B] text-lg font-medium block mb-1">
                  {COMPANY.phoneDisplay}
                </a>
                <a href={`tel:${COMPANY.phone2}`} className="text-[#E6B34B] text-lg font-medium block mb-1">
                  {COMPANY.phoneDisplay2}
                </a>
                <a href={`mailto:${COMPANY.email}`} className="text-[#FAF9F6]/70 text-sm">
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const NATIONS_BG = 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_21.jpg/1280px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_21.jpg';
const LOGO_URL = 'https://media.base44.com/images/public/6a986ece80e1f6c2c4683c2e/c236a06c0_IMG-20260905-WA0014.jpg';
