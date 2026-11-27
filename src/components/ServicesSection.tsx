import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICE_CATEGORIES, ServiceCategory } from '../data/siteData';

interface ServicesSectionProps {
  onSelectServiceEnquiry: (projectType: string) => void;
}

export default function ServicesSection({ onSelectServiceEnquiry }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleEnquire = (service: ServiceCategory) => {
    onSelectServiceEnquiry(service.enquiryValue);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const [landscape, concrete, civil, maintenance] = SERVICE_CATEGORIES;

  return (
    <section id="services" className="bg-white text-[#252A27] py-20 lg:py-28 border-b border-[#252A27]/10">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#252A27]/12">
          <div>
            <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-3">
              02 · External Works Capability
            </p>
            <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27] max-w-2xl">
              FOUR CORE CAPABILITIES.
              <br />
              ONE DELIVERY SCHEDULE.
            </h2>
          </div>
          <p className="text-base text-[#252A27]/78 max-w-md leading-relaxed">
            Every external discipline is estimated, scheduled and supervised under a unified
            commercial scope for residential releases, display precincts and civil corridors.
          </p>
        </div>

        {/* 01 — LANDSCAPE CONSTRUCTION: Asymmetric Editorial Split (7/5) */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-14 border-b border-[#252A27]/12 items-stretch"
        >
          <div className="lg:col-span-7 overflow-hidden bg-[#E8E5DD]">
            <img
              src={landscape.image}
              alt={landscape.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[300px] max-h-[480px] object-cover"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <div className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-2">
                Service {landscape.index}
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#252A27] tracking-tight">
                {landscape.title}
              </h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#252A27]/82">
                {landscape.description}
              </p>

              <div className="mt-7 pt-5 border-t border-[#252A27]/12">
                <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#252A27]/60 mb-3">
                  Scope Includes
                </div>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#252A27]">
                  {landscape.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#3F624B] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#252A27]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#252A27]/68 max-w-xs">{landscape.operationalNote}</p>
              <button
                type="button"
                onClick={() => handleEnquire(landscape)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#243D32] hover:bg-[#3F624B] text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0"
              >
                <span>{landscape.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.article>

        {/* 02 — CONCRETE: High-Contrast Charcoal Architectural Band */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 bg-[#252A27] text-white my-12 items-stretch"
        >
          <div className="lg:col-span-6 p-7 md:p-12 flex flex-col justify-between order-2 lg:order-1">
            <div>
              <div className="font-tech text-xs uppercase tracking-[0.14em] text-[#A7BA9F] mb-2">
                Service {concrete.index} · In-House Crew
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                {concrete.title}
              </h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#E8E5DD]">
                {concrete.description}
              </p>

              <div className="mt-7 pt-5 border-t border-white/15">
                <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#A7BA9F] mb-3">
                  Concrete Scope
                </div>
                <ul className="space-y-2.5 text-sm text-white/90">
                  {concrete.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#A7BA9F] mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-white/70 max-w-xs">{concrete.operationalNote}</p>
              <button
                type="button"
                onClick={() => handleEnquire(concrete)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#E8E5DD] text-[#252A27] text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0"
              >
                <span>{concrete.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden order-1 lg:order-2 bg-[#1A1E1C]">
            <img
              src={concrete.image}
              alt={concrete.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[300px] object-cover"
            />
          </div>
        </motion.article>

        {/* 03 & 04 — CIVIL LANDSCAPES & MAINTENANCE: Asymmetric 2-Row / 7-5 Structural Pair */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 03 — Civil Landscapes & Developments (Wide 7 columns) */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 bg-[#F7F7F3] border border-[#252A27]/12 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-[#E8E5DD]">
                <img
                  src={civil.image}
                  alt={civil.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 md:p-9">
                <div className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-2">
                  Service {civil.index}
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#252A27] tracking-tight">
                  {civil.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#252A27]/82">
                  {civil.description}
                </p>
                <div className="mt-6 pt-5 border-t border-[#252A27]/10 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#252A27]">
                  {civil.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#3F624B] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-7 md:px-9 pb-7 pt-4 border-t border-[#252A27]/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#252A27]/68">{civil.operationalNote}</span>
              <button
                type="button"
                onClick={() => handleEnquire(civil)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#243D32] hover:bg-[#3F624B] text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0"
              >
                <span>{civil.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.article>

          {/* 04 — Landscape Maintenance (5 columns, Warm Concrete surface) */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-5 bg-[#E8E5DD] border border-[#252A27]/12 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden bg-[#D9D5CA]">
                <img
                  src={maintenance.image}
                  alt={maintenance.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 md:p-9">
                <div className="font-tech text-xs uppercase tracking-[0.14em] text-[#243D32] mb-2">
                  Service {maintenance.index}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#252A27] tracking-tight">
                  {maintenance.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#252A27]/82">
                  {maintenance.description}
                </p>
                <ul className="mt-6 pt-5 border-t border-[#252A27]/12 space-y-2.5 text-sm text-[#252A27]">
                  {maintenance.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#243D32] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="px-7 md:px-9 pb-7 pt-4 border-t border-[#252A27]/12">
              <button
                type="button"
                onClick={() => handleEnquire(maintenance)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#252A27] hover:bg-[#243D32] text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap"
              >
                <span>{maintenance.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
