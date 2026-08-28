import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { CONTACT } from '@/const';
import {
  Home, Building2, LandPlot, Briefcase,
  MapPin, Wallet, ArrowRight, ArrowLeft,
  CheckCircle2, MessageCircle, Sparkles,
} from 'lucide-react';

/* ─── Step 1 options ───────────────────────────────── */
const PURPOSE_OPTIONS = [
  { id: 'buy-home',   icon: Home,      label: 'Buy a Home',        sub: 'Luxury residential properties' },
  { id: 'rent-home',  icon: Building2, label: 'Rent a Property',   sub: 'Flexible rental listings' },
  { id: 'land',       icon: LandPlot,  label: 'Invest in Land',    sub: 'Prime land acreage' },
  { id: 'commercial', icon: Briefcase, label: 'Commercial Space',  sub: 'Offices & warehouses' },
];

/* ─── Step 2 options ───────────────────────────────── */
const LOCATION_OPTIONS = [
  { id: 'enu', label: 'Enugu State',        state: 'Enugu' },
  { id: 'aba', label: 'Abuja',                state: 'FCT' },
  { id: 'lag', label: 'Lagos',                state: 'Lagos' },
  { id: 'del', label: 'Delta State',          state: 'Delta' },
];

/* ─── Step 3 options ───────────────────────────────── */
const BUDGET_OPTIONS = [
  { id: 'u50',   label: 'Under ₦50M',      sub: 'Starter & value picks' },
  { id: '50-200',label: '₦50M – ₦200M',   sub: 'Premium mid-range' },
  { id: 'ab200', label: 'Above ₦200M',     sub: 'Luxury flagship' },
];

const TOTAL_STEPS = 4;

const STEP_LABELS = ['Purpose', 'Location', 'Budget', 'Contact'];

type Answers = {
  purpose: string;
  location: string;
  budget: string;
  contact: string;
};

