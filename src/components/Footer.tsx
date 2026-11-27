import { Instagram, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_CATEGORIES } from '../data/siteData';

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'delivery-process', label: 'Delivery Process' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function Footer() {
  return (
    <footer className="bg-[#252A27] text-[#E8E5DD] py-16">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" stroke="currentColor" strokeWidth="1.75" />
                <path
                  d="M6 17V7L14 17V7"
                  stroke="#A7BA9F"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <path d="M17.5 7V17" stroke="currentColor" strokeWidth="1.75" />
              </svg>
              <span className="font-display text-lg font-bold tracking-tight">
                Natural Landscaping
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#E8E5DD]/78 max-w-sm">
              Commercial landscaping and external works contractor coordinating landscape
              construction, concrete, civil works and ongoing maintenance for builders and
              developers across Sydney.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#A7BA9F] transition-colors font-tech tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white hover:text-[#A7BA9F] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Anchors */}
          <div className="lg:col-span-2">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#A7BA9F] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[#E8E5DD]/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#A7BA9F] mb-4">
              External Works Scope
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#E8E5DD]/80 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Company Information */}
          <div className="lg:col-span-3">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#A7BA9F] mb-4">
              Company Credentials
            </h3>
            <dl className="space-y-2 text-sm text-[#E8E5DD]/82">
              <div>
                <dt className="sr-only">Entity</dt>
                <dd className="font-semibold text-white">{BUSINESS_INFO.companyName}</dd>
              </div>
              <div className="font-tech tabular-nums text-xs">
                ABN: {BUSINESS_INFO.abn}
              </div>
              <div className="font-tech tabular-nums text-xs">
                Builder’s Licence: {BUSINESS_INFO.buildersLicence}
              </div>
              <div className="text-xs text-[#E8E5DD]/72 pt-1">
                {BUSINESS_INFO.insurance}
              </div>
              <div className="text-xs text-[#E8E5DD]/72">{BUSINESS_INFO.location}</div>
            </dl>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E8E5DD]/60">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.companyName}. All rights reserved.
          </p>
          <a
            href={BUSINESS_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            naturallandscaping.com.au
          </a>
        </div>
      </div>
    </footer>
  );
}
