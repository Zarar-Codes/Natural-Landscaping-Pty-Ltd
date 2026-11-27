import { Check, Minus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import ExternalWorks3D from './ExternalWorks3D';

const WITHOUT_ITEMS = [
  'Multiple trade contractors',
  'Separate scheduling',
  'More communication handovers',
  'Different scopes of responsibility',
  'More coordination for project teams',
] as const;

const WITH_ITEMS = [
  'One external works partner',
  'Coordinated scope',
  'Project management',
  'Onsite supervision',
  'One point of accountability',
] as const;

export default function CompetitiveAdvantage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="advantage" className="bg-[#F7F7F3] text-[#252A27] py-20 lg:py-28 border-b border-[#252A27]/10">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        {/* Section Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-3">
              01 · The Operating Model
            </p>
            <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27]">
              ONE CONTRACTOR.
              <br />
              LESS COORDINATION.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base md:text-[17px] leading-[1.65] text-[#252A27]/82">
              Managing external works across multiple contractors creates additional coordination,
              scheduling and accountability challenges. Natural Landscaping brings landscape
              construction, concrete, civil landscape works and ongoing maintenance together under
              one contractor.
            </p>
          </div>
        </div>

        {/* Concrete Operational Comparison */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 border border-[#252A27]/15 mb-14"
        >
          {/* Left Column: Fragmented Trades */}
          <div className="bg-[#E8E5DD] p-7 md:p-10 border-b lg:border-b-0 lg:border-r border-[#252A27]/15">
            <div className="font-tech text-xs uppercase tracking-[0.12em] text-[#252A27]/65 mb-2">
              Fragmented Subcontracting
            </div>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-[#252A27] mb-6">
              Without an Integrated External Works Partner
            </h3>
            <ul className="space-y-4">
              {WITHOUT_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-[15px] text-[#252A27]/82 border-t border-[#252A27]/10 pt-3.5 first:border-t-0 first:pt-0"
                >
                  <Minus className="w-4 h-4 text-[#252A27]/50 shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Natural Landscaping Integrated Model */}
          <div className="bg-[#243D32] text-white p-7 md:p-10">
            <div className="font-tech text-xs uppercase tracking-[0.12em] text-[#A7BA9F] mb-2">
              Integrated External Works Delivery
            </div>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-6">
              With Natural Landscaping
            </h3>
            <ul className="space-y-4">
              {WITH_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-[15px] text-white/92 border-t border-white/12 pt-3.5 first:border-t-0 first:pt-0"
                >
                  <Check className="w-4 h-4 text-[#A7BA9F] shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Interactive 3D Multi-Trade Site Coordination Model */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <p className="font-tech text-xs uppercase tracking-[0.12em] text-[#3F624B]">
                Coordinated Scope Architecture
              </p>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-[#252A27] mt-1">
                Inspect How Every External Trade Aligns Across the Site
              </h3>
            </div>
            <p className="text-xs md:text-[13px] text-[#252A27]/70 max-w-md">
              Use the layer filter or separation slider below to inspect how civil earthworks,
              in-house concrete, landscape construction and maintenance connect on site.
            </p>
          </div>
          <ExternalWorks3D />
        </div>
      </div>
    </section>
  );
}
