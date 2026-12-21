import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useReveal } from '@/hooks/useReveal';
import { trpc } from '@/providers/trpc';
import { CONTACT } from '@/const';
import { cn } from '@/lib/utils';
import {
  Home,
  Building2,
  LandPlot,
  Briefcase,
  MapPin,
  Wallet,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Mail,
  Phone,
  User,
  Loader2,
  AlertCircle,
  BedDouble,
  Ruler,
  RotateCcw,
} from 'lucide-react';

/* ─── Step 1 options ───────────────────────────────── */
const PURPOSE_OPTIONS = [
  { id: 'buy-home',   icon: Home,      label: 'Buy a Home',       sub: 'Residential homes & villas' },
  { id: 'rent-home',  icon: Building2, label: 'Rent a Property',  sub: 'Flexible rental listings' },
  { id: 'land',       icon: LandPlot,  label: 'Invest in Land',   sub: 'Titled land & acreage' },
  { id: 'commercial', icon: Briefcase, label: 'Commercial Space', sub: 'Offices & warehouses' },
];

/* ─── Step 2 options ───────────────────────────────── */
const LOCATION_OPTIONS = [
  { id: 'enu', label: 'Enugu State', state: 'Enugu', keyword: 'enugu' },
  { id: 'aba', label: 'Abuja',       state: 'FCT',   keyword: 'abuja' },
  { id: 'lag', label: 'Lagos',       state: 'Lagos', keyword: 'lagos' },
  { id: 'del', label: 'Delta State', state: 'Delta', keyword: 'delta' },
];

/* ─── Step 3 options ───────────────────────────────── */
const BUDGET_OPTIONS = [
  { id: 'u50',    label: 'Under ₦50M',   sub: 'Starter & value picks' },
  { id: '50-200', label: '₦50M – ₦200M', sub: 'Mid-range residential' },
  { id: 'ab200',  label: 'Above ₦200M',  sub: 'Large residential & commercial' },
];

const TOTAL_STEPS = 4;
const STEP_LABELS = ['Purpose', 'Location', 'Budget', 'Contact'];

type Answers = {
  purpose: string;
  location: string;
  budget: string;
  fullName: string;
  phone: string;
  email: string;
};

type MatchProperty = {
  id: number;
  slug: string;
  title: string;
  city: string;
  state: string;
  fullAddress: string;
  price: string | number;
  propertyType: string;
  listingStatus: string;
  mainImage: string;
  bedrooms?: number | null;
  propertySize?: number | null;
  landSize?: number | null;
  featured?: number | null;
};

const formatPrice = (price: string | number) => {
  const num = typeof price === 'string' ? parseFloat(price) : price;
  if (Number.isNaN(num)) return String(price);
  if (num >= 1_000_000_000) return `₦${(num / 1_000_000_000).toFixed(1)}B`;
  if (num >= 1_000_000) return `₦${(num / 1_000_000).toFixed(0)}M`;
  return `₦${num.toLocaleString()}`;
};

const formatStatus = (status: string) =>
  status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const formatSize = (p: MatchProperty) => {
  if (p.landSize) return `${p.landSize} sqm`;
  if (p.propertySize) return `${p.propertySize} sqm`;
  return null;
};

function matchesPurpose(p: MatchProperty, purpose: string): boolean {
  if (!purpose) return true;
  if (purpose === 'Buy a Home') {
    return p.listingStatus === 'for_sale' && ['duplex', 'apartment', 'villa'].includes(p.propertyType);
  }
  if (purpose === 'Rent a Property') {
    return p.listingStatus === 'for_rent';
  }
  if (purpose === 'Invest in Land') {
    return p.propertyType === 'land';
  }
  if (purpose === 'Commercial Space') {
    return ['commercial_property', 'office_space', 'warehouse'].includes(p.propertyType);
  }
  return true;
}

