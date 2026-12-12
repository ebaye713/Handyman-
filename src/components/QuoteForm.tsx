import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS, SERVICES, TIMING_OPTIONS } from '../config/siteConfig';
import { MagneticWrapper } from './MagneticButton';

interface QuoteFormProps {
  selectedService: string;
  selectedArea?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  area: string;
  serviceType: string;
  description: string;
  preferredTiming: string;
  photoNote: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  area?: string;
  description?: string;
}

/**
 * NOTE FOR CONNECTING A BACKEND LATER:
 * Currently this form validates in the browser and composes a pre-filled
 * `mailto:` draft to `info@handyman-manchester.com` alongside a pre-filled
 * WhatsApp message alternative.
 * To connect a real endpoint later (e.g. Formspree, Resend, or Express `/api/quote`),
 * replace the `setTimeout` block inside `handleSubmit` with:
 *   const res = await fetch('/api/quote', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(values),
 *   });
 *   if (!res.ok) throw new Error('Submission failed');
 */
export const QuoteForm: React.FC<QuoteFormProps> = ({
  selectedService,
  selectedArea,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    area: selectedArea || '',
    serviceType: selectedService || SERVICES[0].title,
    description: '',
    preferredTiming: TIMING_OPTIONS[0],
    photoNote: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, serviceType: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (selectedArea) {
      setValues((prev) => ({ ...prev, area: selectedArea }));
    }
  }, [selectedArea]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const digits = values.phone.replace(/[^\d+]/g, '');
    if (!digits || digits.length < 7) {
      next.phone = 'Please enter a valid phone or mobile number.';
    }
    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      next.email = 'Please check the email address format.';
    }
    if (!values.area.trim()) {
      next.area = 'Please enter your Manchester postcode or area.';
    }
    if (!values.description.trim() || values.description.trim().length < 10) {
      next.description =
        'Please briefly describe the job (at least 10 characters).';
    }
    return next;
  };

  const buildPlainMessage = () => {
    const lines = [
      `Hello Handyman Manchester,`,
      ``,
      `I'd like to request a quote with the following details:`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      `Area / Postcode: ${values.area.trim()}`,
      `Service: ${values.serviceType}`,
      `Preferred timing: ${values.preferredTiming}`,
      `Job description: ${values.description.trim()}`,
      values.photoNote.trim() ? `Photo note: ${values.photoNote.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const mailtoHref = `${BUSINESS.emailHref}?subject=${encodeURIComponent(
    `Quote request: ${values.serviceType} (${values.area.trim() || 'Manchester'})`
  )}&body=${encodeURIComponent(buildPlainMessage())}`;

  const whatsappHref = `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(
    buildPlainMessage()
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      // Open pre-filled email draft via standard anchor click (avoids window.open popup blocking)
      const mailLink = document.createElement('a');
      mailLink.href = mailtoHref;
      mailLink.style.display = 'none';
      document.body.appendChild(mailLink);
      mailLink.click();
      document.body.removeChild(mailLink);
    }, 320);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; email & WhatsApp links remain available
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-brass)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-brass)]/25';

  return (
    <section
      id="quote"
      className="scroll-mt-20 border-b border-[var(--border-soft)] bg-[var(--bg-canvas)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Reassurance & direct contact options */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-brass-text)]">
              Get in touch
            </p>
            <h2 className="text-display-section mt-3 font-semibold uppercase text-[var(--text-primary)]">
              Request a quote for your job.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-body)]">
              Whether it is a single repair or a list of small jobs around the
              house, get in touch in whichever way suits you best.
            </p>

            <div className="mt-9 space-y-3.5">
              <a
                href={BUSINESS.phoneHref}
                className="flex min-h-[64px] items-center justify-between rounded-[14px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-5 py-4 transition-colors hover:border-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)]"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-brass-text)]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs font-medium text-[var(--text-muted)]">
                      Call landline
                    </span>
                    <span className="font-editorial text-lg text-[var(--text-primary)] tabular-nums">
                      {BUSINESS.phoneDisplay}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[var(--accent-brass-text)]">
                  Call
                </span>
              </a>

              <a
                href={BUSINESS.whatsappPrefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center justify-between rounded-[14px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-5 py-4 transition-colors hover:border-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)]"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-brass-text)]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs font-medium text-[var(--text-muted)]">
                      WhatsApp or mobile
                    </span>
                    <span className="font-editorial text-lg text-[var(--text-primary)] tabular-nums">
                      {BUSINESS.mobileDisplay}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[var(--accent-brass-text)]">
                  Message
                </span>
              </a>

              <a
                href={BUSINESS.emailHref}
                className="flex min-h-[64px] items-center justify-between rounded-[14px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-5 py-4 transition-colors hover:border-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-brass-text)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-[var(--text-muted)]">
                      Email directly
                    </span>
                    <span className="block truncate font-editorial text-base text-[var(--text-primary)] sm:text-lg">
                      {BUSINESS.email}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 pl-2 text-xs font-semibold text-[var(--accent-brass-text)]">
                  Email
                </span>
              </a>
            </div>
          </div>

          {/* Right column: Quote form / Success confirmation */}
          <div className="lg:col-span-7">
            <div className="rounded-[16px] border border-[var(--border-soft)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-subtle)] sm:p-10">
              {submitted ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-brass-text)]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-2xl font-normal text-[var(--text-primary)]">
                      Your quote details are ready to send.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                      Your email app should open with a pre-filled draft to{' '}
                      <span className="font-medium text-[var(--text-primary)]">
                        {BUSINESS.email}
                      </span>
                      . You can also send the exact same details on WhatsApp or
                      copy them below.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-4 text-xs leading-relaxed whitespace-pre-line text-[var(--text-body)]">
                    {buildPlainMessage()}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-[#FBFAF7] transition-colors hover:bg-[#1C2D46] dark:bg-[#B98A4B] dark:text-[#0F1B2D]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open email draft</span>
                    </a>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[var(--accent-brass)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-canvas)]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[var(--accent-brass-text)]"
                        aria-hidden="true"
                      />
                      <span>Send on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[var(--border-soft)] px-4 py-2.5 text-sm font-medium text-[var(--text-body)] hover:text-[var(--text-primary)]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[var(--accent-brass-text)]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      <span>{copied ? 'Copied' : 'Copy details'}</span>
                    </button>
                  </div>

                  <div className="border-t border-[var(--border-soft)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-[var(--accent-brass-text)] underline underline-offset-4 hover:text-[var(--text-primary)]"
                    >
                      Edit your quote details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Your name <span className="text-[var(--accent-brass-text)]">*</span>
                      </label>
                      <input
                        id="quote-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'quote-name-err' : undefined}
                        placeholder="e.g. Alex Taylor"
                        className={`${inputBase} ${
                          errors.name
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-[var(--border-soft)]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="quote-name-err"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Phone / mobile <span className="text-[var(--accent-brass-text)]">*</span>
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => {
                          setValues({ ...values, phone: e.target.value });
                          if (errors.phone)
                            setErrors({ ...errors, phone: undefined });
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'quote-phone-err' : undefined
                        }
                        placeholder="e.g. 07700 900123"
                        className={`${inputBase} ${
                          errors.phone
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-[var(--border-soft)]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="quote-phone-err"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Email address{' '}
                        <span className="font-normal text-[var(--text-muted)]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="quote-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'quote-email-err' : undefined
                        }
                        placeholder="you@example.com"
                        className={`${inputBase} ${
                          errors.email
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-[var(--border-soft)]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="quote-email-err"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-area"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Postcode or Manchester area{' '}
                        <span className="text-[var(--accent-brass-text)]">*</span>
                      </label>
                      <input
                        id="quote-area"
                        name="area"
                        type="text"
                        autoComplete="postal-code"
                        required
                        value={values.area}
                        onChange={(e) => {
                          setValues({ ...values, area: e.target.value });
                          if (errors.area) setErrors({ ...errors, area: undefined });
                        }}
                        aria-invalid={Boolean(errors.area)}
                        aria-describedby={errors.area ? 'quote-area-err' : undefined}
                        placeholder="e.g. M20 or Didsbury"
                        className={`${inputBase} ${
                          errors.area
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-[var(--border-soft)]'
                        }`}
                      />
                      {errors.area && (
                        <p
                          id="quote-area-err"
                          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300"
                        >
                          {errors.area}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Service type
                      </label>
                      <select
                        id="quote-service"
                        name="serviceType"
                        value={values.serviceType}
                        onChange={(e) =>
                          setValues({ ...values, serviceType: e.target.value })
                        }
                        className={`${inputBase} border-[var(--border-soft)]`}
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Multiple jobs / snagging list">
                          Multiple jobs / snagging list
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-timing"
                        className="block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Preferred timing
                      </label>
                      <select
                        id="quote-timing"
                        name="preferredTiming"
                        value={values.preferredTiming}
                        onChange={(e) =>
                          setValues({
                            ...values,
                            preferredTiming: e.target.value,
                          })
                        }
                        className={`${inputBase} border-[var(--border-soft)]`}
                      >
                        {TIMING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-description"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Job description{' '}
                      <span className="text-[var(--accent-brass-text)]">*</span>
                    </label>
                    <textarea
                      id="quote-description"
                      name="description"
                      rows={4}
                      required
                      value={values.description}
                      onChange={(e) => {
                        setValues({ ...values, description: e.target.value });
                        if (errors.description)
                          setErrors({ ...errors, description: undefined });
                      }}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? 'quote-description-err' : undefined
                      }
                      placeholder="Briefly describe what needs repairing, assembling, or fitting (for example: wall type, number of items, or access notes)."
                      className={`${inputBase} resize-y ${
                        errors.description
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-[var(--border-soft)]'
                      }`}
                    />
                    {errors.description && (
                      <p
                        id="quote-description-err"
                        className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300"
                      >
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-photo-note"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Photo note{' '}
                      <span className="font-normal text-[var(--text-muted)]">
                        (optional—you can attach photos in email or WhatsApp)
                      </span>
                    </label>
                    <input
                      id="quote-photo-note"
                      name="photoNote"
                      type="text"
                      value={values.photoNote}
                      onChange={(e) =>
                        setValues({ ...values, photoNote: e.target.value })
                      }
                      placeholder="e.g. I have 2 photos ready to attach on WhatsApp"
                      className={`${inputBase} border-[var(--border-soft)]`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <MagneticWrapper>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#0F1B2D] px-6 py-3 text-sm font-semibold text-[#FBFAF7] transition-colors hover:bg-[#1C2D46] disabled:opacity-65 dark:bg-[#B98A4B] dark:text-[#0F1B2D] dark:hover:bg-[#CCA063] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-brass)]"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {submitting
                            ? 'Preparing quote email...'
                            : 'Request a quote'}
                        </span>
                      </button>
                    </MagneticWrapper>

                    <p className="text-xs text-[var(--text-muted)]">
                      Opens a pre-filled email or WhatsApp message—no account
                      needed.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
