import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/siteData';

type FilterCategory = 'All' | 'Display Precincts' | 'Residential Developments';

export default function PortfolioSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    images: { src: string; alt: string; caption: string }[];
    index: number;
    projectName: string;
  } | null>(null);

  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  const featured = filteredProjects[0];
  const secondary = filteredProjects.slice(1);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxState) {
          setLightboxState(null);
        } else if (selectedProject) {
          setSelectedProject(null);
        }
      } else if (lightboxState) {
        if (e.key === 'ArrowRight') {
          setLightboxState((prev) =>
            prev
              ? { ...prev, index: (prev.index + 1) % prev.images.length }
              : null
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxState((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index - 1 + prev.images.length) % prev.images.length,
                }
              : null
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState, selectedProject]);

  return (
    <section id="projects" className="bg-[#F7F7F3] text-[#252A27] py-20 lg:py-28 border-b border-[#252A27]/10">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        {/* Portfolio Header + Functional Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#252A27]/12">
          <div>
            <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-3">
              03 · Project Portfolio
            </p>
            <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-[#252A27]">
              CONSTRUCTION CAPABILITY
              <br />
              IN PRACTICE.
            </h2>
            <p className="mt-3 text-sm md:text-[15px] text-[#252A27]/75 max-w-xl leading-relaxed">
              Verified project locations from Natural Landscaping’s Sydney portfolio. Click any
              project to review scope context, construction details and gallery views.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E8E5DD] border border-[#252A27]/12 self-start lg:self-end"
          >
            {(['All', 'Display Precincts', 'Residential Developments'] as FilterCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    filter === cat
                      ? 'bg-[#243D32] text-white'
                      : 'text-[#252A27]/80 hover:text-[#252A27]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* Featured Case Study */}
        {featured && (
          <motion.article
            key={featured.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white border border-[#252A27]/12 mt-10 items-stretch"
          >
            <div className="lg:col-span-7 relative group overflow-hidden bg-[#E8E5DD]">
              <img
                src={featured.gallery[0].src}
                alt={featured.gallery[0].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[300px] max-h-[500px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <button
                type="button"
                aria-label={`Preview ${featured.name} full-screen image`}
                onClick={() =>
                  setLightboxState({
                    images: featured.gallery,
                    index: 0,
                    projectName: featured.name,
                  })
                }
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 bg-[#252A27]/90 text-white text-xs font-medium hover:bg-[#243D32] transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Full View</span>
              </button>
            </div>

            <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <div className="font-tech text-xs text-[#3F624B] uppercase tracking-[0.12em]">
                  Featured Project · {featured.projectType}
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#252A27] mt-2">
                  {featured.name}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#252A27]/82">
                  {featured.overview}
                </p>

                <div className="mt-6 pt-5 border-t border-[#252A27]/10">
                  <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#252A27]/58 mb-2.5">
                    Typical Scope Elements
                  </div>
                  <ul className="space-y-2 text-sm text-[#252A27]/88">
                    {featured.scopeOfWork.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 bg-[#3F624B] mt-2 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-xs text-[#252A27]/60 leading-relaxed">
                  {featured.verificationNote}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#252A27]/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featured)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#243D32] hover:bg-[#3F624B] text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <span className="font-tech text-xs text-[#252A27]/55">
                  {featured.gallery.length} Views
                </span>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Projects Grid */}
        {secondary.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
            {secondary.map((project) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                className="bg-white border border-[#252A27]/12 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E5DD]">
                    <img
                      src={project.gallery[0].src}
                      alt={project.gallery[0].alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      aria-label={`Preview ${project.name} full-screen image`}
                      onClick={() =>
                        setLightboxState({
                          images: project.gallery,
                          index: 0,
                          projectName: project.name,
                        })
                      }
                      className="absolute bottom-3 right-3 p-2 bg-[#252A27]/88 text-white hover:bg-[#243D32] transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#3F624B]">
                      {project.category} · {project.projectType}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#252A27] mt-1.5">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#252A27]/78">
                      {project.overview}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#252A27]/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#243D32] hover:text-[#3F624B] transition-colors whitespace-nowrap"
                  >
                    <span>Case Study Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-tech text-xs text-[#252A27]/50">
                    {project.gallery.length} Images
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#191E1B]/80 flex items-center justify-center p-4 md:p-8 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F7F7F3] text-[#252A27] max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#252A27]/20"
            >
              <div className="sticky top-0 z-10 bg-[#F7F7F3] border-b border-[#252A27]/12 px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#3F624B]">
                    {selectedProject.projectType}
                  </span>
                  <h3 id="modal-project-title" className="font-display text-xl md:text-2xl font-bold">
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2.5 border border-[#252A27]/15 hover:bg-[#E8E5DD] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-8">
                {/* Gallery Strip */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProject.gallery.map((item, idx) => (
                    <div key={item.src + idx} className="bg-white border border-[#252A27]/10">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            images: selectedProject.gallery,
                            index: idx,
                            projectName: selectedProject.name,
                          })
                        }
                        className="block w-full aspect-[16/10] overflow-hidden bg-[#E8E5DD] relative group"
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </button>
                      <p className="px-3.5 py-2.5 text-xs text-[#252A27]/72">{item.caption}</p>
                    </div>
                  ))}
                </div>

                {/* Structured Case Study Specification */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-[#252A27]/12">
                  <div>
                    <h4 className="font-tech text-xs uppercase tracking-[0.12em] text-[#3F624B] mb-2">
                      Project Overview
                    </h4>
                    <p className="text-sm leading-relaxed text-[#252A27]/85">
                      {selectedProject.overview}
                    </p>

                    <h4 className="font-tech text-xs uppercase tracking-[0.12em] text-[#3F624B] mt-6 mb-2">
                      Construction Details
                    </h4>
                    <p className="text-sm leading-relaxed text-[#252A27]/85">
                      {selectedProject.constructionDetails}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-tech text-xs uppercase tracking-[0.12em] text-[#3F624B] mb-2">
                      Scope of Work
                    </h4>
                    <ul className="space-y-2 text-sm text-[#252A27]/88">
                      {selectedProject.scopeOfWork.map((s) => (
                        <li key={s} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-[#3F624B] mt-2 shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="font-tech text-xs uppercase tracking-[0.12em] text-[#3F624B] mt-6 mb-2">
                      Finished Result
                    </h4>
                    <p className="text-sm leading-relaxed text-[#252A27]/85">
                      {selectedProject.finishedResult}
                    </p>
                  </div>
                </div>

                <div className="bg-[#E8E5DD] px-4 py-3 text-xs text-[#252A27]/78 border border-[#252A27]/10">
                  {selectedProject.verificationNote}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Image Preview Lightbox */}
      <AnimatePresence>
        {lightboxState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#141715]/95 text-white flex flex-col justify-between p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxState.projectName} image preview`}
            onClick={() => setLightboxState(null)}
          >
            <div
              className="flex items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="font-tech text-xs uppercase tracking-[0.12em] text-[#A7BA9F]">
                  {lightboxState.projectName} · Image {lightboxState.index + 1} of{' '}
                  {lightboxState.images.length}
                </div>
                <p className="text-sm text-white/80 mt-0.5">
                  {lightboxState.images[lightboxState.index].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label="Close full-screen preview"
                className="p-2.5 border border-white/20 hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxState.images[lightboxState.index].src}
                alt={lightboxState.images[lightboxState.index].alt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] max-w-full object-contain"
              />
            </div>

            {lightboxState.images.length > 1 && (
              <div
                className="flex items-center justify-center gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.images.length) % prev.images.length,
                          }
                        : null
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:bg-white/10 text-xs font-medium uppercase tracking-wider"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? { ...prev, index: (prev.index + 1) % prev.images.length }
                        : null
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:bg-white/10 text-xs font-medium uppercase tracking-wider"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