function matchesLocation(p: MatchProperty, location: string): boolean {
  if (!location) return true;
  const opt = LOCATION_OPTIONS.find(o => o.label === location);
  const needle = (opt?.keyword ?? location).toLowerCase();
  const haystack = `${p.city} ${p.state} ${p.fullAddress}`.toLowerCase();
  return haystack.includes(needle);
}

function matchesBudget(p: MatchProperty, budget: string): boolean {
  if (!budget) return true;
  const price = Number(p.price);
  if (Number.isNaN(price)) return false;
  if (budget === 'Under ₦50M') return price <= 50_000_000;
  if (budget === '₦50M – ₦200M') return price >= 50_000_000 && price <= 200_000_000;
  if (budget === 'Above ₦200M') return price > 200_000_000;
  return true;
}

function computeMatches(items: MatchProperty[], answers: Answers) {
  const active = items.filter(p => p.listingStatus !== 'sold' && p.listingStatus !== 'rented');
  const pool = active.length > 0 ? active : items;

  const scored = pool
    .map(p => {
      const okPurpose = matchesPurpose(p, answers.purpose);
      const okLocation = matchesLocation(p, answers.location);
      const okBudget = matchesBudget(p, answers.budget);
      const score =
        (answers.purpose && okPurpose ? 3 : 0) +
        (answers.location && okLocation ? 3 : 0) +
        (answers.budget && okBudget ? 2 : 0) +
        ((p.featured ?? 0) > 0 ? 0.5 : 0);
      const isExact = okPurpose && okLocation && okBudget;
      return { property: p, score, isExact };
    })
    .sort((a, b) => b.score - a.score);

  const exactMatches = scored.filter(s => s.isExact).map(s => s.property);
  const displayMatches = exactMatches.length > 0
    ? exactMatches.slice(0, 4)
    : scored.slice(0, 3).map(s => s.property);

  return { exactMatches, displayMatches };
}

function buildProjectsUrl(answers: Answers): string {
  const params = new URLSearchParams();
  if (answers.location) {
    const opt = LOCATION_OPTIONS.find(o => o.label === answers.location);
    params.set('location', opt ? opt.state : answers.location);
  }
  if (answers.purpose === 'Rent a Property') {
    params.set('status', 'for_rent');
  } else if (answers.purpose === 'Buy a Home') {
    params.set('status', 'for_sale');
  } else if (answers.purpose === 'Invest in Land') {
    params.set('type', 'land');
  } else if (answers.purpose === 'Commercial Space') {
    params.set('type', 'commercial_property');
  }
  if (answers.budget === 'Under ₦50M') params.set('price', '50000000');
  else if (answers.budget === '₦50M – ₦200M') params.set('price', '150000000');
  else if (answers.budget === 'Above ₦200M') params.set('price', '250000000');
  const qs = params.toString();
  return qs ? `/projects?${qs}` : '/projects';
}

const INITIAL_ANSWERS: Answers = {
  purpose: '',
  location: '',
  budget: '',
  fullName: '',
  phone: '',
  email: '',
};

