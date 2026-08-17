import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Hand,
  Loader2,
  Lock,
  Mail,
  MessageCircleMore,
  PartyPopper,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import logo from '../assets/logo.svg';
import logoMono from '../assets/logo-mono.svg';

const SIGNUP_STEPS = [
  {
    id: 1,
    label: 'Register your account',
    desc: 'Name, username & password',
  },
  {
    id: 2,
    label: 'Set up your profile',
    desc: 'Your level & learning goals',
  },
  {
    id: 3,
    label: 'Verify your identity',
    desc: 'Confirm with a one-time code',
  },
];

const LEVELS = [
  { id: 'beginner', label: 'Beginner', hint: 'Just starting out' },
  { id: 'intermediate', label: 'Intermediate', hint: 'Can hold a chat' },
  { id: 'advanced', label: 'Advanced', hint: 'Fluent-ish already' },
  { id: 'fluent', label: 'Fluent', hint: 'Polishing the edges' },
];

const GOALS = ['Travel', 'Work & Career', 'Exams', 'Casual Chat'];

function FloatingDoodle({ className, children, rotate = 0 }) {
  return (
    <div
      className={`animate-float pointer-events-none absolute ${className}`}
      style={{ '--r': `${rotate}deg` }}
    >
      {children}
    </div>
  );
}

function passwordChecks(pw) {
  return {
    length: pw.length >= 12 && pw.length <= 20,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    numberSymbol: /[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw),
  };
}

