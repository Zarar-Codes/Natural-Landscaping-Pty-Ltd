import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { DELIVERY_STAGES } from '../data/siteData';

export default function DeliveryProcess() {
  const [activeStage, setActiveStage] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const current = DELIVERY_STAGES[activeStage];

  return (
    <section
      id="delivery-process"
      className="bg-[#252A27] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#A7BA9F] mb-3">
              04 · Project Delivery Process
            </p>
            <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-white">
              FROM ESTIMATE
              <br />
              TO HANDOVER.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#E8E5DD]/85 leading-relaxed">
              A four-stage delivery workflow built for project managers and estimating teams,
              keeping external works aligned from plan review through to practical completion.
            </p>
          </div>
        </div>

        {/* Desktop: Connected Horizontal 4-Stage Process */}
        <div className="hidden lg:block">
          {/* Connected Timeline Rail */}
          <div className="relative grid grid-cols-4 gap-6 mb-10">
            <div
              className="absolute top-6 left-0 right-0 h-[1px] bg-white/18"
              aria-hidden="true"
            />
            <div
              className="absolute top-6 left-0 h-[2px] bg-[#A7BA9F] transition-all duration-300"
              style={{ width: `${((activeStage + 0.5) / 4) * 100}%` }}
              aria-hidden="true"
            />

            {DELIVERY_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className="text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7BA9F]"
                >
                  <div className="relative z-10 inline-flex items-center justify-center w-12 h-12 font-tech text-sm font-bold border transition-colors bg-[#252A27] border-white/25 text-white group-hover:border-[#A7BA9F]">
                    <span
                      className={`w-full h-full flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-[#3F624B] text-white' : 'bg-[#252A27] text-white/75'
                      }`}
                    >
                      {stage.step}
                    </span>
                  </div>
                  <div className="mt-4 pr-4">
                    <h3
                      className={`font-display text-xl font-semibold transition-colors ${
                        isSelected ? 'text-white' : 'text-white/65 group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed transition-colors ${
                        isSelected ? 'text-[#E8E5DD]' : 'text-white/50'
                      }`}
                    >
                      {stage.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail & Image */}
          <motion.div
            key={current.step}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-12 bg-[#1D221F] border border-white/12 items-stretch"
          >
            <div className="col-span-7 overflow-hidden bg-[#181B19]">
              <img
                src={current.image}
                alt={current.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-[380px] object-cover"
              />
            </div>
            <div className="col-span-5 p-9 flex flex-col justify-between">
              <div>
                <div className="font-tech text-xs uppercase tracking-[0.14em] text-[#A7BA9F]">
                  Stage {current.step} · {current.title}
                </div>
                <h3 className="font-display text-2xl font-bold text-white mt-2">
                  {current.summary}
                </h3>
                <ul className="mt-6 space-y-3 border-t border-white/12 pt-5">
                  {current.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#E8E5DD]">
                      <span className="w-1.5 h-1.5 bg-[#A7BA9F] mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/12 flex items-center justify-between text-xs font-tech text-white/60">
                <span>Stage {current.step} of 04</span>
                <button
                  type="button"
                  onClick={() => setActiveStage((prev) => (prev + 1) % DELIVERY_STAGES.length)}
                  className="text-[#A7BA9F] hover:text-white uppercase tracking-wider transition-colors"
                >
                  Next Stage →
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile & Tablet: Vertical Process Timeline */}
        <div className="lg:hidden space-y-8 relative border-l border-white/20 pl-6 ml-3">
          {DELIVERY_STAGES.map((stage) => (
            <div key={stage.step} className="relative">
              <div
                className="absolute -left-[37px] top-0 w-6 h-6 bg-[#3F624B] border border-white/25 flex items-center justify-center font-tech text-[11px] font-bold text-white"
                aria-hidden="true"
              >
                {stage.step}
              </div>
              <div className="bg-[#1D221F] border border-white/12 overflow-hidden">
                <img
                  src={stage.image}
                  alt={stage.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-52 object-cover"
                />
                <div className="p-6">
                  <div className="font-tech text-xs uppercase tracking-[0.12em] text-[#A7BA9F]">
                    Stage {stage.step}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mt-1">{stage.title}</h3>
                  <p className="mt-2.5 text-sm text-[#E8E5DD]/85 leading-relaxed">
                    {stage.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-white/80">
                        <span className="w-1.5 h-1.5 bg-[#A7BA9F] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