export function PropertyMatchmaker() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>(INITIAL_ANSWERS);
  const [submitted, setSubmitted] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);
  const [saveWarning, setSaveWarning] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const revealRef = useReveal();

  const createEnquiry = trpc.enquiry.create.useMutation();
  const { data: propertiesData, isLoading: propertiesLoading } = trpc.property.list.useQuery();

  const { exactMatches, displayMatches } = useMemo(
    () => computeMatches((propertiesData?.items ?? []) as MatchProperty[], answers),
    [propertiesData?.items, answers]
  );

  const projectsQueryUrl = useMemo(() => buildProjectsUrl(answers), [answers]);

  const progress = ((step - 1) / (TOTAL_STEPS - 1)) * 100;

  const handleSelect = (key: keyof Answers, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
    setTimeout(() => setStep(s => Math.min(s + 1, TOTAL_STEPS)), 220);
  };

  const buildLeadMessage = () => {
    const matchedTitles = displayMatches.length > 0
      ? displayMatches.map(p => p.title).join(', ')
      : 'None available yet (source off-market)';
    return (
      `[Property Matchmaker Lead]\n` +
      `• Looking to: ${answers.purpose || 'General Property Inquiry'}\n` +
      `• Preferred Location: ${answers.location || 'Flexible'}\n` +
      `• Budget Range: ${answers.budget || 'Flexible'}\n` +
      `• Matched Listings: ${matchedTitles}\n` +
      `• Client Name: ${answers.fullName.trim()}\n` +
      `• Phone/WhatsApp: ${answers.phone.trim()}\n` +
      `• Email Address: ${answers.email.trim()}`
    );
  };

  const saveLead = async () => {
    await createEnquiry.mutateAsync({
      fullName: answers.fullName.trim(),
      email: answers.email.trim(),
      phone: answers.phone.trim(),
      whatsapp: answers.phone.trim(),
      interestedPropertyId: displayMatches[0]?.id,
      budgetRange: answers.budget || undefined,
      preferredLocation: answers.location || undefined,
      message: buildLeadMessage(),
    });
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const phoneDigits = answers.phone.replace(/\D/g, '');
    const emailTrimmed = answers.email.trim();
    if (!answers.fullName.trim() || !answers.phone.trim() || !emailTrimmed) {
      setError('Please fill in your name, phone/WhatsApp, and email address.');
      return;
    }
    if (!/^[+\d\s\-()]{7,20}$/.test(answers.phone.trim()) || phoneDigits.length < 7) {
      setError('Please enter a valid WhatsApp or phone number (at least 7 digits).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSaveWarning(null);

    try {
      await saveLead();
      setLeadSaved(true);
      setSubmitted(true);
    } catch {
      setLeadSaved(false);
      setSaveWarning(
        'Could not save to server right now — you can still view your matches below and send your request directly on WhatsApp or Email.'
      );
      setSubmitted(true);
    }
  };

  const handleRetrySave = async () => {
    setSaveWarning(null);
    try {
      await saveLead();
      setLeadSaved(true);
    } catch {
      setSaveWarning(
        'Could not save to server right now — you can still send your request directly on WhatsApp or Email.'
      );
    }
  };

  const handleStartOver = () => {
    setAnswers(INITIAL_ANSWERS);
    setStep(1);
    setSubmitted(false);
    setLeadSaved(false);
    setSaveWarning(null);
    setError(null);
  };

  const matchedSummary = displayMatches.length > 0
    ? `\n*Matched:* ${displayMatches.map(p => p.title).join(', ')}`
    : '';

  const waMsg = encodeURIComponent(
    `*NEW PROPERTY MATCHMAKER INQUIRY*\n` +
    `Client: ${answers.fullName.trim() || 'Client'}\n` +
    `Phone/WhatsApp: ${answers.phone.trim() || 'Provided'}\n` +
    `Email: ${answers.email.trim() || 'Provided'}\n` +
    `Looking to: ${answers.purpose || 'General Property'}\n` +
    `Location: ${answers.location || 'Flexible'}\n` +
    `Budget: ${answers.budget || 'Flexible'}` +
    `${matchedSummary}\n` +
    `Sent via Mcdavidson Technologies Matchmaker`
  );
  const whatsappUrl = `https://wa.me/234${CONTACT.matchmakerWhatsapp}?text=${waMsg}`;

  const emailSubject = encodeURIComponent(`[New Lead] Property Matchmaker - ${answers.fullName.trim() || 'Client'}`);
  const emailBody = encodeURIComponent(
    `New Property Matchmaker Lead received:\n\n` +
    `Client Name: ${answers.fullName.trim()}\n` +
    `Phone / WhatsApp: ${answers.phone.trim()}\n` +
    `Email: ${answers.email.trim()}\n\n` +
    `Property Purpose: ${answers.purpose || 'Flexible'}\n` +
    `Preferred Location: ${answers.location || 'Flexible'}\n` +
    `Budget Range: ${answers.budget || 'Flexible'}\n` +
    (displayMatches.length > 0 ? `Matched Properties: ${displayMatches.map(p => p.title).join(', ')}\n\n` : '\n') +
    `Status: ${leadSaved ? 'Saved to CMS Leads Dashboard' : 'Sent directly via client email'}`
  );
  const mailtoUrl = `mailto:${CONTACT.email}?subject=${emailSubject}&body=${emailBody}`;

  const canSubmit =
    !createEnquiry.isPending &&
    Boolean(answers.fullName.trim() && answers.phone.trim() && answers.email.trim());

  return (
    <section
      ref={revealRef}
      id="property-matchmaker"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#080D16] border-y border-white/10"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="eyebrow-dark mb-4">Property Matchmaker</p>

        <h2 className="text-white mb-4">
          Find the right property <span className="text-[#C5A355]">in 60 seconds</span>
        </h2>
        <p className="text-white/75 text-base mb-10 max-w-[55ch] mx-auto leading-relaxed">
          Answer three quick questions to receive verified property options that match your location and budget.
        </p>

        {/* ─── Progress Track ──────────────────────────── */}
        {!submitted && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3 gap-2">
              {STEP_LABELS.map((label, i) => {
                const stepNum = i + 1;
                const isCompleted = step > stepNum;
                const isCurrent = step === stepNum;
                const canJump = isCompleted || isCurrent;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={!canJump}
                    onClick={() => {
                      if (canJump) setStep(stepNum);
                    }}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`Step ${stepNum}: ${label}`}
                    className={cn(
                      'flex flex-col items-center gap-1.5 flex-1 min-h-[44px] min-w-[44px] py-1 bg-transparent border-none',
                      canJump ? 'cursor-pointer' : 'cursor-default'
                    )}
                  >
                    <span
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold tabular-nums transition-colors duration-200',
                        isCompleted
                          ? 'bg-[#C5A355]/25 text-[#E5C57B]'
                          : isCurrent
                            ? 'bg-[#C5A355] text-[#080D16]'
                            : 'bg-white/10 text-white/60'
                      )}
                    >
                      {isCompleted ? '✓' : stepNum}
                    </span>
                    <span
                      className={cn(
                        'text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors hidden sm:block',
                        isCurrent ? 'text-[#C5A355]' : isCompleted ? 'text-white/80' : 'text-white/60'
                      )}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
            {/* Progress bar */}
            <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300 ease-out bg-[#C5A355]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* ─── Card ───────────────────────────────────── */}
        <div className="rounded-xl p-5 sm:p-8 md:p-10 text-left bg-[#0F1722] border border-[#C5A355]/25">
          {/* Step 1: Purpose */}
          {step === 1 && !submitted && (
            <div key="step1" className="animate-slide-up-fade">
              <StepHeading>What are you looking for?</StepHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {PURPOSE_OPTIONS.map(({ id, icon: Icon, label, sub }) => (
                  <button
                    key={id}
                    id={`pm-purpose-${id}`}
                    type="button"
                    onClick={() => handleSelect('purpose', label)}
                    className={cn(
                      'group relative flex flex-row sm:flex-col items-center text-left sm:text-center gap-3.5 sm:gap-3 rounded-xl p-4 sm:p-6 border transition-colors duration-200 cursor-pointer w-full min-h-[44px]',
                      'hover:border-[#C5A355]/60 hover:bg-white/8',
                      answers.purpose === label
                        ? 'border-[#C5A355]/60 bg-white/8'
                        : 'border-white/10 bg-white/[0.03]'
                    )}
                  >
                    <div
                      className={cn(
                        'w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200',
                        answers.purpose === label ? 'bg-[#C5A355]/20' : 'bg-white/8'
                      )}
                    >
                      <Icon
                        className={cn(
                          'w-5 h-5 sm:w-6 sm:h-6',
                          answers.purpose === label ? 'text-[#E5C57B]' : 'text-white/75'
                        )}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-white">{label}</p>
                      <p className="text-xs text-white/65 mt-0.5">{sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && !submitted && (
            <div key="step2" className="animate-slide-up-fade">
              <StepHeading>Where would you like to buy or rent?</StepHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {LOCATION_OPTIONS.map(({ id, label, state }) => (
                  <button
                    key={id}
                    id={`pm-location-${id}`}
                    type="button"
                    onClick={() => handleSelect('location', label)}
                    className={cn(
                      'relative flex flex-col items-start gap-1 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 border transition-colors duration-200 cursor-pointer text-left w-full min-h-[44px]',
                      'hover:border-[#C5A355]/60 hover:bg-white/8',
                      answers.location === label
                        ? 'border-[#C5A355]/60 bg-white/8'
                        : 'border-white/10 bg-white/[0.03]'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin
                        className={cn(
                          'w-4 h-4 shrink-0',
                          answers.location === label ? 'text-[#E5C57B]' : 'text-white/65'
                        )}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <p className={cn('text-sm font-semibold', answers.location === label ? 'text-white' : 'text-white/90')}>
                        {label}
                      </p>
                    </div>
                    <p className="text-xs text-white/65 pl-6">{state}</p>
                  </button>
                ))}
              </div>
              <BackButton onClick={() => setStep(1)} />
            </div>
          )}

          {/* Step 3: Budget */}
          {step === 3 && !submitted && (
            <div key="step3" className="animate-slide-up-fade">
              <StepHeading>What is your budget range?</StepHeading>
              <div className="flex flex-col gap-3 sm:gap-4">
                {BUDGET_OPTIONS.map(({ id, label, sub }) => (
                  <button
                    key={id}
                    id={`pm-budget-${id}`}
                    type="button"
                    onClick={() => handleSelect('budget', label)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 sm:px-6 py-4 border transition-colors duration-200 cursor-pointer group w-full min-h-[44px]',
                      'hover:border-[#C5A355]/60 hover:bg-white/8',
                      answers.budget === label
                        ? 'border-[#C5A355]/60 bg-white/8'
                        : 'border-white/10 bg-white/[0.03]'
                    )}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <Wallet
                        className={cn(
                          'w-5 h-5 shrink-0',
                          answers.budget === label ? 'text-[#E5C57B]' : 'text-white/65 group-hover:text-[#E5C57B]'
                        )}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div className="text-left">
                        <p className="text-sm sm:text-base font-semibold text-white">{label}</p>
                        <p className="text-xs text-white/65 mt-0.5">{sub}</p>
                      </div>
                    </div>
                    <ArrowRight
                      className={cn(
                        'w-4 h-4 sm:w-5 sm:h-5 transition-transform',
                        answers.budget === label ? 'text-[#E5C57B] translate-x-1' : 'text-white/50 group-hover:text-white group-hover:translate-x-1'
                      )}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
              <BackButton onClick={() => setStep(2)} />
            </div>
          )}

          {/* Step 4: Contact Information */}
          {step === 4 && !submitted && (
            <form onSubmit={handleSubmit} key="step4" className="animate-slide-up-fade">
              <StepHeading>Where should we send your matches?</StepHeading>
              <p className="text-white/70 text-sm mb-4 -mt-3">
                Enter your details below to reveal matching properties and connect with our team.
              </p>

              {/* Live Match Count Preview */}
              {!propertiesLoading && (propertiesData?.items?.length ?? 0) > 0 && (
                <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#C5A355]/15 border border-[#C5A355]/30 text-xs font-semibold text-[#E5C57B]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {exactMatches.length > 0
                      ? `${exactMatches.length} verified ${exactMatches.length === 1 ? 'property matches' : 'properties match'} your criteria`
                      : `${displayMatches.length} closest verified listings ready to view`}
                  </span>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 p-3.5 mb-5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs sm:text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-col gap-3.5 max-w-md mx-auto">
                {/* Full Name */}
                <div className="relative">
                  <User className="w-4 h-4 text-[#C5A355] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    id="pm-name-input"
                    type="text"
                    required
                    autoComplete="name"
                    aria-label="Your Full Name"
                    placeholder="Your Full Name *"
                    className="w-full min-h-[48px] rounded-lg pl-11 pr-4 py-3 text-white placeholder:text-white/60 outline-none text-base border border-white/20 focus:border-[#C5A355] focus:ring-1 focus:ring-[#C5A355] transition-colors bg-white/8"
                    value={answers.fullName}
                    onChange={e => setAnswers(prev => ({ ...prev, fullName: e.target.value }))}
                  />
                </div>

                {/* WhatsApp / Phone */}
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#C5A355] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    id="pm-phone-input"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[+\d\s\-()]{7,20}"
                    title="Enter a valid phone number (7 to 20 digits)"
                    aria-label="WhatsApp or Phone Number"
                    placeholder="WhatsApp / Phone Number *"
                    className="w-full min-h-[48px] rounded-lg pl-11 pr-4 py-3 text-white placeholder:text-white/60 outline-none text-base border border-white/20 focus:border-[#C5A355] focus:ring-1 focus:ring-[#C5A355] transition-colors bg-white/8"
                    value={answers.phone}
                    onChange={e => setAnswers(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#C5A355] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    id="pm-email-input"
                    type="email"
                    required
                    autoComplete="email"
                    aria-label="Email Address"
                    placeholder="Email Address *"
                    className="w-full min-h-[48px] rounded-lg pl-11 pr-4 py-3 text-white placeholder:text-white/60 outline-none text-base border border-white/20 focus:border-[#C5A355] focus:ring-1 focus:ring-[#C5A355] transition-colors bg-white/8"
                    value={answers.email}
                    onChange={e => setAnswers(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <button
                  id="pm-submit-btn"
                  type="submit"
                  disabled={!canSubmit}
                  className={cn(
                    'w-full rounded-lg min-h-[48px] py-3.5 font-semibold text-sm tracking-[0.04em] uppercase transition-colors duration-200 mt-2 flex items-center justify-center gap-2 active:scale-[0.97]',
                    canSubmit
                      ? 'text-[#080D16] bg-[#C5A355] hover:bg-[#d4b263] cursor-pointer'
                      : 'opacity-45 cursor-not-allowed text-white/70 bg-white/10 border border-white/10'
                  )}
                >
                  {createEnquiry.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Finding Your Matches...
                    </>
                  ) : (
                    'See My Matches →'
                  )}
                </button>
              </div>
              <p className="mt-4 text-center text-xs text-white/65">
                By submitting, you agree to our{' '}
                <Link to="/privacy" className="text-[#E5C57B] underline hover:text-white">Privacy Policy</Link>
                {' '}and{' '}
                <Link to="/terms" className="text-[#E5C57B] underline hover:text-white">Terms of Service</Link>.
              </p>
              <BackButton onClick={() => setStep(3)} />
            </form>
          )}

          {/* ─── Matched Properties Results View ──────── */}
          {submitted && (
            <div key="success" className="animate-slide-up-fade space-y-6">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7 text-green-400" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {exactMatches.length > 0 ? 'Your Matched Properties' : 'Closest Verified Listings'}
                </h3>
                <p className="text-white/70 text-sm max-w-lg mx-auto leading-relaxed">
                  {leadSaved
                    ? 'Your enquiry has been saved for our team. Browse your matched listings below or message us directly on WhatsApp.'
                    : 'Browse your matched listings below and send your request directly on WhatsApp or Email.'}
                </p>
                {exactMatches.length === 0 && displayMatches.length > 0 && (
                  <p className="text-xs text-[#E5C57B]">
                    No exact match in our current online catalog — here are the closest verified options while our team checks off-market listings.
                  </p>
                )}
              </div>

              {/* Save warning + Retry */}
              {saveWarning && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-100 text-xs sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
                    <span>{saveWarning}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRetrySave}
                    disabled={createEnquiry.isPending}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.04em] bg-amber-400 text-[#080D16] hover:bg-amber-300 transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    {createEnquiry.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
                    Retry Saving
                  </button>
                </div>
              )}

              {/* Summary pills */}
              <div className="flex flex-wrap gap-2 justify-center">
                {[answers.purpose, answers.location, answers.budget]
                  .filter(Boolean)
                  .map((label, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-[#C5A355]/15 border border-[#C5A355]/30 text-[#E5C57B]"
                    >
                      {label}
                    </span>
                  ))}
              </div>

              {/* Matched Property Cards */}
              {displayMatches.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {displayMatches.map(p => (
                    <article
                      key={p.id}
                      className="rounded-xl overflow-hidden bg-[#080D16] border border-white/10 flex flex-col"
                    >
                      <div className="relative aspect-[16/10] w-full bg-neutral-900 overflow-hidden">
                        <img
                          src={p.mainImage}
                          alt={p.title}
                          width={480}
                          height={300}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = '/images/hero-bg.webp';
                          }}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#080D16]/85 text-[#E5C57B] border border-[#C5A355]/30">
                          {formatStatus(p.listingStatus)}
                        </span>
                      </div>
                      <div className="p-4 flex flex-col flex-1 gap-2.5">
                        <p className="flex items-center gap-1.5 text-xs text-white/65">
                          <MapPin className="w-3.5 h-3.5 text-[#C5A355] shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {p.city.toLowerCase() === p.state.toLowerCase()
                              ? `${p.city} State`
                              : `${p.city}, ${p.state}`}
                          </span>
                        </p>
                        <h4 className="text-sm sm:text-base font-bold text-white line-clamp-1">
                          {p.title}
                        </h4>
                        <div className="flex items-center justify-between gap-2 text-xs text-white/70">
                          <span className="text-base font-bold text-[#E5C57B] tabular-nums">
                            {formatPrice(p.price)}
                          </span>
                          <div className="flex items-center gap-2.5">
                            {(p.bedrooms ?? 0) > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <BedDouble className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
                                {p.bedrooms}
                              </span>
                            )}
                            {formatSize(p) && (
                              <span className="inline-flex items-center gap-1">
                                <Ruler className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
                                {formatSize(p)}
                              </span>
                            )}
                          </div>
                        </div>
                        <Link
                          to={`/projects/${p.slug}`}
                          className="mt-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.04em] bg-white/10 hover:bg-[#C5A355] text-white hover:text-[#080D16] no-underline transition-colors"
                        >
                          View Details
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 text-center text-sm text-white/70">
                  Our online catalog is currently refreshing. Message us on WhatsApp or Email below and our team will send matching options directly.
                </div>
              )}

              {/* Primary Direct Actions */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="pm-whatsapp-instant"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg font-semibold text-xs sm:text-sm tracking-[0.04em] uppercase no-underline text-white bg-[#16a34a] hover:bg-[#15803d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  Message on WhatsApp
                </a>

                <a
                  href={mailtoUrl}
                  id="pm-email-instant"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-lg font-semibold text-xs tracking-[0.04em] uppercase no-underline text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Send via Email
                </a>

                <Link
                  to={projectsQueryUrl}
                  id="pm-browse-projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-lg font-semibold text-xs tracking-[0.04em] uppercase no-underline text-[#080D16] bg-[#C5A355] hover:bg-[#d4b263] transition-colors"
                >
                  Browse All in Projects
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="text-center pt-1">
                <button
                  type="button"
                  id="pm-start-over"
                  onClick={handleStartOver}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-white/70 hover:text-white bg-transparent border-none cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Start Over
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StepHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xl md:text-2xl font-bold text-white mb-6 tracking-tight">
      {children}
    </h3>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      type="button"
      className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-2 text-xs text-white/65 hover:text-white transition-colors uppercase tracking-[0.08em] cursor-pointer bg-transparent border-none"
    >
      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back
    </button>
  );
}
