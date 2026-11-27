import { ArrowUpRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteData';

const MULTI_LOT_PILLARS = [
  {
    code: '01',
    title: 'Crews & Site Supervisors',
    detail:
      'Dedicated trade teams working under experienced onsite supervisors across active residential stages.',
  },
  {
    code: '02',
    title: 'Construction Scheduling',
    detail:
      'External works sequenced alongside builder handovers, utility clearances and civil completions.',
  },
  {
    code: '03',
    title: 'Plant & Equipment Readiness',
    detail:
      'Earthmoving, trenching, compaction and concrete finishing equipment suited to multi-lot delivery.',
  },
  {
    code: '04',
    title: 'Lot-to-Lot Consistency',
    detail:
      'Uniform levels, concrete finishes, soil depths and planting standards maintained across every frontage.',
  },
] as const;

const CONCRETE_INTERFACES = [
  'Driveways & garage aprons',
  'Pedestrian paths & footpaths',
  'Patio & alfresco concrete slabs',
  'Exposed aggregate & decorative concrete',
  'Kerb crossovers & paving transitions',
  'Garden bed edging & turf levels',
] as const;

interface ScaleAndIntegrationProps {
  onSelectServiceEnquiry: (projectType: string) => void;
}

export default function ScaleAndIntegration({
  onSelectServiceEnquiry,
}: ScaleAndIntegrationProps) {
  const handleDiscussPackage = () => {
    onSelectServiceEnquiry('Complete external works package');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 06 — BUILT FOR DEVELOPMENT SCALE */}
      <section className="bg-[#F7F7F3] text-[#252A27] py-20 lg:py-28 border-b border-[#252A27]/10">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-3">
                  05 · Development Scale
                </p>
                <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27]">
                  BUILT FOR THE DEMANDS
                  <br />
                  OF MULTI-LOT PROJECTS.
                </h2>
                <p className="mt-5 text-base leading-[1.68] text-[#252A27]/82">
                  Delivering external works across multi-lot residential releases requires more
                  than trade labour. Builders and developers need structured project management,
                  reliable site supervision and repeatable standards from lot to lot.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#252A27]/12">
                {MULTI_LOT_PILLARS.map((pillar) => (
                  <div key={pillar.code}>
                    <div className="font-tech text-xs text-[#3F624B] font-semibold">
                      {pillar.code}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#252A27] mt-1">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#252A27]/76 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#252A27]/12">
              <div className="flex-1 overflow-hidden bg-[#E8E5DD]">
                <img
                  src={SITE_IMAGES.appinGrove}
                  alt="Consistent multi-lot residential development streetscape showing coordinated driveways, paths, turf and street trees"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full min-h-[300px] max-h-[440px] object-cover"
                />
              </div>
              <div className="p-6 md:p-7 border-t border-[#252A27]/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="font-tech uppercase tracking-wider text-[#3F624B] block">
                    Lots
                  </span>
                  <span className="font-medium text-[#252A27] mt-1 block">
                    Consistent lot-to-lot finish
                  </span>
                </div>
                <div>
                  <span className="font-tech uppercase tracking-wider text-[#3F624B] block">
                    Shared Works
                  </span>
                  <span className="font-medium text-[#252A27] mt-1 block">
                    Streetscapes &amp; crossovers
                  </span>
                </div>
                <div>
                  <span className="font-tech uppercase tracking-wider text-[#3F624B] block">
                    Supervision
                  </span>
                  <span className="font-medium text-[#252A27] mt-1 block">
                    In-house site oversight
                  </span>
                </div>
                <div>
                  <span className="font-tech uppercase tracking-wider text-[#3F624B] block">
                    Handover
                  </span>
                  <span className="font-medium text-[#252A27] mt-1 block">
                    Practical completion ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — CONCRETE & LANDSCAPE INTEGRATION */}
      <section className="bg-[#E8E5DD] text-[#252A27] py-20 lg:py-24 border-b border-[#252A27]/10">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 overflow-hidden bg-[#D5D1C7] border border-[#252A27]/12">
              <img
                src={SITE_IMAGES.concreteWorks}
                alt="Exposed aggregate concrete driveway meeting broom-finished footpath and manicured turf verge"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[300px] max-h-[460px] object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#243D32] mb-3">
                  06 · Concrete &amp; Landscape Integration
                </p>
                <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27]">
                  THE WORK THAT CONNECTS
                  <br />
                  THE WHOLE SITE.
                </h2>
                <p className="mt-5 text-base leading-[1.68] text-[#252A27]/84">
                  Concrete sits at the junction of every external trade — linking garages to street
                  crossovers, entries to gardens, and slabs to finished turf levels. When concrete
                  and landscaping are coordinated under one delivery scope, project teams have
                  fewer trade handovers to manage.
                </p>

                <div className="mt-7 pt-6 border-t border-[#252A27]/15">
                  <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#252A27]/65 mb-3">
                    Coordinated Concrete &amp; External Interfaces
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#252A27]">
                    {CONCRETE_INTERFACES.map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 bg-[#243D32] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#252A27]/15 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#252A27]/72 max-w-xs">
                  Delivered by our in-house concrete crew alongside landscape construction teams.
                </span>
                <button
                  type="button"
                  onClick={handleDiscussPackage}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#243D32] hover:bg-[#3F624B] text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap"
                >
                  <span>Enquire About Combined Scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
