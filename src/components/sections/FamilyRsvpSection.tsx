import { useId, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarCheck2,
  Check,
  Copy,
  Edit3,
  Loader2,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { CoupleScene } from '@/components/characters/CoupleScene';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';
import { getInvitedGuestName } from '@/lib/guestInvite';
import { submitRsvpToGoogleSheet } from '@/lib/rsvpSheet';

interface FamilyRsvpSectionProps {
  isMotionPaused: boolean;
}

type AttendanceChoice = 'attending' | 'declining';

interface RsvpFormState {
  guestName: string;
  phone: string;
  attendance: AttendanceChoice;
  guestCount: number;
  selectedEventIds: string[];
  wishes: string;
}

interface TouchedFields {
  guestName: boolean;
  phone: boolean;
}

const STORAGE_KEY = 'vasu-weds-riddhi:rsvp';

const ALL_CEREMONIES = [...WEDDING_DATA.dayOneEvents, ...WEDDING_DATA.dayTwoEvents];

function loadSavedRsvp(): RsvpFormState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as RsvpFormState;
  } catch {
    return null;
  }
}

function validateGuestName(value: string): string | null {
  return value.trim().length >= 2 ? null : 'Please enter your full name (at least 2 characters).';
}

function validatePhone(value: string): string | null {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15
    ? null
    : 'Please enter a valid 8–15 digit phone or WhatsApp number.';
}

/**
 * Section 7: Family Invitation & Interactive RSVP.
 * Honors both Pastagia and Rana families, displays Vasu & Riddhi together,
 * and provides an accessible RSVP form with post-interaction validation.
 */