export default function Login() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState(
    searchParams.get('mode') === 'signup' ? 'signup' : 'login'
  );
  // Both panels stay mounted (stacked in the same grid cell) and simply
  // crossfade + slide based on `mode`. Driving this purely with CSS
  // transitions — instead of JS setTimeout-sequenced swaps — keeps the
  // motion tied to the browser's own frame timing, so it stays smooth
  // even under load and never shows a blank gap between states.
  const loginPanelClass = `col-start-1 row-start-1 transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
    mode === 'login'
      ? 'translate-x-0 opacity-100'
      : 'pointer-events-none -translate-x-6 opacity-0'
  }`;
  const signupPanelClass = `col-start-1 row-start-1 transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
    mode === 'signup'
      ? 'translate-x-0 opacity-100'
      : 'pointer-events-none translate-x-6 opacity-0'
  }`;

  /* ---------------------------- Log in ---------------------------- */
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [shakeLogin, setShakeLogin] = useState(false);

  const handleLoginChange = (e) => {
    setLoginForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (!loginForm.email || !loginForm.password) {
      setLoginError('Please fill in both your email and password.');
      setShakeLogin(true);
      setTimeout(() => setShakeLogin(false), 450);
      return;
    }
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 1100);
  };

  /* ---------------------------- Sign up ---------------------------- */
  const [step, setStep] = useState(1);
  const [shakeStep, setShakeStep] = useState(false);
  const [signupData, setSignupData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
  });
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState('idle'); // idle | checking | available | taken
  const usernameTimer = useRef(null);

  const [profile, setProfile] = useState({ level: '', goals: [] });

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const otpRefs = useRef([]);
  const [resendIn, setResendIn] = useState(30);
  const [verifying, setVerifying] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (mode !== 'signup' || step !== 1) return;
    const u = signupData.username.trim();
    clearTimeout(usernameTimer.current);
    if (u.length < 3) {
      setUsernameStatus('idle');
      return;
    }
    setUsernameStatus('checking');
    usernameTimer.current = setTimeout(() => {
      setUsernameStatus(u.toLowerCase() === 'admin' ? 'taken' : 'available');
    }, 600);
    return () => clearTimeout(usernameTimer.current);
  }, [signupData.username, mode, step]);

  useEffect(() => {
    if (mode !== 'signup' || step !== 3) return;
    setResendIn(30);
    const interval = setInterval(() => {
      setResendIn((s) => (s <= 0 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [mode, step]);

  const checks = passwordChecks(signupData.password);
  const step1Valid =
    signupData.fullName.trim().length > 1 &&
    signupData.username.trim().length >= 3 &&
    usernameStatus === 'available' &&
    /\S+@\S+\.\S+/.test(signupData.email) &&
    checks.length &&
    checks.upper &&
    checks.lower &&
    checks.numberSymbol;
  const step2Valid = profile.level !== '';
  const step3Valid = otp.every((d) => d !== '');

  const triggerShake = () => {
    setShakeStep(true);
    setTimeout(() => setShakeStep(false), 450);
  };

  const goNext = () => {
    if (step === 1 && !step1Valid) return triggerShake();
    if (step === 2 && !step2Valid) return triggerShake();
    setStep((s) => Math.min(3, s + 1));
  };

  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const toggleGoal = (g) => {
    setProfile((p) => ({
      ...p,
      goals: p.goals.includes(g)
        ? p.goals.filter((x) => x !== g)
        : [...p.goals, g],
    }));
  };

  const handleOtpChange = (idx, val) => {
    if (!/^[0-9]?$/.test(val)) return;
    setOtp((o) => {
      const next = [...o];
      next[idx] = val;
      return next;
    });
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (!step3Valid) return triggerShake();
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setSuccess(true);
    }, 1200);
  };

  const switchMode = (next) => {
    if (next === mode) return;
    setLoginError('');
    setMode(next);
  };

  return (
    <div className="scale-in grid min-h-screen w-full grid-cols-1 bg-panel lg:grid-cols-2">
      {/* Sticker badge, classic neobrutalist decoration pinned to the viewport */}
      <div
        className="animate-float pointer-events-none fixed right-5 top-5 z-30 hidden rotate-[7deg] sm:block"
        style={{ '--r': '7deg' }}
      >
        <span className="neo-sm inline-flex items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-[12px] font-extrabold uppercase tracking-wide text-ink">
          <Sparkles className="h-3.5 w-3.5 text-red" /> 100% Free to Join
        </span>
      </div>

      {/* ---------------- Left panel: brand + progress ---------------- */}
      <div className="relative hidden flex-col overflow-hidden border-ink bg-blue p-9 text-white lg:flex lg:border-r-[3px] lg:p-12 xl:p-16">
        <div className="stripe-ribbon absolute inset-x-0 top-0 h-2" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,white_1.5px,transparent_1.5px)] [background-size:22px_22px]" />

            {/* Ambient drifting glow — soft, continuous motion behind the content */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="animate-blob absolute -left-24 top-6 h-72 w-72 rounded-full bg-sky/25 blur-[90px]" />
              <div className="animate-blob-slow absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-red/25 blur-[90px]" />
            </div>

            {/* Floating decorative icons — external icon set, not emoji */}
            <FloatingDoodle className="right-8 top-28 hidden xl:block" rotate={10}>
              <div className="neo-sm flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                <BookOpen className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
            </FloatingDoodle>
            <FloatingDoodle className="right-16 top-1/2 hidden xl:block" rotate={-12}>
              <MessageCircleMore className="h-6 w-6 text-sky" strokeWidth={2} />
            </FloatingDoodle>
            <FloatingDoodle className="left-10 bottom-32 hidden xl:block" rotate={8}>
              <Sparkles className="h-5 w-5 text-cream" fill="currentColor" />
            </FloatingDoodle>

            <Link to="/" className="fade-up relative z-10 inline-flex w-fit items-center">
              <img src={logoMono} alt="EnglishPath" className="h-9 w-auto sm:h-10" />
            </Link>

            <div className="relative z-10 mt-10 grid flex-1">
              <div className={`${signupPanelClass} flex flex-col`}>
                <span className="neo-sm inline-flex w-fit items-center gap-1.5 rounded-full bg-cream px-3.5 py-1.5 text-[12.5px] font-extrabold text-ink">
                  Join Us to Build
                  <PartyPopper className="animate-badge-icon h-4 w-4 text-red" strokeWidth={2.2} />
                </span>

                <h2 className="mt-5 font-display text-[36px] font-extrabold leading-[1.05] sm:text-[42px]">
                  Start your
                  <br />
                  <span className="relative inline-block">
                    <span className="absolute inset-x-0 bottom-1.5 h-3.5 -skew-x-6 bg-red" />
                    <span className="relative">Journey</span>
                  </span>
                </h2>
                <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-white/80">
                  Follow these three simple steps to set up your account —
                  no fluff, no fifty-page forms.
                </p>

                <div className="mt-9 space-y-3">
                  {SIGNUP_STEPS.map((s) => {
                    const state =
                      step === s.id
                        ? 'active'
                        : step > s.id
                          ? 'done'
                          : 'upcoming';
                    return (
                      <div
                        key={s.id}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 ${
                          state === 'active'
                            ? 'neo-sm bg-cream text-ink'
                            : state === 'done'
                              ? 'border-2 border-white/40 bg-white/15 text-white'
                              : 'border-2 border-white/15 bg-white/5 text-white/50'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[12.5px] font-extrabold ${
                            state === 'done'
                              ? 'check-pop border-ink bg-red text-white'
                              : state === 'active'
                                ? 'animate-breathe border-ink bg-blue text-white'
                                : 'border-white/30 text-white/60'
                          }`}
                        >
                          {state === 'done' ? (
                            <Check className="h-4 w-4" strokeWidth={3} />
                          ) : (
                            s.id
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-bold">
                            {s.label}
                          </p>
                          <p
                            className={`truncate text-[11.5px] ${
                              state === 'upcoming' ? 'text-white/40' : 'opacity-75'
                            }`}
                          >
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-auto pt-8 flex items-center gap-2 text-[12px] font-semibold text-white/60">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-white/70" strokeWidth={2} />
                  Your info is only ever used to build your learning path.
                </div>
              </div>

              <div className={`${loginPanelClass} flex flex-col`}>
                <span className="neo-sm inline-flex w-fit items-center gap-1.5 rounded-full bg-cream px-3.5 py-1.5 text-[12.5px] font-extrabold text-ink">
                  Welcome Back
                  <Hand className="animate-badge-icon h-4 w-4 text-blue" strokeWidth={2.2} />
                </span>
                <h2 className="mt-5 font-display text-[36px] font-extrabold leading-[1.05] sm:text-[42px]">
                  Pick up where
                  <br />
                  <span className="relative inline-block">
                    <span className="absolute inset-x-0 bottom-1.5 h-3.5 -skew-x-6 bg-red" />
                    <span className="relative">you left off</span>
                  </span>
                </h2>
                <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-white/80">
                  Real instructors, live practice, and a path that adapts to
                  you — from your first word to full fluency.
                </p>
              </div>
            </div>
          </div>

      {/* ---------------- Right panel: form ---------------- */}
      <div className="relative flex min-h-screen flex-col justify-center overflow-y-auto bg-bg-soft p-7 pt-20 sm:p-10 sm:pt-24 lg:p-14 xl:p-20">
        <div className="grid-paper pointer-events-none absolute inset-0" />

        <Link
          to="/"
          className="neo-btn group absolute left-5 top-5 z-30 inline-flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-white px-3.5 py-2.5 text-[13px] font-bold text-ink sm:left-7 sm:top-7 lg:left-10 lg:top-10"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span className="hidden sm:inline">Back</span>
        </Link>

        <div className="relative z-10 mx-auto w-full max-w-md">
            <Link to="/" className="fade-up mb-6 inline-flex w-fit items-center lg:hidden">
              <img src={logo} alt="EnglishPath" className="h-8 w-auto" />
            </Link>

            {/* Tab switcher */}
            {!success && (
              <div className="fade-up relative mb-8 grid grid-cols-2 rounded-2xl border-[2.5px] border-ink bg-bg-soft p-1">
                <div
                  className={`tab-thumb neo-sm pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-xl bg-white`}
                  style={{
                    transform:
                      mode === 'login'
                        ? 'translateX(0%)'
                        : 'translateX(100%)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`relative z-10 rounded-xl py-2.5 text-[13.5px] font-extrabold transition-colors ${
                    mode === 'login' ? 'text-ink' : 'text-ink/40'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`relative z-10 rounded-xl py-2.5 text-[13.5px] font-extrabold transition-colors ${
                    mode === 'signup' ? 'text-ink' : 'text-ink/40'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            )}

            <div className={`grid ${success ? 'hidden' : ''}`}>
            {/* ===================== LOG IN ===================== */}
            <div className={loginPanelClass}>
                <h1 className="font-display text-[26px] font-extrabold text-ink sm:text-[30px]">
                  Welcome Back
                </h1>
                <p className="mt-1.5 text-[14px] text-ink/55">
                  Sign in to continue your English journey.
                </p>

                <form
                  onSubmit={handleLoginSubmit}
                  className={`mt-7 space-y-4 ${shakeLogin ? 'shake-once' : ''}`}
                >
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-[13px] font-bold text-ink"
                    >
                      Email
                    </label>
                    <div className="neo-input flex items-center gap-2.5 rounded-xl bg-bg-soft px-4 py-3">
                      <Mail className="h-4.5 w-4.5 shrink-0 text-ink/40" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={loginForm.email}
                        onChange={handleLoginChange}
                        className="w-full bg-transparent text-[14.5px] font-medium text-ink placeholder:text-ink/35 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="mb-1.5 block text-[13px] font-bold text-ink"
                    >
                      Password
                    </label>
                    <div className="neo-input flex items-center gap-2.5 rounded-xl bg-bg-soft px-4 py-3">
                      <Lock className="h-4.5 w-4.5 shrink-0 text-ink/40" />
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="••••••••"
                        value={loginForm.password}
                        onChange={handleLoginChange}
                        className="w-full bg-transparent text-[14.5px] font-medium text-ink placeholder:text-ink/35 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="shrink-0 text-ink/40 transition-colors hover:text-ink"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4.5 w-4.5" />
                        ) : (
                          <Eye className="h-4.5 w-4.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {loginError && (
                    <p className="flex items-center gap-2 rounded-xl border-2 border-ink bg-red-soft px-3.5 py-2.5 text-[13px] font-semibold text-red-deep">
                      <X className="h-4 w-4 shrink-0" /> {loginError}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex cursor-pointer items-center gap-2 select-none">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="peer sr-only"
                      />
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-white transition-colors peer-checked:bg-blue">
                        <Check
                          className={`h-3.5 w-3.5 stroke-[3] text-white ${
                            remember ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </span>
                      <span className="text-[13px] font-semibold text-ink/65">
                        Remember me
                      </span>
                    </label>
                    <a
                      href="#"
                      className="text-[13px] font-bold text-blue transition-colors hover:text-blue-deep"
                    >
                      Forgot Password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="neo-btn group flex w-full items-center justify-center gap-2 rounded-xl bg-red px-6 py-3.5 text-[15px] font-bold text-white disabled:opacity-70"
                  >
                    {submitting ? (
                      <Loader2 className="spin-slow h-4.5 w-4.5" />
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>

                <div className="my-6 flex items-center gap-3">
                  <span className="h-[2.5px] flex-1 bg-ink/10" />
                  <span className="text-[11.5px] font-extrabold uppercase tracking-[0.06em] text-ink/40">
                    Or Continue With
                  </span>
                  <span className="h-[2.5px] flex-1 bg-ink/10" />
                </div>

                <button
                  type="button"
                  className="neo-btn flex w-full items-center justify-center gap-2.5 rounded-xl border-[2.5px] border-ink bg-white px-6 py-3 text-[14px] font-bold text-ink"
                >
                  <GoogleIcon />
                  Google
                </button>

                <p className="mt-6 text-center text-[13.5px] text-ink/55">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-bold text-blue hover:text-blue-deep"
                  >
                    Sign up
                  </button>
                </p>
              </div>

            {/* ===================== SIGN UP ===================== */}
            <div className={signupPanelClass}>
                <div className="mb-2 flex items-center justify-between text-[12px] font-bold text-ink/50">
                  <span>Step {step} of 3</span>
                  <span>{Math.round((step / 3) * 100)}%</span>
                </div>
                <div className="mb-7 flex gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className={`progress-seg h-2.5 flex-1 rounded-full border-2 border-ink ${
                        n <= step ? 'bg-blue' : 'bg-bg-soft'
                      }`}
                    />
                  ))}
                </div>

                <div key={`step-${step}`} className={`step-enter ${shakeStep ? 'shake-once' : ''}`}>
                  {step === 1 && (
                    <>
                      <h1 className="font-display text-[24px] font-extrabold text-ink sm:text-[27px]">
                        Create your account
                      </h1>
                      <p className="mt-1 text-[13.5px] text-ink/55">
                        Let's get the basics down first.
                      </p>

                      <div className="mt-6 space-y-4">
                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-ink">
                            Full Name
                          </label>
                          <div className="neo-input flex items-center gap-2.5 rounded-xl bg-bg-soft px-4 py-3">
                            <User className="h-4.5 w-4.5 shrink-0 text-ink/40" />
                            <input
                              value={signupData.fullName}
                              onChange={(e) =>
                                setSignupData((d) => ({ ...d, fullName: e.target.value }))
                              }
                              placeholder="Juliette Karapetyan"
                              className="w-full bg-transparent text-[14.5px] font-medium text-ink placeholder:text-ink/35 focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-ink">
                            Username
                          </label>
                          <div className="neo-input flex items-center gap-2.5 rounded-xl bg-bg-soft px-4 py-3">
                            <span className="text-[14.5px] font-bold text-ink/40">@</span>
                            <input
                              value={signupData.username}
                              onChange={(e) =>
                                setSignupData((d) => ({
                                  ...d,
                                  username: e.target.value.replace(/\s/g, ''),
                                }))
                              }
                              placeholder="julietux"
                              className="w-full bg-transparent text-[14.5px] font-medium text-ink placeholder:text-ink/35 focus:outline-none"
                            />
                            {usernameStatus === 'checking' && (
                              <Loader2 className="spin-slow h-4 w-4 shrink-0 text-ink/40" />
                            )}
                            {usernameStatus === 'available' && (
                              <CheckCircle2 className="check-pop h-4.5 w-4.5 shrink-0 text-blue" />
                            )}
                            {usernameStatus === 'taken' && (
                              <X className="h-4.5 w-4.5 shrink-0 text-red" />
                            )}
                          </div>
                          {usernameStatus === 'taken' && (
                            <p className="mt-1 text-[12px] font-semibold text-red-deep">
                              That username is already taken.
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-ink">
                            Email
                          </label>
                          <div className="neo-input flex items-center gap-2.5 rounded-xl bg-bg-soft px-4 py-3">
                            <Mail className="h-4.5 w-4.5 shrink-0 text-ink/40" />
                            <input
                              type="email"
                              value={signupData.email}
                              onChange={(e) =>
                                setSignupData((d) => ({ ...d, email: e.target.value }))
                              }
                              placeholder="you@example.com"
                              className="w-full bg-transparent text-[14.5px] font-medium text-ink placeholder:text-ink/35 focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-ink">
                            Password
                          </label>
                          <div className="neo-input flex items-center gap-2.5 rounded-xl bg-bg-soft px-4 py-3">
                            <Lock className="h-4.5 w-4.5 shrink-0 text-ink/40" />
                            <input
                              type={showSignupPassword ? 'text' : 'password'}
                              value={signupData.password}
                              onChange={(e) =>
                                setSignupData((d) => ({ ...d, password: e.target.value }))
                              }
                              placeholder="••••••••••••"
                              className="w-full bg-transparent text-[14.5px] font-medium text-ink placeholder:text-ink/35 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setShowSignupPassword((v) => !v)}
                              className="shrink-0 text-ink/40 hover:text-ink"
                            >
                              {showSignupPassword ? (
                                <EyeOff className="h-4.5 w-4.5" />
                              ) : (
                                <Eye className="h-4.5 w-4.5" />
                              )}
                            </button>
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {[
                              ['length', '12–20 chars'],
                              ['upper', 'Uppercase'],
                              ['lower', 'Lowercase'],
                              ['numberSymbol', 'Number & symbol'],
                            ].map(([key, label]) => (
                              <span
                                key={key}
                                className={`inline-flex items-center gap-1 rounded-full border-2 px-2.5 py-1 text-[11px] font-bold transition-colors duration-200 ${
                                  checks[key]
                                    ? 'border-ink bg-blue text-white'
                                    : 'border-ink/20 bg-bg-soft text-ink/40'
                                }`}
                              >
                                {checks[key] && <Check className="h-3 w-3" strokeWidth={3} />}
                                {label}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h1 className="font-display text-[24px] font-extrabold text-ink sm:text-[27px]">
                        Set up your profile
                      </h1>
                      <p className="mt-1 text-[13.5px] text-ink/55">
                        This helps us tailor your lessons.
                      </p>

                      <div className="mt-6">
                        <p className="mb-2.5 text-[13px] font-bold text-ink">
                          Your English level
                        </p>
                        <div className="grid grid-cols-2 gap-2.5">
                          {LEVELS.map((l) => (
                            <button
                              type="button"
                              key={l.id}
                              onClick={() => setProfile((p) => ({ ...p, level: l.id }))}
                              className={`rounded-xl border-2 px-3.5 py-3 text-left transition-all duration-200 ${
                                profile.level === l.id
                                  ? 'neo-sm border-ink bg-blue text-white'
                                  : 'border-ink/15 bg-bg-soft text-ink hover:border-ink/40'
                              }`}
                            >
                              <p className="text-[13.5px] font-extrabold">{l.label}</p>
                              <p
                                className={`text-[11px] font-medium ${
                                  profile.level === l.id ? 'text-white/75' : 'text-ink/45'
                                }`}
                              >
                                {l.hint}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="mb-2.5 text-[13px] font-bold text-ink">
                          Learning goals{' '}
                          <span className="font-medium text-ink/40">(optional)</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {GOALS.map((g) => {
                            const active = profile.goals.includes(g);
                            return (
                              <button
                                type="button"
                                key={g}
                                onClick={() => toggleGoal(g)}
                                className={`rounded-full border-2 px-3.5 py-2 text-[12.5px] font-bold transition-all duration-200 ${
                                  active
                                    ? 'neo-sm border-ink bg-red text-white'
                                    : 'border-ink/20 bg-bg-soft text-ink/60 hover:border-ink/40'
                                }`}
                              >
                                {g}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <h1 className="font-display text-[24px] font-extrabold text-ink sm:text-[27px]">
                        Verify your identity
                      </h1>
                      <p className="mt-1 text-[13.5px] text-ink/55">
                        Enter the 6-digit code we sent to{' '}
                        <span className="font-bold text-ink">
                          {signupData.email || 'your email'}
                        </span>
                        .
                      </p>

                      <div className="mt-7 flex justify-center gap-2 sm:gap-2.5">
                        {otp.map((digit, idx) => (
                          <input
                            key={idx}
                            ref={(el) => (otpRefs.current[idx] = el)}
                            value={digit}
                            onChange={(e) => handleOtpChange(idx, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                            inputMode="numeric"
                            maxLength={1}
                            className="otp-box neo-sm h-14 w-11 rounded-xl bg-white text-center text-xl font-extrabold text-ink sm:w-12"
                          />
                        ))}
                      </div>

                      <div className="mt-5 text-center">
                        <button
                          type="button"
                          disabled={resendIn > 0}
                          onClick={() => setResendIn(30)}
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-blue disabled:text-ink/35"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          {resendIn > 0 ? `Resend code in ${resendIn}s` : 'Resend code'}
                        </button>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-8 flex items-center gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={goBack}
                      className="neo-btn flex items-center justify-center gap-1.5 rounded-xl border-[2.5px] border-ink bg-white px-4 py-3.5 text-[14px] font-bold text-ink"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  )}
                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={goNext}
                      className="neo-btn group flex flex-1 items-center justify-center gap-2 rounded-xl bg-red px-6 py-3.5 text-[15px] font-bold text-white"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleVerify}
                      disabled={verifying}
                      className="neo-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-red px-6 py-3.5 text-[15px] font-bold text-white disabled:opacity-70"
                    >
                      {verifying ? (
                        <Loader2 className="spin-slow h-4.5 w-4.5" />
                      ) : (
                        <>
                          Verify &amp; Create Account
                          <Check className="h-4 w-4" strokeWidth={3} />
                        </>
                      )}
                    </button>
                  )}
                </div>

                <p className="mt-6 text-center text-[12px] leading-relaxed text-ink/45">
                  By signing up I confirm that I have carefully read and agree
                  to the EnglishPath{' '}
                  <a href="#" className="font-bold text-blue hover:text-blue-deep">
                    Privacy Policy and Terms of Service
                  </a>
                  .
                </p>

                <p className="mt-4 text-center text-[13.5px] text-ink/55">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-bold text-blue hover:text-blue-deep"
                  >
                    Log in
                  </button>
                </p>
              </div>
            </div>

            {/* ===================== SUCCESS ===================== */}
            {success && (
              <div className="pop-celebrate flex flex-1 flex-col items-center justify-center py-10 text-center">
                <div className="neo relative flex h-20 w-20 items-center justify-center rounded-full bg-blue">
                  <svg viewBox="0 0 24 24" className="h-9 w-9">
                    <path
                      d="M4 12.5l5.5 5.5L20 7"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="draw-check"
                    />
                  </svg>
                  <span className="animate-float absolute -right-3 -top-3" style={{ '--r': '10deg' }}>
                    <Sparkles className="h-6 w-6 text-red" />
                  </span>
                </div>
                <h1 className="mt-6 font-display text-[26px] font-extrabold text-ink">
                  You're all set{signupData.fullName ? `, ${signupData.fullName.split(' ')[0]}` : ''}!
                </h1>
                <p className="mt-2 max-w-xs text-[14px] text-ink/55">
                  Your account has been created. Time to start your English
                  journey.
                </p>
                <Link
                  to="/"
                  className="neo-btn group mt-7 inline-flex items-center gap-2 rounded-xl bg-red px-7 py-3.5 text-[15px] font-bold text-white"
                >
                  Go to Homepage
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
  );
}


function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.87c2.26-2.09 3.56-5.17 3.56-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.08.72-2.46 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.31A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.58.38-2.31v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.41l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.94 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.59l4 3.1C6.23 6.86 8.88 4.75 12 4.75Z"
      />
    </svg>
  );
}
