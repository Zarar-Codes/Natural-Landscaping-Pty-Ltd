import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Loader2,
  Phone,
  Upload,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/siteData';

const PROJECT_TYPE_OPTIONS = [
  'Landscape construction',
  'Concrete',
  'Civil landscapes and developments',
  'Landscape maintenance',
  'Complete external works package',
  'Other',
] as const;

interface ContactSectionProps {
  preselectedProjectType: string;
}

interface FormValues {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  projectLocation: string;
  projectType: string;
  estimatedRequirements: string;
  projectDescription: string;
}

interface SubmissionFeedback {
  status: 'success' | 'error';
  delivered?: boolean;
  referenceId?: string;
  message: string;
}

export default function ContactSection({ preselectedProjectType }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    companyName: '',
    workEmail: '',
    phoneNumber: '',
    projectLocation: '',
    projectType: preselectedProjectType || 'Complete external works package',
    estimatedRequirements: '',
    projectDescription: '',
  });

  const [attachment, setAttachment] = useState<{
    name: string;
    size: number;
    type: string;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  useEffect(() => {
    if (preselectedProjectType) {
      setValues((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (values.fullName.trim().length < 2) {
      errors.fullName = 'Enter your full name.';
    }
    if (values.companyName.trim().length < 2) {
      errors.companyName = 'Enter your company or builder name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.workEmail.trim())) {
      errors.workEmail = 'Enter a valid work email address.';
    }
    if (values.phoneNumber.replace(/[^0-9+]/g, '').length < 8) {
      errors.phoneNumber = 'Enter a valid phone number.';
    }
    if (values.projectLocation.trim().length < 2) {
      errors.projectLocation = 'Enter the suburb or project location.';
    }
    if (!values.projectType) {
      errors.projectType = 'Select a project scope.';
    }
    if (values.projectDescription.trim().length < 15) {
      errors.projectDescription = 'Provide at least 15 characters describing your scope.';
    }
    return errors;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setFieldErrors((prev) => ({
        ...prev,
        attachment: 'Plan file must be 10 MB or smaller.',
      }));
      return;
    }
    setFieldErrors((prev) => {
      const copy = { ...prev };
      delete copy.attachment;
      return copy;
    });
    setAttachment({
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          attachment,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setFeedback({
          status: 'error',
          message:
            data.message ||
            'Unable to process your enquiry right now. Please call 02 4680 8654 directly.',
        });
        return;
      }

      setFeedback({
        status: 'success',
        delivered: Boolean(data.delivered),
        referenceId: data.referenceId,
        message: data.message,
      });

      setValues((prev) => ({
        ...prev,
        estimatedRequirements: '',
        projectDescription: '',
      }));
      setAttachment(null);
    } catch {
      setFeedback({
        status: 'error',
        message:
          'Network error while validating your enquiry. Please call 02 4680 8654 directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToForm = () => {
    document.getElementById('enquiry-form-panel')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 12 — FINAL ENQUIRY CTA BANNER */}
      <section className="relative bg-[#252A27] text-white py-20 lg:py-24 overflow-hidden">
        <img
          src={SITE_IMAGES.oranParkDisplay}
          alt="Completed Australian display village streetscape and external works"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#191E1B]/95 via-[#191E1B]/85 to-[#191E1B]/70"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="max-w-3xl">
            <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#A7BA9F] mb-3">
              10 · Tender &amp; Estimating Enquiries
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] tracking-[-0.02em] text-white">
              PLANNING YOUR NEXT RELEASE?
              <br />
              LET’S TALK EXTERNAL WORKS.
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-[#E8E5DD] max-w-2xl">
              Send through your project plans or discuss your external works requirements with
              Natural Landscaping. From landscape construction and concrete to civil works and
              maintenance, let’s establish the right scope for your project.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#3F624B] hover:bg-[#243D32] text-white text-xs md:text-[13px] font-semibold tracking-[0.07em] uppercase transition-colors whitespace-nowrap"
              >
                <span>Request a Project Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-white text-[#252A27] hover:bg-[#E8E5DD] text-xs md:text-[13px] font-semibold tracking-[0.07em] uppercase transition-colors whitespace-nowrap font-tech tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — B2B PROJECT ENQUIRY FORM */}
      <section
        id="contact"
        className="bg-[#F7F7F3] text-[#252A27] py-20 lg:py-28 border-b border-[#252A27]/10"
      >
        <div className="max-w-[1380px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Info Rail */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.14em] text-[#3F624B] mb-2">
                  Project Enquiry &amp; Plan Submission
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#252A27]">
                  Submit Plans or Request an Estimate
                </h2>
                <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[#252A27]/78">
                  Designed for volume home builders, property developers, estimators and site
                  project managers across Sydney.
                </p>
              </div>

              <div className="bg-[#E8E5DD] border border-[#252A27]/12 p-6 space-y-4 text-sm">
                <div>
                  <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#252A27]/60 block">
                    Direct Phone
                  </span>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-display text-lg font-bold text-[#243D32] hover:underline font-tech tabular-nums mt-0.5 inline-block"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>

                <div className="pt-3 border-t border-[#252A27]/12">
                  <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#252A27]/60 block">
                    Company Details
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#252A27]/82">
                    {BUSINESS_INFO.companyName}
                    <br />
                    ABN: {BUSINESS_INFO.abn}
                    <br />
                    Builder’s Licence: {BUSINESS_INFO.buildersLicence}
                    <br />
                    {BUSINESS_INFO.location}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#252A27]/12">
                  <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#252A27]/60 block">
                    Launch Integration Note
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#252A27]/75">
                    This form runs full client and server-side validation via{' '}
                    <code className="font-tech">/api/enquiry</code>. Connect{' '}
                    <code className="font-tech">ENQUIRY_WEBHOOK_URL</code> or an SMTP mail service
                    before production deployment to route submissions and plan attachments to your
                    estimating inbox.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form Container */}
            <div
              id="enquiry-form-panel"
              className="lg:col-span-8 bg-white border border-[#252A27]/15 p-6 md:p-10"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                      placeholder="e.g. Jordan Mitchell"
                      className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                    >
                      Company / Builder Name *
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      required
                      value={values.companyName}
                      onChange={(e) => setValues({ ...values, companyName: e.target.value })}
                      placeholder="e.g. Pacific Residential Builders"
                      className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                    />
                    {fieldErrors.companyName && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {fieldErrors.companyName}
                      </p>
                    )}
                  </div>

                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="workEmail"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                    >
                      Work Email *
                    </label>
                    <input
                      id="workEmail"
                      name="workEmail"
                      type="email"
                      required
                      value={values.workEmail}
                      onChange={(e) => setValues({ ...values, workEmail: e.target.value })}
                      placeholder="estimating@company.com.au"
                      className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                    />
                    {fieldErrors.workEmail && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {fieldErrors.workEmail}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      value={values.phoneNumber}
                      onChange={(e) => setValues({ ...values, phoneNumber: e.target.value })}
                      placeholder="04XX XXX XXX or 02 XXXX XXXX"
                      className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                    />
                    {fieldErrors.phoneNumber && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {fieldErrors.phoneNumber}
                      </p>
                    )}
                  </div>

                  {/* Project Location */}
                  <div>
                    <label
                      htmlFor="projectLocation"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                    >
                      Project Location / Suburb *
                    </label>
                    <input
                      id="projectLocation"
                      name="projectLocation"
                      type="text"
                      required
                      value={values.projectLocation}
                      onChange={(e) => setValues({ ...values, projectLocation: e.target.value })}
                      placeholder="e.g. Oran Park, NSW"
                      className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                    />
                    {fieldErrors.projectLocation && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {fieldErrors.projectLocation}
                      </p>
                    )}
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={values.projectType}
                      onChange={(e) => setValues({ ...values, projectType: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                    >
                      {PROJECT_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.projectType && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {fieldErrors.projectType}
                      </p>
                    )}
                  </div>
                </div>

                {/* Estimated Project Requirements */}
                <div>
                  <label
                    htmlFor="estimatedRequirements"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                  >
                    Estimated Project Requirements (Optional)
                  </label>
                  <input
                    id="estimatedRequirements"
                    name="estimatedRequirements"
                    type="text"
                    value={values.estimatedRequirements}
                    onChange={(e) =>
                      setValues({ ...values, estimatedRequirements: e.target.value })
                    }
                    placeholder="e.g. Multi-lot frontage packages, concrete driveways + footpaths, tender closing date"
                    className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                  />
                </div>

                {/* Project Description */}
                <div>
                  <label
                    htmlFor="projectDescription"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                  >
                    Project Description &amp; Scope Details *
                  </label>
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    required
                    rows={4}
                    value={values.projectDescription}
                    onChange={(e) => setValues({ ...values, projectDescription: e.target.value })}
                    placeholder="Outline required trades (landscape construction, concrete, civil works, maintenance), site readiness and key program milestones."
                    className="w-full px-4 py-3 bg-[#F7F7F3] border border-[#252A27]/20 text-sm text-[#252A27] focus:outline-none focus:border-[#243D32]"
                  />
                  {fieldErrors.projectDescription && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {fieldErrors.projectDescription}
                    </p>
                  )}
                </div>

                {/* Optional Project Plan Upload */}
                <div>
                  <label
                    htmlFor="planUpload"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#252A27] mb-2"
                  >
                    Attach Project Plans (Optional — PDF, DWG, ZIP, Image up to 10 MB)
                  </label>
                  {!attachment ? (
                    <label
                      htmlFor="planUpload"
                      className="flex items-center justify-between gap-4 px-4 py-3.5 bg-[#F7F7F3] border border-dashed border-[#252A27]/30 hover:border-[#243D32] cursor-pointer transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-sm text-[#252A27]/75">
                        <Upload className="w-4 h-4 text-[#3F624B]" />
                        <span>Select architectural, civil or landscape plan file</span>
                      </span>
                      <span className="font-tech text-xs uppercase tracking-wider text-[#243D32] font-semibold">
                        Browse
                      </span>
                      <input
                        id="planUpload"
                        type="file"
                        accept=".pdf,.dwg,.dxf,.zip,.png,.jpg,.jpeg"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#E8E5DD] border border-[#252A27]/20 text-sm">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-[#243D32] shrink-0" />
                        <span className="truncate font-medium">{attachment.name}</span>
                        <span className="font-tech text-xs text-[#252A27]/60 shrink-0">
                          ({(attachment.size / 1024).toFixed(0)} KB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAttachment(null)}
                        aria-label="Remove attached plan"
                        className="p-1 hover:bg-black/10 transition-colors shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {fieldErrors.attachment && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {fieldErrors.attachment}
                    </p>
                  )}
                </div>

                {/* Submission Feedback */}
                {feedback && (
                  <div
                    role="status"
                    className={`p-4 border flex items-start gap-3 text-sm ${
                      feedback.status === 'success'
                        ? 'bg-[#E8E5DD] border-[#243D32] text-[#252A27]'
                        : 'bg-red-50 border-red-700 text-red-900'
                    }`}
                  >
                    {feedback.status === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-[#243D32] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-semibold">
                        {feedback.status === 'success'
                          ? feedback.delivered
                            ? `Enquiry Submitted · Ref ${feedback.referenceId}`
                            : `Validated in Preview Mode · Ref ${feedback.referenceId}`
                          : 'Submission Error'}
                      </div>
                      <p className="mt-1 leading-relaxed text-[13px]">{feedback.message}</p>
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#252A27]/65">
                    Prefer to speak directly with estimating? Call{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold text-[#243D32] hover:underline font-tech tabular-nums"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    .
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#243D32] hover:bg-[#3F624B] disabled:opacity-60 text-white text-xs font-semibold tracking-[0.07em] uppercase transition-colors whitespace-nowrap shrink-0"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Validating Scope...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Enquiry</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