export function FamilyRsvpSection({ isMotionPaused }: FamilyRsvpSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const uid = useId().replace(/:/g, '');
  const scopeRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const savedInitial = typeof window !== 'undefined' ? loadSavedRsvp() : null;
  const invitedGuestName = getInvitedGuestName();

  const [formState, setFormState] = useState<RsvpFormState>(
    savedInitial ?? {
      guestName: invitedGuestName ?? '',
      phone: '',
      attendance: 'attending',
      guestCount: 2,
      selectedEventIds: ALL_CEREMONIES.map((ev) => ev.id),
      wishes: '',
    },
  );
  const [touched, setTouched] = useState<TouchedFields>({ guestName: false, phone: false });
  const [isSubmitted, setIsSubmitted] = useState<boolean>(Boolean(savedInitial));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const { couple, scheduleMeta } = WEDDING_DATA;
  const shouldAnimate = !prefersReducedMotion && !isMotionPaused;

  useGSAP(
    () => {
      if (!shouldAnimate) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.rsvp-reveal', {
          y: 22,
          opacity: 0.25,
          duration: 0.7,
          stagger: 0.1,
          ease: FLORAL_MOTION.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top 92%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [shouldAnimate] },
  );

  const nameError = touched.guestName ? validateGuestName(formState.guestName) : null;
  const phoneError = touched.phone ? validatePhone(formState.phone) : null;

  const handleToggleEvent = (eventId: string) => {
    setFormState((prev) => {
      const exists = prev.selectedEventIds.includes(eventId);
      const next = exists
        ? prev.selectedEventIds.filter((id) => id !== eventId)
        : [...prev.selectedEventIds, eventId];
      return { ...prev, selectedEventIds: next };
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextNameError = validateGuestName(formState.guestName);
    const nextPhoneError = validatePhone(formState.phone);

    setTouched({ guestName: true, phone: true });
    setSubmitError(null);

    if (nextNameError) {
      setLiveAnnouncement(`Full Name: ${nextNameError}`);
      nameInputRef.current?.focus();
      return;
    }

    if (nextPhoneError) {
      setLiveAnnouncement(`Phone Number: ${nextPhoneError}`);
      phoneInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);

    const selectedNames = ALL_CEREMONIES.filter((c) =>
      formState.selectedEventIds.includes(c.id),
    ).map((c) => c.name);

    const result = await submitRsvpToGoogleSheet({
      submittedAt: new Date().toISOString(),
      guestName: formState.guestName.trim(),
      phone: formState.phone.trim(),
      attendance: formState.attendance,
      guestCount: formState.attendance === 'attending' ? formState.guestCount : 0,
      events: formState.attendance === 'attending' ? selectedNames.join(', ') : 'None',
      wishes: formState.wishes.trim(),
      source: 'https://vasu-weds-riddhi.vercel.app/',
    });

    setIsSubmitting(false);

    if (!result.synced) {
      const errorMsg =
        result.reason === 'unconfigured'
          ? 'RSVP sheet webhook is not configured (RSVP_SHEET_WEBHOOK_URL is missing).'
          : 'Could not save your RSVP to the Google Sheet right now. Please try again.';
      setSubmitError(errorMsg);
      setLiveAnnouncement(errorMsg);
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
    } catch {
      // Ignore storage quota errors gracefully
    }

    setIsSubmitted(true);
    setLiveAnnouncement(
      formState.attendance === 'attending'
        ? `Thank you, ${formState.guestName}. Your RSVP confirmation is saved.`
        : `Thank you, ${formState.guestName}. Your response has been recorded.`,
    );
  };

  const buildSummaryText = () => {
    const selectedNames = ALL_CEREMONIES.filter((c) =>
      formState.selectedEventIds.includes(c.id),
    ).map((c) => c.name);

    const lines = [
      `RSVP — ${couple.groom.firstName} & ${couple.bride.firstName} (${couple.hashtag})`,
      `Guest: ${formState.guestName}`,
      `Phone: ${formState.phone}`,
      `Status: ${formState.attendance === 'attending'
        ? `Joyfully Attending (${formState.guestCount} ${formState.guestCount === 1 ? 'guest' : 'guests'})`
        : 'Regretfully Unable to Attend'
      }`,
    ];

    if (formState.attendance === 'attending' && selectedNames.length > 0) {
      lines.push(`Events: ${selectedNames.join(', ')}`);
    }

    if (formState.wishes.trim()) {
      lines.push(`Blessings: ${formState.wishes.trim()}`);
    }

    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const nameId = `rsvp-name-${uid}`;
  const nameErrorId = `rsvp-name-err-${uid}`;
  const phoneId = `rsvp-phone-${uid}`;
  const phoneHintId = `rsvp-phone-hint-${uid}`;
  const phoneErrorId = `rsvp-phone-err-${uid}`;
  const countId = `rsvp-count-${uid}`;
  const wishesId = `rsvp-wishes-${uid}`;

  return (
    <SectionContainer
      id="family-rsvp"
      ariaLabel="Family Invitation and RSVP"
    >
      <div
        ref={scopeRef}
        className="floral-card relative overflow-hidden border border-wine-700/20 px-4 py-7 sm:px-9 sm:py-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-marigold-400/25"
        />

        <BotanicalCorner
          position="top-right"
          className="pointer-events-none absolute top-0 right-0 h-24 w-24 opacity-70 sm:h-32 sm:w-32"
        />
        <BotanicalCorner
          position="bottom-left"
          className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 opacity-70 sm:h-32 sm:w-32"
        />

        <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Family Invitation & Couple Portrait */}
          <div className="rsvp-reveal flex flex-col items-center text-center lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-3.5 py-1 text-xs font-semibold tracking-wider text-wine-800 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
              Warm Family Invitation
            </span>

            <h2
              id="rsvp-heading"
              className="mt-3 font-display text-3xl font-semibold text-wine-950 sm:text-4xl"
            >
              Join Us in Surat
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-wine-800/90">
              Together with their loving families,{' '}
              <span className="font-semibold text-wine-950">{couple.groom.firstName}</span> &amp;{' '}
              <span className="font-semibold text-wine-950">{couple.bride.firstName}</span>{' '}
              cordially invite you to grace their celebrations on{' '}
              <span className="whitespace-nowrap font-medium text-wine-950">
                {scheduleMeta.displayDates}
              </span>
              .
            </p>

            {/* Both Families Honored Side-by-Side */}
            <div className="mt-5 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-wine-700/15 bg-ivory-50/90 px-4 py-3">
                <p className="text-xs font-semibold tracking-wider text-sage-600 uppercase">
                  Pastagia Family
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-wine-950">
                  {couple.groom.parents}
                </p>
              </div>
              <div className="rounded-2xl border border-wine-700/15 bg-ivory-50/90 px-4 py-3">
                <p className="text-xs font-semibold tracking-wider text-sage-600 uppercase">
                  Rana Family
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-wine-950">
                  {couple.bride.parents}
                </p>
              </div>
            </div>

            {/* Couple Holding Hands Portrait */}
            <div className="relative mt-6 flex items-end justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(246,214,222,0.45)_0%,rgba(253,224,207,0.28)_50%,rgba(255,253,249,0)_100%)] blur-2xl"
              />
              <CoupleScene
                scene="holdingHands"
                paused={isMotionPaused}
                className="h-[220px] sm:h-[260px]"
              />
            </div>
            <div
              aria-hidden="true"
              className="mx-auto -mt-0.5 h-px w-3/4 bg-gradient-to-r from-transparent via-sage-400/55 to-transparent"
            />
          </div>

          {/* Right Column: Accessible RSVP Form or Confirmation Card */}
          <div className="rsvp-reveal lg:col-span-7">
            {isSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-sage-400/45 bg-ivory-50/95 p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-600">
                    <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-sage-600 uppercase">
                      RSVP Recorded
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-wine-950 sm:text-3xl">
                      Thank you, {formState.guestName}!
                    </h3>
                  </div>
                </div>

                <dl className="mt-5 space-y-2.5 rounded-xl bg-ivory-100/85 p-4 text-sm text-wine-900">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-medium text-wine-700">Response</dt>
                    <dd className="font-semibold">
                      {formState.attendance === 'attending'
                        ? `Joyfully Attending (${formState.guestCount} ${formState.guestCount === 1 ? 'guest' : 'guests'
                        })`
                        : 'Regretfully Unable to Attend'}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-medium text-wine-700">Contact</dt>
                    <dd>{formState.phone}</dd>
                  </div>
                  {formState.attendance === 'attending' && formState.selectedEventIds.length > 0 ? (
                    <div>
                      <dt className="font-medium text-wine-700">Celebrations Attending</dt>
                      <dd className="mt-1 flex flex-wrap gap-1.5">
                        {ALL_CEREMONIES.filter((c) =>
                          formState.selectedEventIds.includes(c.id),
                        ).map((c) => (
                          <span
                            key={c.id}
                            className="rounded-full bg-blush-100 px-2.5 py-0.5 text-xs font-medium text-wine-900"
                          >
                            {c.name}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                  {formState.wishes.trim() ? (
                    <div>
                      <dt className="font-medium text-wine-700">Wishes</dt>
                      <dd className="mt-0.5 italic text-wine-800">“{formState.wishes.trim()}”</dd>
                    </div>
                  ) : null}
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-wine-700 px-5 py-2 text-xs font-semibold text-ivory-50 shadow-sm transition-colors hover:bg-wine-800 sm:text-sm"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-4 w-4 text-marigold-300" aria-hidden="true" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-marigold-300" aria-hidden="true" />
                        <span>Copy RSVP Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-100 px-4 py-2 text-xs font-medium text-wine-900 transition-colors hover:bg-blush-50 sm:text-sm"
                  >
                    <Edit3 className="h-4 w-4 text-wine-700" aria-hidden="true" />
                    <span>Edit RSVP</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="rsvp-heading"
                className="space-y-5 rounded-2xl border border-wine-700/15 bg-ivory-50/90 p-5 sm:p-7"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-wine-950">
                    Kindly Reply (RSVP)
                  </h3>
                  <p className="mt-1 text-xs text-wine-muted">
                    Fields marked with <span aria-hidden="true">*</span> are required.
                  </p>
                </div>

                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={nameId} className="text-sm font-semibold text-wine-900">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id={nameId}
                    name="guestName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    aria-invalid={nameError ? 'true' : 'false'}
                    aria-describedby={nameError ? nameErrorId : undefined}
                    value={formState.guestName}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, guestName: e.target.value }))
                    }
                    onBlur={() => setTouched((prev) => ({ ...prev, guestName: true }))}
                    className={`min-h-[48px] rounded-xl border bg-ivory-50 px-3.5 py-2.5 text-base text-wine-950 transition-colors ${nameError
                      ? 'border-red-600 bg-red-50/60'
                      : 'border-wine-700/25 focus:border-wine-700'
                      }`}
                  />
                  {nameError ? (
                    <p
                      id={nameErrorId}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{nameError}</span>
                    </p>
                  ) : null}
                </div>

                {/* Phone / WhatsApp Number */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={phoneId} className="text-sm font-semibold text-wine-900">
                    Phone or WhatsApp Number <span aria-hidden="true">*</span>
                  </label>
                  <span id={phoneHintId} className="text-xs text-wine-muted">
                    Format: 10-digit mobile number (or with country code).
                  </span>
                  <input
                    ref={phoneInputRef}
                    id={phoneId}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    enterKeyHint="next"
                    aria-invalid={phoneError ? 'true' : 'false'}
                    aria-describedby={phoneError ? `${phoneHintId} ${phoneErrorId}` : phoneHintId}
                    value={formState.phone}
                    onChange={(e) => setFormState((prev) => ({ ...prev, phone: e.target.value }))}
                    onBlur={() => setTouched((prev) => ({ ...prev, phone: true }))}
                    className={`min-h-[48px] rounded-xl border bg-ivory-50 px-3.5 py-2.5 text-base text-wine-950 transition-colors ${phoneError
                      ? 'border-red-600 bg-red-50/60'
                      : 'border-wine-700/25 focus:border-wine-700'
                      }`}
                  />
                  {phoneError ? (
                    <p
                      id={phoneErrorId}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{phoneError}</span>
                    </p>
                  ) : null}
                </div>

                {/* Attendance Choice (Radio Group for 2 Options) */}
                <fieldset className="space-y-2">
                  <legend className="text-sm font-semibold text-wine-900">
                    Will you be joining us?
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {(
                      [
                        { value: 'attending', label: 'Joyfully Accepts' },
                        { value: 'declining', label: 'Regretfully Declines' },
                      ] as const
                    ).map((option) => {
                      const isChecked = formState.attendance === option.value;
                      const radioId = `rsvp-att-${option.value}-${uid}`;
                      return (
                        <label
                          key={option.value}
                          htmlFor={radioId}
                          className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${isChecked
                            ? 'border-wine-700 bg-blush-50 text-wine-950'
                            : 'border-wine-700/20 bg-ivory-100/60 text-wine-800 hover:bg-blush-50/50'
                            }`}
                        >
                          <input
                            id={radioId}
                            type="radio"
                            name="attendance"
                            value={option.value}
                            checked={isChecked}
                            onChange={() =>
                              setFormState((prev) => ({ ...prev, attendance: option.value }))
                            }
                            className="h-4 w-4 accent-wine-700"
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {formState.attendance === 'attending' ? (
                  <>
                    {/* Number of Guests */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={countId} className="text-sm font-semibold text-wine-900">
                        Number of Guests
                      </label>
                      <div className="flex items-center gap-3">
                        <Users className="h-4 w-4 text-wine-700" aria-hidden="true" />
                        <select
                          id={countId}
                          name="guestCount"
                          value={formState.guestCount}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              guestCount: Number(e.target.value),
                            }))
                          }
                          className="min-h-[48px] w-full max-w-[180px] rounded-xl border border-wine-700/25 bg-ivory-50 px-3 py-2 text-base text-wine-950 focus:border-wine-700"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Celebrations Attending Checkboxes */}
                    <fieldset className="space-y-2">
                      <legend className="text-sm font-semibold text-wine-900">
                        Celebrations You Plan to Attend
                      </legend>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {ALL_CEREMONIES.map((ev) => {
                          const checked = formState.selectedEventIds.includes(ev.id);
                          const cbId = `rsvp-ev-${ev.id}-${uid}`;
                          return (
                            <label
                              key={ev.id}
                              htmlFor={cbId}
                              className={`flex min-h-[48px] cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs transition-colors ${checked
                                ? 'border-sage-500/60 bg-sage-100/60 text-wine-950'
                                : 'border-wine-700/15 bg-ivory-100/60 text-wine-800 hover:bg-ivory-50'
                                }`}
                            >
                              <input
                                id={cbId}
                                type="checkbox"
                                name="events"
                                value={ev.id}
                                checked={checked}
                                onChange={() => handleToggleEvent(ev.id)}
                                className="mt-0.5 h-4 w-4 shrink-0 accent-wine-700"
                              />
                              <span>
                                <span className="block font-semibold">{ev.name}</span>
                                <span className="text-xs text-sage-600">
                                  Day {ev.day} · {ev.timeLabel}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </>
                ) : null}

                {/* Warm Wishes */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={wishesId} className="text-sm font-semibold text-wine-900">
                    Blessings or Message for Vasu &amp; Riddhi (Optional)
                  </label>
                  <textarea
                    id={wishesId}
                    name="wishes"
                    rows={3}
                    value={formState.wishes}
                    onChange={(e) => setFormState((prev) => ({ ...prev, wishes: e.target.value }))}
                    className="min-h-[88px] rounded-xl border border-wine-700/25 bg-ivory-50 px-3.5 py-2.5 text-base text-wine-950 focus:border-wine-700"
                  />
                </div>

                {submitError ? (
                  <p
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-marigold-400/70 bg-wine-700 px-6 py-3 text-sm font-semibold tracking-wide text-ivory-50 shadow-card transition-colors hover:bg-wine-800 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin text-marigold-300"
                        aria-hidden="true"
                      />
                      <span>Saving RSVP...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-marigold-300" aria-hidden="true" />
                      <span>Confirm RSVP</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Polite Screen-Reader Validation & Status Live Region */}
        <p aria-live="polite" className="sr-only">
          {liveAnnouncement}
        </p>
      </div>
    </SectionContainer>
  );
}