export function PropertyMatchmaker() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>({ purpose: '', location: '', budget: '', contact: '' });
  const [submitted, setSubmitted] = useState(false);
  const revealRef = useReveal('up');

  const progress = ((step - 1) / (TOTAL_STEPS - 1)) * 100;

  const handleSelect = (key: keyof Answers, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
    setTimeout(() => setStep(s => Math.min(s + 1, TOTAL_STEPS)), 280);
  };

  const handleSubmit = () => {
    if (!answers.contact.trim()) return;
    setSubmitted(true);
  };

  const whatsappMsg = encodeURIComponent(
    `Hello! I used the Property Matchmaker and I'm looking for:\n- Purpose: ${answers.purpose}\n- Location: ${answers.location}\n- Budget: ${answers.budget}\n- Contact: ${answers.contact}`
  );
  const whatsappUrl = `https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=${whatsappMsg}`;

  return (
    <section
      ref={revealRef}
      className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, hsl(220 47% 6%) 0%, hsl(220 40% 10%) 55%, hsl(220 30% 8%) 100%)',
      }}
    >
      {/* Ambient glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, hsl(38 65% 52% / 0.35) 0%, transparent 70%)' }} />
        <div className="absolute -bottom-20 right-0 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, hsl(221 83% 53% / 0.3) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-semibold tracking-widest uppercase"
          style={{
            background: 'rgba(197,163,85,0.12)',
            border: '1px solid rgba(197,163,85,0.3)',
            color: 'hsl(38 65% 65%)',
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Property Matchmaker
        </div>

        <h2 className="text-[clamp(30px,5vw,54px)] font-bold text-white mb-4 tracking-[-0.04em] leading-[1.08]">
          Find your perfect property<br />
          <span style={{
            background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>in 60 seconds</span>
        </h2>
        <p className="text-white/50 text-base mb-12 max-w-lg mx-auto leading-relaxed">
          Answer 3 quick questions and get a curated shortlist of verified properties sent directly to you.
        </p>

        {/* ─── Progress Track ──────────────────────────── */}
        {!submitted && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-3 gap-2">
              {STEP_LABELS.map((label, i) => {
                const stepNum = i + 1;
                const isCompleted = step > stepNum;
                const isCurrent = step === stepNum;
                return (
                  <div key={label} className="flex flex-col items-center gap-1 flex-1">
                    <div className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-400',
                      isCompleted
                        ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white border-amber-200/80 scale-110 shadow-[0_0_18px_rgba(245,158,11,0.28)]'
                        : isCurrent
                          ? 'bg-primary text-white border-amber-200/70 scale-110 shadow-lg shadow-primary/40'
                          : 'bg-white/8 text-white/30 border-white/20'
                    )}>
                      {isCompleted ? '✓' : stepNum}
                    </div>
                    <span className={cn(
                      'text-[10px] tracking-wider uppercase transition-colors hidden sm:block',
                      isCurrent ? 'text-white/80' : isCompleted ? 'text-amber-400/70' : 'text-white/25'
                    )}>{label}</span>
                  </div>
                );
              })}
            </div>
            {/* Progress bar */}
            <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, hsl(221 83% 53%), hsl(38 65% 52%))',
                }}
              />
            </div>
          </div>
        )}

        {/* ─── Card ───────────────────────────────────── */}
        <div
          className="rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 text-left"
          style={{
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Step 1: Purpose */}
          {step === 1 && !submitted && (
            <div key="step1" className="animate-slide-up-fade">
              <StepHeading>What are you looking for?</StepHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {PURPOSE_OPTIONS.map(({ id, icon: Icon, label, sub }) => (
                  <button
                    key={id}
                    id={`pm-purpose-${id}`}
                    onClick={() => handleSelect('purpose', label)}
                    className={cn(
                      'group relative flex flex-row sm:flex-col items-center text-left sm:text-center gap-3.5 sm:gap-3 rounded-xl sm:rounded-2xl p-4 sm:p-6 border transition-all duration-250 cursor-pointer w-full',
                      'hover:border-amber-400/60 hover:bg-white/8',
                      answers.purpose === label
                        ? 'border-amber-400/60 bg-white/8'
                        : 'border-white/10 bg-white/3'
                    )}
                  >
                    <div className={cn(
                      'w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 transition-all duration-250',
                      'group-hover:bg-amber-400/15 group-hover:scale-110',
                      answers.purpose === label ? 'bg-amber-400/15' : 'bg-white/8'
                    )}>
                      <Icon className={cn(
                        'w-5 h-5 sm:w-6 sm:h-6 transition-colors',
                        answers.purpose === label ? 'text-amber-400' : 'text-white/60 group-hover:text-amber-300'
                      )} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className={cn('text-sm font-semibold', answers.purpose === label ? 'text-white' : 'text-white/80')}>{label}</p>
                      <p className="text-xs text-white/35 mt-0.5">{sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && !submitted && (
            <div key="step2" className="animate-slide-up-fade">
              <StepHeading>Which location interests you?</StepHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
                {LOCATION_OPTIONS.map(({ id, label, state }) => (
                  <button
                    key={id}
                    id={`pm-location-${id}`}
                    onClick={() => handleSelect('location', `${label}, ${state}`)}
                    className={cn(
                      'relative flex flex-col items-start gap-1 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 border transition-all duration-250 cursor-pointer text-left w-full',
                      'hover:border-amber-400/50 hover:bg-white/8',
                      answers.location.startsWith(label)
                        ? 'border-amber-400/50 bg-white/8'
                        : 'border-white/10 bg-white/3'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className={cn(
                        'w-4 h-4 shrink-0',
                        answers.location.startsWith(label) ? 'text-amber-400' : 'text-white/40'
                      )} strokeWidth={1.5} />
                      <p className={cn('text-sm font-semibold', answers.location.startsWith(label) ? 'text-white' : 'text-white/75')}>{label}</p>
                    </div>
                    <p className="text-xs text-white/35 pl-6">{state}</p>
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
                    onClick={() => handleSelect('budget', label)}
                    className={cn(
                      'flex items-center justify-between rounded-xl sm:rounded-2xl px-4 sm:px-7 py-3.5 sm:py-5 border transition-all duration-250 cursor-pointer group w-full',
                      'hover:border-amber-400/50 hover:bg-white/8',
                      answers.budget === label
                        ? 'border-amber-400/50 bg-white/8'
                        : 'border-white/10 bg-white/3'
                    )}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <Wallet className={cn(
                        'w-5 h-5 shrink-0',
                        answers.budget === label ? 'text-amber-400' : 'text-white/40 group-hover:text-amber-300'
                      )} strokeWidth={1.5} />
                      <div className="text-left">
                        <p className={cn('text-sm sm:text-base font-semibold', answers.budget === label ? 'text-white' : 'text-white/80')}>{label}</p>
                        <p className="text-[11px] sm:text-xs text-white/35 mt-0.5">{sub}</p>
                      </div>
                    </div>
                    <ArrowRight className={cn(
                      'w-4 h-4 sm:w-5 sm:h-5 transition-all',
                      answers.budget === label ? 'text-amber-400 translate-x-1' : 'text-white/20 group-hover:text-white/50 group-hover:translate-x-1'
                    )} strokeWidth={1.5} />
                  </button>
                ))}
              </div>
              <BackButton onClick={() => setStep(2)} />
            </div>
          )}

          {/* Step 4: Contact */}
          {step === 4 && !submitted && (
            <div key="step4" className="animate-slide-up-fade">
              <StepHeading>Where should we send your curated matches?</StepHeading>
              <p className="text-white/45 text-sm mb-8 -mt-2">
                Only verified, high-quality listings that match your criteria.
              </p>
              <div className="flex flex-col gap-4 max-w-md mx-auto">
                <div className="relative">
                  <input
                    id="pm-contact-input"
                    type="text"
                    placeholder="Your WhatsApp / Email"
                    className="w-full bg-white/6 border border-white/12 rounded-xl px-5 py-4 text-white placeholder:text-white/30 outline-none text-base focus:border-amber-400/50 focus:bg-white/10 transition-all"
                    value={answers.contact}
                    onChange={e => setAnswers(prev => ({ ...prev, contact: e.target.value }))}
                  />
                </div>
                <button
                  id="pm-submit-btn"
                  onClick={handleSubmit}
                  disabled={!answers.contact.trim()}
                  className={cn(
                    'w-full rounded-xl py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300',
                    answers.contact.trim()
                      ? 'text-obsidian cursor-pointer hover:scale-[1.02] active:scale-[0.98]'
                      : 'opacity-40 cursor-not-allowed text-white/60 bg-white/10 border border-white/10'
                  )}
                  style={answers.contact.trim() ? {
                    background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)',
                    boxShadow: '0 8px 32px rgba(197,163,85,0.4)',
                  } : undefined}
                >
                  See My Matches →
                </button>
              </div>
              <BackButton onClick={() => setStep(3)} />
            </div>
          )}

          {/* Success */}
          {submitted && (
            <div key="success" className="animate-slide-up-fade text-center py-6">
              <div className="w-20 h-20 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-400" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">You're all set! 🎉</h3>
              <p className="text-white/55 text-base mb-8 max-w-sm mx-auto leading-relaxed">
                Our team is curating your personalized property shortlist. You'll hear from us within <strong className="text-white/80">24 hours</strong>.
              </p>

              {/* Instant WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="pm-whatsapp-instant"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase no-underline text-white transition-all duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)', boxShadow: '0 8px 32px rgba(22,163,74,0.4)' }}
              >
                <MessageCircle className="w-5 h-5" strokeWidth={2} />
                Chat on WhatsApp Now
              </a>

              {/* Summary pill */}
              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                {[
                  { label: answers.purpose },
                  { label: answers.location },
                  { label: answers.budget },
                ].filter(a => a.label).map((a, i) => (
                  <span key={i} className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium"
                    style={{ background: 'rgba(197,163,85,0.12)', border: '1px solid rgba(197,163,85,0.25)', color: 'hsl(38 65% 65%)' }}>
                    {a.label}
                  </span>
                ))}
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
    <h3 className="text-xl md:text-2xl font-bold text-white mb-7 tracking-tight">
      {children}
    </h3>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mt-8 inline-flex items-center gap-2 text-xs text-white/35 hover:text-white/60 transition-colors uppercase tracking-widest cursor-pointer bg-transparent border-none"
    >
      <ArrowLeft className="w-3.5 h-3.5" /> Back
    </button>
  );
}
