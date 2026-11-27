import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'delivery-process', label: 'Delivery Process' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F7F3]/96 backdrop-blur-md border-b border-[#252A27]/12 text-[#252A27]'
          : 'bg-[#252A27]/65 backdrop-blur-sm border-b border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F624B]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M6 17V7L14 17V7"
              stroke={scrolled ? '#3F624B' : '#A7BA9F'}
              strokeWidth="2"
              strokeLinecap="square"
            />
            <path d="M17.5 7V17" stroke="currentColor" strokeWidth="1.75" />
          </svg>
          <span className="font-display text-base md:text-[17px] font-semibold tracking-tight whitespace-nowrap shrink-0">
            Natural Landscaping
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F624B] ${
                  scrolled
                    ? isActive
                      ? 'text-[#243D32] font-semibold'
                      : 'text-[#252A27]/78 hover:text-[#243D32]'
                    : isActive
                    ? 'text-white font-semibold'
                    : 'text-white/82 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                      scrolled ? 'bg-[#3F624B]' : 'bg-[#A7BA9F]'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + Mobile Drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F624B] ${
              scrolled
                ? 'bg-[#243D32] text-white hover:bg-[#3F624B]'
                : 'bg-white text-[#252A27] hover:bg-[#E8E5DD]'
            }`}
          >
            Request a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors ${
              scrolled
                ? 'border-[#252A27]/15 text-[#252A27] hover:bg-[#E8E5DD]'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-[#F7F7F3] text-[#252A27] border-b border-[#252A27]/15 px-5 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#252A27]/10">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="py-3.5 text-base font-medium text-[#252A27] hover:text-[#243D32] flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="font-tech text-xs text-[#252A27]/45">→</span>
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('contact');
                  }}
                  className="w-full inline-flex items-center justify-center px-5 py-3.5 text-xs font-semibold tracking-[0.06em] uppercase bg-[#243D32] text-white hover:bg-[#3F624B] transition-colors"
                >
                  Request a Quote
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
