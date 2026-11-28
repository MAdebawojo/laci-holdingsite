import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2, Info, ArrowRight, X, RefreshCw } from 'lucide-react';
import { enquirySchema, EnquiryFormData } from '../../lib/validation';
import { submitEnquiry, EnquirySubmissionError } from '../../lib/submitEnquiry';
import { contactContent } from '../../content/contact';
import { Button } from '../ui/Button';
import { ConfettiCanvas } from '../ui/ConfettiCanvas';

interface SubmissionState {
  success: boolean;
  message: string;
  details?: Array<{ field?: string; message: string }>;
}

interface CaptchaChallenge {
  left: number;
  right: number;
  answer: number;
}

function createCaptchaChallenge(): CaptchaChallenge {
  const left = Math.floor(Math.random() * 8) + 2;
  const right = Math.floor(Math.random() * 8) + 2;
  return { left, right, answer: left + right };
}

export const ContactForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionState | null>(null);
  const [captchaChallenge, setCaptchaChallenge] = useState<CaptchaChallenge>(
    createCaptchaChallenge
  );
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      organisation: '',
      position: '',
      email: '',
      telephone: '',
      enquiryNature: '',
      message: '',
      _honey: '',
    },
  });

  const selectedNature = watch('enquiryNature');

  // Pre-fill from ?enquiry= query parameter
  useEffect(() => {
    const queryEnquiry = searchParams.get('enquiry');
    if (queryEnquiry) {
      if (queryEnquiry === 'learning') {
        setValue('enquiryNature', 'learning');
      } else if (queryEnquiry === 'partnership') {
        setValue('enquiryNature', 'healthcare-partnerships');
      } else if (queryEnquiry === 'investment') {
        setValue('enquiryNature', 'investment');
      }
    }
  }, [searchParams, setValue]);

  // Scroll to status banner when submission completes
  useEffect(() => {
    if (submissionStatus && statusRef.current) {
      statusRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [submissionStatus]);

  const onSubmit = async (data: EnquiryFormData) => {
    if (!captchaAnswer.trim()) {
      setCaptchaError('Please complete the verification question.');
      return;
    }

    if (Number(captchaAnswer) !== captchaChallenge.answer) {
      setCaptchaError('That answer is incorrect. Please try the new question.');
      setCaptchaChallenge(createCaptchaChallenge());
      setCaptchaAnswer('');
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);
    setCaptchaError('');

    try {
      const result = await submitEnquiry(data);
      setSubmissionStatus({
        success: true,
        message: result.message || contactContent.formNotes.submissionSuccess,
      });
      setShowConfetti(true);
      reset();
      setCaptchaChallenge(createCaptchaChallenge());
      setCaptchaAnswer('');
    } catch (error: unknown) {
      if (error instanceof EnquirySubmissionError) {
        setSubmissionStatus({
          success: false,
          message: error.message || contactContent.formNotes.submissionError,
          details: error.details,
        });
      } else {
        setSubmissionStatus({
          success: false,
          message:
            error instanceof Error
              ? error.message
              : contactContent.formNotes.submissionError,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative bg-white rounded-2xl border border-gold-hairline p-6 sm:p-10 shadow-soft overflow-hidden">
      {/* Interactive celebratory confetti burst on successful enquiry */}
      <ConfettiCanvas active={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Top Animated Progress/Shimmer Bar when Submitting */}
      {isSubmitting && (
        <div
          role="progressbar"
          aria-label="Submitting enquiry"
          className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-deep via-gold-warm to-teal-healthcare animate-pulse rounded-t-2xl z-20"
        />
      )}

      {/* Screen-reader Live Region */}
      <div className="sr-only" role="status" aria-live="polite">
        {isSubmitting ? 'Submitting your enquiry, please wait...' : ''}
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-bold font-display text-teal-deep mb-2">
          Send an Enquiry
        </h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">
          Please fill out the form below. All required fields are marked with an asterisk (*).
        </p>
      </div>

      {/* Submission Feedback Banner */}
      {submissionStatus && (
        <div
          ref={statusRef}
          role="alert"
          aria-live="polite"
          className={`mb-6 p-4 rounded-xl flex items-start justify-between space-x-3 transition-all duration-300 ${
            submissionStatus.success
              ? 'bg-teal-healthcare/10 border border-teal-healthcare/30 text-teal-deep'
              : 'bg-red-50 border border-red-200 text-red-900'
          }`}
        >
          <div className="flex items-start space-x-3">
            {submissionStatus.success ? (
              <CheckCircle2
                className="w-5 h-5 text-teal-healthcare flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
            <div className="space-y-1">
              <div className="text-sm font-semibold">{submissionStatus.message}</div>
              {submissionStatus.details && submissionStatus.details.length > 0 && (
                <ul className="text-xs list-disc list-inside space-y-0.5 mt-1.5 text-red-700">
                  {submissionStatus.details.map((detail, idx) => (
                    <li key={idx}>
                      {detail.field ? <span className="font-semibold">{detail.field}: </span> : null}
                      {detail.message}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSubmissionStatus(null)}
            className="text-charcoal-muted hover:text-charcoal p-1 rounded-md transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Fieldset disables all children inputs cleanly while submitting */}
        <fieldset
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="space-y-6 transition-opacity duration-200 disabled:opacity-75 disabled:pointer-events-none"
        >
          {/* Anti-spam Honeypot field - visually hidden */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="_honey">Do not fill this field</label>
            <input
              id="_honey"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('_honey')}
            />
          </div>

          {/* Name (Required) */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-1.5">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              aria-required="true"
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={`w-full px-4 py-2.5 rounded-lg border text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none disabled:bg-ivory-warm/50 disabled:cursor-not-allowed ${
                errors.name
                  ? 'border-red-500 bg-red-50/30'
                  : 'border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white'
              }`}
              placeholder="e.g. Dr. Ngozi Adeleke"
              {...register('name')}
            />
            {errors.name && (
              <p id="name-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Organisation & Position (2-col grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="organisation"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Organisation <span className="text-xs text-charcoal-light font-normal">(Optional)</span>
              </label>
              <input
                id="organisation"
                type="text"
                autoComplete="organization"
                className="w-full px-4 py-2.5 rounded-lg border border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none disabled:bg-ivory-warm/50 disabled:cursor-not-allowed"
                placeholder="e.g. Lagos Care Group"
                {...register('organisation')}
              />
            </div>

            <div>
              <label
                htmlFor="position"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Position / Title <span className="text-xs text-charcoal-light font-normal">(Optional)</span>
              </label>
              <input
                id="position"
                type="text"
                autoComplete="organization-title"
                className="w-full px-4 py-2.5 rounded-lg border border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none disabled:bg-ivory-warm/50 disabled:cursor-not-allowed"
                placeholder="e.g. Director of Clinical Services"
                {...register('position')}
              />
            </div>
          </div>

          {/* Email (Required) & Telephone (Optional) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-1.5">
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                aria-required="true"
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full px-4 py-2.5 rounded-lg border text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none disabled:bg-ivory-warm/50 disabled:cursor-not-allowed ${
                  errors.email
                    ? 'border-red-500 bg-red-50/30'
                    : 'border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white'
                }`}
                placeholder="e.g. info@example.com"
                {...register('email')}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="telephone"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Telephone Number <span className="text-xs text-charcoal-light font-normal">(Optional)</span>
              </label>
              <input
                id="telephone"
                type="tel"
                autoComplete="tel"
                className="w-full px-4 py-2.5 rounded-lg border border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none disabled:bg-ivory-warm/50 disabled:cursor-not-allowed"
                placeholder="e.g. +234 800 000 0000"
                {...register('telephone')}
              />
            </div>
          </div>

          {/* Nature of Enquiry (Required Select) */}
          <div>
            <label
              htmlFor="enquiryNature"
              className="block text-sm font-semibold text-charcoal mb-1.5"
            >
              Nature of Enquiry <span className="text-red-600">*</span>
            </label>
            <select
              id="enquiryNature"
              aria-required="true"
              aria-invalid={errors.enquiryNature ? 'true' : 'false'}
              aria-describedby={errors.enquiryNature ? 'enquiryNature-error' : undefined}
              className={`w-full px-4 py-2.5 rounded-lg border text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none disabled:bg-ivory-warm/50 disabled:cursor-not-allowed ${
                errors.enquiryNature
                  ? 'border-red-500 bg-red-50/30'
                  : 'border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white'
              }`}
              {...register('enquiryNature')}
            >
              <option value="">Please select an enquiry category</option>
              {contactContent.enquiryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.enquiryNature && (
              <p
                id="enquiryNature-error"
                role="alert"
                className="mt-1.5 text-xs text-red-600 font-medium"
              >
                {errors.enquiryNature.message}
              </p>
            )}

            {/* Contextual Advisory when Foundation Certificate option is chosen */}
            {selectedNature === 'learning' && (
              <div
                role="note"
                className="mt-2.5 p-3 rounded-lg bg-gold-subtle border border-gold-hairline flex items-start space-x-2.5 text-xs text-gold-text font-medium"
              >
                <Info className="w-4 h-4 text-gold-text flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{contactContent.formNotes.foundationCertificateNote}</span>
              </div>
            )}
          </div>

          {/* Message (Required) */}
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-1.5">
              Message <span className="text-red-600">*</span>
            </label>
            <textarea
              id="message"
              rows={5}
              aria-required="true"
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={`w-full px-4 py-2.5 rounded-lg border text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none resize-y disabled:bg-ivory-warm/50 disabled:cursor-not-allowed ${
                errors.message
                  ? 'border-red-500 bg-red-50/30'
                  : 'border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white'
              }`}
              placeholder="Please detail your background, areas of interest, or specific questions..."
              {...register('message')}
            />
            {errors.message && (
              <p
                id="message-error"
                role="alert"
                className="mt-1.5 text-xs text-red-600 font-medium"
              >
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Simple submission CAPTCHA */}
          <div>
            <label htmlFor="captchaAnswer" className="block text-sm font-semibold text-charcoal mb-1.5">
              Verification <span className="text-red-600">*</span>
            </label>
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center min-w-28 px-4 py-2.5 rounded-lg border border-gold-hairline bg-ivory-light/60 text-teal-deep font-semibold tabular-nums"
                aria-label={`What is ${captchaChallenge.left} plus ${captchaChallenge.right}?`}
              >
                {captchaChallenge.left} + {captchaChallenge.right} = ?
              </div>
              <input
                id="captchaAnswer"
                type="number"
                inputMode="numeric"
                value={captchaAnswer}
                onChange={(event) => {
                  setCaptchaAnswer(event.target.value);
                  if (captchaError) setCaptchaError('');
                }}
                aria-required="true"
                aria-invalid={captchaError ? 'true' : 'false'}
                aria-describedby={captchaError ? 'captcha-error' : undefined}
                className={`w-full max-w-32 px-4 py-2.5 rounded-lg border text-charcoal text-sm transition-colors focus:ring-2 focus:ring-teal-healthcare focus:outline-none disabled:bg-ivory-warm/50 disabled:cursor-not-allowed ${
                  captchaError
                    ? 'border-red-500 bg-red-50/30'
                    : 'border-gold-hairline hover:border-gold-warm bg-ivory-light/40 focus:bg-white'
                }`}
                placeholder="Answer"
              />
              <button
                type="button"
                onClick={() => {
                  setCaptchaChallenge(createCaptchaChallenge());
                  setCaptchaAnswer('');
                  setCaptchaError('');
                }}
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-gold-hairline text-teal-deep hover:bg-ivory-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-healthcare"
                aria-label="Generate a new verification question"
                title="New question"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {captchaError && (
              <p id="captcha-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                {captchaError}
              </p>
            )}
          </div>

          {/* Submit Button with Animated Loader */}
          <div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={isSubmitting}
              className="relative flex items-center justify-center space-x-2 transition-all duration-200 overflow-hidden"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2.5">
                  <Loader2 className="w-5 h-5 animate-spin text-white flex-shrink-0" aria-hidden="true" />
                  <span className="font-semibold tracking-wide">Sending your enquiry...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span>Submit Enquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              )}
            </Button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};
