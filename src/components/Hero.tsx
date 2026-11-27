import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/siteData';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[680px] lg:min-h-[820px] flex items-end bg-[#252A27] text-white overflow-hidden"
    >
      {/* Full-bleed Architectural Photography */}
      <img
        src={SITE_IMAGES.hero}
        alt="Modern Australian residential development streetscape featuring concrete driveways, pedestrian paths, turf verges and street trees"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured Contrast Scrim for WCAG AA legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#191E1B]/95 via-[#191E1B]/68 to-[#191E1B]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 md:px-10 pt-32 pb-12 md:pb-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          {/* Clean Unboxed Technical Metadata Label (Zero-Pill Rule) */}
          <p className="font-tech text-xs md:text-[13px] tracking-[0.14em] uppercase text-[#C4D0C0] mb-5">
            Commercial Landscaping · Concrete · Civil Works · Maintenance
          </p>

          <h1 className="font-display font-bold tracking-[-0.025em] leading-[1.03] text-[clamp(2.25rem,5vw,4.35rem)] text-white max-w-3xl">
            EXTERNAL WORKS.
            <br />
            ONE ACCOUNTABLE PARTNER.
          </h1>

          <p className="mt-6 text-base md:text-[19px] leading-relaxed text-[#E8E5DD] max-w-2xl font-normal">
            Landscape construction, concrete, civil works and ongoing maintenance — coordinated
            through one team for builders and developers across Sydney.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#3F624B] hover:bg-[#243D32] text-white text-xs md:text-[13px] font-semibold tracking-[0.07em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request a Project Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs md:text-[13px] font-semibold tracking-[0.07em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Capabilities</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Full-Width Structural Credentials Strip Below Hero Split */}
        <div className="mt-12 pt-6 border-t border-white/18 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs md:text-[13px] text-[#E8E5DD]">
          <div>
            <span className="block font-tech uppercase tracking-[0.1em] text-[#A7BA9F] text-[11px]">
              Primary Audience
            </span>
            <span className="mt-1 block font-medium text-white">
              Volume Builders, Developers &amp; Project Managers
            </span>
          </div>
          <div>
            <span className="block font-tech uppercase tracking-[0.1em] text-[#A7BA9F] text-[11px]">
              Delivery Region
            </span>
            <span className="mt-1 block font-medium text-white">{BUSINESS_INFO.location}</span>
          </div>
          <div>
            <span className="block font-tech uppercase tracking-[0.1em] text-[#A7BA9F] text-[11px]">
              Builder’s Licence &amp; ABN
            </span>
            <span className="mt-1 block font-medium text-white font-tech tabular-nums">
              Licence {BUSINESS_INFO.buildersLicence} · ABN {BUSINESS_INFO.abn}
            </span>
          </div>
          <div>
            <span className="block font-tech uppercase tracking-[0.1em] text-[#A7BA9F] text-[11px]">
              Direct Estimating Desk
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-1 inline-block font-semibold text-white hover:text-[#A7BA9F] transition-colors font-tech tabular-nums"
            >
              {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
