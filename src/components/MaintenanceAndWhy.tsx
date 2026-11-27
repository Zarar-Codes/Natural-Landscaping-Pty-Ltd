import { ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, SITE_IMAGES, WHY_DIFFERENTIATORS } from '../data/siteData';

const MAINTENANCE_SCOPES = [
  'Completed development handover periods',
  'Display home and display village presentation',
  'Builder defects-period support',
  'Ongoing commercial site maintenance',
  'Scheduled maintenance programs',
] as const;

const OPERATING_PRINCIPLES = [
  {
    title: 'Reliability & Clear Communication',
    text: 'Builders and project managers deal with accountable supervisors and project coordinators who provide straightforward updates on access, sequencing and progress.',
  },
  {
    title: 'Quality Workmanship & Clean Sites',
    text: 'External works are delivered alongside active building trades. Our crews maintain orderly work zones, clean concrete edges and disciplined site presentation.',
  },
  {
    title: 'Long-Term Client Relationships',
    text: 'We structure estimating, site supervision and handover maintenance to support repeat project releases rather than one-off transactions.',
  },
  {
    title: 'Team Capability & Development',
    text: 'With supervised landscape teams and an in-house concrete crew, we invest in practical trade capability suited to commercial and residential development standards.',
  },
] as const;

export default function MaintenanceAndWhy() {
  return (
    <>
      {/* SECTION 08 — MAINTENANCE & HANDOVER */}
      <section
        id="maintenance"
        className="bg-white text-[#252A27] py-20 lg:py-28 border-b border-[#252A27]/10"
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-3">
                07 · Maintenance &amp; Handover
              </p>
              <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27]">
                THE JOB DOESN’T END
                <br />
                AT PRACTICAL COMPLETION.
              </h2>
              <p className="mt-5 text-base leading-[1.68] text-[#252A27]/82">
                Landscape maintenance is a direct continuation of project delivery. Natural
                Landscaping can maintain projects it has previously constructed, using our
                familiarity with the original plant schedules, irrigation layout and installation
                standards where applicable.
              </p>

              <div className="mt-7 pt-6 border-t border-[#252A27]/12">
                <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#3F624B] mb-3">
                  Post-Completion Coverage
                </div>
                <ul className="space-y-2.5 text-sm text-[#252A27]">
                  {MAINTENANCE_SCOPES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#3F624B] mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Visual Transition: Construction -> Established Display Environment */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#F7F7F3] border border-[#252A27]/12 flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-[#E8E5DD]">
                  <img
                    src={SITE_IMAGES.siteDelivery}
                    alt="Active external works construction phase with site supervision and concrete formwork"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#252A27]/60">
                    Phase 01 · Construction
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#252A27] mt-1">
                    Installed to Plan &amp; Specification
                  </h3>
                  <p className="mt-1.5 text-sm text-[#252A27]/76 leading-relaxed">
                    Formwork, drainage, soils, irrigation and plantings installed under direct site
                    supervision.
                  </p>
                </div>
              </div>

              <div className="bg-[#F7F7F3] border border-[#252A27]/12 flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-[#E8E5DD]">
                  <img
                    src={SITE_IMAGES.maintenanceDisplay}
                    alt="Established display home streetscape maintained to handover presentation standard"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#3F624B]">
                    Phase 02 · Established Handover
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#252A27] mt-1">
                    Maintained Through Defects &amp; Display
                  </h3>
                  <p className="mt-1.5 text-sm text-[#252A27]/76 leading-relaxed">
                    Scheduled turf care, edging, pruning and irrigation checks protect presentation
                    after handover.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — WHY NATURAL LANDSCAPING */}
      <section className="bg-[#F7F7F3] text-[#252A27] py-20 lg:py-24 border-b border-[#252A27]/10">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#252A27]/12">
            <div>
              <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-3">
                08 · Why Natural Landscaping
              </p>
              <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27]">
                STRUCTURED FOR BUILDER
                <br />
                AND DEVELOPER TEAMS.
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#252A27]/76 max-w-md leading-relaxed">
              Practical operational advantages across estimating, scheduling, onsite supervision
              and post-completion care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-[#252A27]/12 mt-10">
            {WHY_DIFFERENTIATORS.map((item, idx) => (
              <div
                key={item.title}
                className="p-7 md:p-8 bg-white border-r border-b border-t border-[#252A27]/12"
              >
                <div className="font-tech text-xs text-[#3F624B] font-semibold">
                  0{idx + 1}
                </div>
                <h3 className="font-display text-xl font-bold text-[#252A27] mt-2">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#252A27]/78">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — COMPANY CREDIBILITY (VERIFIED LICENSING & INSURANCE) */}
      <section className="bg-[#243D32] text-white py-14 border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-start gap-4 max-w-md">
              <ShieldCheck className="w-7 h-7 text-[#A7BA9F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#A7BA9F]">
                  Verified Credentials
                </p>
                <h2 className="font-display text-xl md:text-2xl font-bold text-white mt-1">
                  Licensed &amp; Insured Commercial Contractor
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 flex-1 lg:pl-8 lg:border-l lg:border-white/15">
              <div>
                <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#A7BA9F] block">
                  Registered Entity
                </span>
                <span className="mt-1 block text-sm font-semibold text-white">
                  {BUSINESS_INFO.companyName}
                </span>
              </div>
              <div>
                <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#A7BA9F] block">
                  Australian Business Number
                </span>
                <span className="mt-1 block text-sm font-semibold text-white font-tech tabular-nums">
                  ABN {BUSINESS_INFO.abn}
                </span>
              </div>
              <div>
                <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#A7BA9F] block">
                  NSW Contractor Licence
                </span>
                <span className="mt-1 block text-sm font-semibold text-white font-tech tabular-nums">
                  Builder’s Licence {BUSINESS_INFO.buildersLicence}
                </span>
              </div>
              <div>
                <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#A7BA9F] block">
                  Insurance Coverage
                </span>
                <span className="mt-1 block text-sm font-medium text-[#E8E5DD]">
                  Public liability &amp; workers’ compensation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — ABOUT NATURAL LANDSCAPING */}
      <section
        id="about"
        className="bg-[#F7F7F3] text-[#252A27] py-20 lg:py-28 border-b border-[#252A27]/10"
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-3">
                  09 · About Natural Landscaping
                </p>
                <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27]">
                  OPERATIONAL DISCIPLINE
                  <br />
                  ON EVERY SITE.
                </h2>
                <p className="mt-5 text-base leading-[1.68] text-[#252A27]/82">
                  Based in Sydney, Natural Landscaping Pty Ltd delivers commercial landscaping and
                  external works packages built around clear communication, practical site
                  supervision and consistent workmanship.
                </p>
              </div>

              <div className="mt-8 overflow-hidden bg-[#E8E5DD] border border-[#252A27]/12">
                <img
                  src={SITE_IMAGES.siteDelivery}
                  alt="Natural Landscaping site supervision, earthmoving plant and concrete formwork preparation"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
              {OPERATING_PRINCIPLES.map((principle, idx) => (
                <div
                  key={principle.title}
                  className="bg-white border border-[#252A27]/12 p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-tech text-xs text-[#3F624B] font-semibold">
                      0{idx + 1}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#252A27] mt-2">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#252A27]/78">
                      {principle.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
