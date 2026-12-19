import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
  AlertCircle,
} from 'lucide-react';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const ADMIN_PANEL_BASE = (
  import.meta.env.VITE_ADMIN_PANEL_URL || 'https://admin.cestrixgroup.com'
).replace(/\/+$/, '');

const toSlug = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

interface SlugCheckResult {
  available: boolean;
  slug: string;
  reason?: string;
  liveWebsitePreview?: string;
  suggestions?: string[];
}

interface LaunchResponse {
  liveWebsiteUrl: string;
  adminLaunchUrl: string;
  handoffCode: string;
  instituteCode: string;
  studentAppApkUrl: string;
  slug: string;
}

export const CreateCoachingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const intent = searchParams.get('intent') || '';
  const isUpgradeIntent = intent === 'upgrade_growth';

  const [step, setStep] = useState<'details' | 'verify' | 'launched'>('details');

  // Step 1 fields (3 fields)
  const [coachingName, setCoachingName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [founderName, setFounderName] = useState('');
  const [email, setEmail] = useState('');

  // Slug availability check state
  const [checkingSlug, setCheckingSlug] = useState(false);
  const [slugStatus, setSlugStatus] = useState<SlugCheckResult | null>(null);

  // Step 2 fields
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  // Submission & Feedback state
  const [sendingOtp, setSendingOtp] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);

  // Launch screen state
  const [launchData, setLaunchData] = useState<LaunchResponse | null>(null);
  const [copiedField, setCopiedField] = useState<'website' | 'code' | null>(null);

  // Auto-generate slug from coaching name unless edited manually
  useEffect(() => {
    if (!slugManuallyEdited) {
      setSlug(toSlug(coachingName));
    }
  }, [coachingName, slugManuallyEdited]);

  // Debounced live slug availability check
  useEffect(() => {
    const clean = toSlug(slug);
    if (!clean || clean.length < 3) {
      setSlugStatus(null);
      setCheckingSlug(false);
      return;
    }

    let cancelled = false;
    setCheckingSlug(true);

    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `${API_BASE}/api/v1/auth/check-slug?slug=${encodeURIComponent(clean)}`
        );
        const data = await res.json();
        if (!cancelled && res.ok) {
          setSlugStatus(data);
        }
      } catch {
        if (!cancelled) {
          setSlugStatus(null);
        }
      } finally {
        if (!cancelled) {
          setCheckingSlug(false);
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [slug]);

  // 60s Resend OTP countdown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [resendCooldown]);

  const adminLaunchHref = useMemo(() => {
    if (!launchData) return `${ADMIN_PANEL_BASE}/login`;
    if (isUpgradeIntent) {
      const separator = launchData.adminLaunchUrl.includes('?') ? '&' : '?';
      return `${launchData.adminLaunchUrl}${separator}intent=upgrade_growth`;
    }
    return launchData.adminLaunchUrl;
  }, [launchData, isUpgradeIntent]);

  const whatsappInviteHref = useMemo(() => {
    if (!launchData) return '#';
    const text = `Welcome to ${coachingName.trim()} on Cestrix Student App!\n\n1. Download the Student App: ${launchData.studentAppApkUrl}\n2. Enter Institute Code: ${launchData.instituteCode}\n3. Visit our coaching website: ${launchData.liveWebsiteUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [launchData, coachingName]);

  const handleCopy = async (text: string, field: 'website' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Ignore clipboard errors in non-HTTPS environments
    }
  };

  const requestSignupOtp = async (fromResend = false) => {
    setErrorMsg(null);
    setAlreadyRegistered(false);

    const cleanName = coachingName.trim();
    const cleanFounder = founderName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanSlug = toSlug(slug);

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your coaching institute name.');
      return;
    }
    if (cleanSlug.length < 3) {
      setErrorMsg('Please choose a valid coaching URL slug (at least 3 characters).');
      return;
    }
    if (slugStatus && !slugStatus.available) {
      setErrorMsg(slugStatus.reason || 'This coaching URL slug is unavailable. Please select another.');
      return;
    }
    if (cleanFounder.length < 2) {
      setErrorMsg('Please enter the founder or admin name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }

    setSendingOtp(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/auth/send-signup-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          coachingName: cleanName,
        }),
      });
      const data = await res.json();

      if (res.status === 409) {
        setAlreadyRegistered(true);
        setErrorMsg(data.error || 'This email is already registered. Please log in to your Admin Panel.');
        return;
      }

      if (!res.ok) {
        if (res.status === 429 && data.retryAfter) {
          setResendCooldown(Number(data.retryAfter));
        }
        setErrorMsg(data.error || 'Unable to send OTP right now. Please try again.');
        return;
      }

      setResendCooldown(Number(data.cooldownSeconds || 60));
      if (!fromResend) {
        setStep('verify');
      }
    } catch {
      setErrorMsg('Network error while sending OTP. Please check your connection and try again.');
    } finally {
      setSendingOtp(false);
    }
  };

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await requestSignupOtp(false);
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanOtp = otp.replace(/\D/g, '').slice(0, 6);
    if (cleanOtp.length !== 6) {
      setErrorMsg('Please enter the 6-digit verification code sent to your email.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Please create a password with at least 6 characters.');
      return;
    }

    setRegistering(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/auth/register-coaching`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coachingName: coachingName.trim(),
          slug: toSlug(slug),
          founderName: founderName.trim(),
          email: email.trim().toLowerCase(),
          otp: cleanOtp,
          password,
          phone: phone.trim() || undefined,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409 && data.code === 'ALREADY_REGISTERED') {
          setAlreadyRegistered(true);
        }
        if (data.suggestions && Array.isArray(data.suggestions) && slugStatus) {
          setSlugStatus({ ...slugStatus, available: false, suggestions: data.suggestions });
        }
        setErrorMsg(data.error || 'Could not launch your coaching account. Please check your details.');
        return;
      }

      setLaunchData(data);
      setStep('launched');
    } catch {
      setErrorMsg('Network error while creating your coaching portal. Please try again.');
    } finally {
      setRegistering(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/40 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {step !== 'launched' ? (
          <div className="max-w-xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#009FA8] text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles size={13} />
                <span>Free Forever Starter · Instant Setup</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Launch Your Coaching Portal in 60 Seconds
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Get your live coaching website, admin dashboard, and Student App access immediately—no credit card required.
              </p>

              {isUpgradeIntent && (
                <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
                  <Rocket size={14} />
                  <span>Growth Plan selected — you can activate checkout right after instant setup</span>
                </div>
              )}
            </div>

            {/* Stepper Indicator */}
            <div className="flex items-center justify-center gap-3 mb-6 text-xs font-semibold">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${
                  step === 'details'
                    ? 'bg-[#004098] text-white'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {step === 'verify' ? <Check size={13} /> : '1.'} Coaching Details
              </span>
              <span className="h-px w-6 bg-slate-300" />
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${
                  step === 'verify'
                    ? 'bg-[#004098] text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                2. Email OTP &amp; Password
              </span>
            </div>

            {/* Card */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5 p-6 sm:p-8">
              {errorMsg && (
                <div className="mb-5 rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5">
                  <AlertCircle size={17} className="shrink-0 mt-0.5 text-rose-600" />
                  <div className="space-y-1.5">
                    <p className="font-medium">{errorMsg}</p>
                    {alreadyRegistered && (
                      <a
                        href={`${ADMIN_PANEL_BASE}/login`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#004098] hover:underline"
                      >
                        <span>Go to Admin Panel Login</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {step === 'details' && (
                <form onSubmit={handleStep1Submit} className="space-y-5">
                  {/* Field 1: Coaching Name + Editable Slug */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Coaching Institute Name *
                    </label>
                    <div className="relative">
                      <Rocket
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="text"
                        required
                        value={coachingName}
                        onChange={(e) => setCoachingName(e.target.value)}
                        placeholder="e.g. Apex IIT & NEET Academy"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#004098] focus:ring-2 focus:ring-[#004098]/15 outline-none text-sm text-slate-900"
                      />
                    </div>

                    {/* Editable URL Slug */}
                    <div className="mt-2.5 rounded-xl bg-slate-50 border border-slate-200 p-3">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Your Website URL Slug
                        </span>
                        {checkingSlug && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                            <Loader2 size={11} className="animate-spin" /> Checking...
                          </span>
                        )}
                        {!checkingSlug && slugStatus?.available && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 size={12} /> Available
                          </span>
                        )}
                        {!checkingSlug && slugStatus && !slugStatus.available && (
                          <span className="text-[11px] font-semibold text-rose-600">
                            Unavailable
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 bg-white rounded-lg border border-slate-200 px-3 py-1.5">
                        <Globe size={14} className="text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={slug}
                          onChange={(e) => {
                            setSlugManuallyEdited(true);
                            setSlug(
                              e.target.value
                                .toLowerCase()
                                .replace(/[^a-z0-9-]/g, '')
                                .slice(0, 40)
                            );
                          }}
                          placeholder="your-coaching"
                          className="w-full text-xs sm:text-sm font-mono font-semibold text-slate-900 outline-none"
                        />
                      </div>

                      {slugStatus?.available && slugStatus.liveWebsitePreview && (
                        <p className="mt-1.5 text-[11px] text-slate-600 truncate">
                          Live URL: <span className="font-semibold text-[#004098]">{slugStatus.liveWebsitePreview}</span>
                        </p>
                      )}

                      {slugStatus && !slugStatus.available && (
                        <div className="mt-2 space-y-1.5">
                          {slugStatus.reason && (
                            <p className="text-[11px] text-rose-700">{slugStatus.reason}</p>
                          )}
                          {slugStatus.suggestions && slugStatus.suggestions.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] text-slate-500">Try:</span>
                              {slugStatus.suggestions.map((alt) => (
                                <button
                                  key={alt}
                                  type="button"
                                  onClick={() => {
                                    setSlugManuallyEdited(true);
                                    setSlug(alt);
                                  }}
                                  className="px-2 py-0.5 rounded-md bg-white border border-slate-300 hover:border-[#004098] text-[11px] font-mono text-[#004098] cursor-pointer"
                                >
                                  {alt}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Field 2: Founder / Owner Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Founder / Owner Name *
                    </label>
                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="text"
                        required
                        value={founderName}
                        onChange={(e) => setFounderName(e.target.value)}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#004098] focus:ring-2 focus:ring-[#004098]/15 outline-none text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  {/* Field 3: Work Email */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Work Email Address *
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="director@yourcoaching.in"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#004098] focus:ring-2 focus:ring-[#004098]/15 outline-none text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={sendingOtp || checkingSlug}
                    className="w-full py-3.5 px-6 rounded-full bg-[#004098] hover:bg-[#003070] disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-[#004098]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {sendingOtp ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        <span>Sending Verification OTP...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Verification OTP</span>
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#009FA8]" />
                    <span>Includes 50 Free Active Students forever · Cancel or upgrade anytime</span>
                  </p>
                </form>
              )}

              {step === 'verify' && (
                <form onSubmit={handleStep2Submit} className="space-y-5">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-blue-50/80 border border-blue-200 px-3.5 py-2.5 text-xs">
                    <div className="truncate text-slate-700">
                      OTP sent to <strong className="text-slate-900">{email.trim().toLowerCase()}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg(null);
                        setStep('details');
                      }}
                      className="inline-flex items-center gap-1 font-bold text-[#004098] hover:underline shrink-0 cursor-pointer"
                    >
                      <ArrowLeft size={12} /> Edit Email
                    </button>
                  </div>

                  {/* 6-digit OTP */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-sm font-semibold text-slate-800">
                        6-Digit Verification OTP *
                      </label>
                      {resendCooldown > 0 ? (
                        <span className="text-xs text-slate-500">
                          Resend in {resendCooldown}s
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={sendingOtp}
                          onClick={() => requestSignupOtp(true)}
                          className="text-xs font-bold text-[#004098] hover:underline cursor-pointer disabled:opacity-50"
                        >
                          {sendingOtp ? 'Sending...' : 'Resend OTP'}
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <KeyRound
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="Enter 6-digit code"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#004098] focus:ring-2 focus:ring-[#004098]/15 outline-none text-base font-mono tracking-[0.35em] text-slate-900"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Create Admin Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full pl-4 pr-11 py-3 rounded-xl border border-slate-300 focus:border-[#004098] focus:ring-2 focus:ring-[#004098]/15 outline-none text-sm text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>

                  {/* Optional Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Phone / WhatsApp Number <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#004098] focus:ring-2 focus:ring-[#004098]/15 outline-none text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={registering}
                    className="w-full py-3.5 px-6 rounded-full bg-[#009FA8] hover:bg-[#00878F] disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-[#009FA8]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {registering ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        <span>Launching Your Coaching Portal...</span>
                      </>
                    ) : (
                      <>
                        <Rocket size={17} />
                        <span>Launch My Free Coaching</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            <p className="mt-5 text-center text-xs text-slate-600">
              Already have a Cestrix coaching account?{' '}
              <a
                href={`${ADMIN_PANEL_BASE}/login`}
                className="font-bold text-[#004098] hover:underline"
              >
                Log in here
              </a>
            </p>
          </div>
        ) : (
          launchData && (
            /* Instant Launch Screen */
            <div className="space-y-8">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-4">
                  <CheckCircle2 size={30} />
                </div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                  Provisioned &amp; Live
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {coachingName.trim()} Is Ready!
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
                  Your coaching website, Admin Panel, and Student App access have been created automatically. Start customizing themes, batches, and fees right inside your dashboard.
                </p>
              </div>

              {/* 3 Clear Launch Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Card 1: Live Coaching Website */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#004098] flex items-center justify-center mb-4">
                      <Globe size={20} />
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">
                      1. Live Coaching Website
                    </h2>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Your public institute website is online and ready to receive student inquiries.
                    </p>
                    <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-mono text-slate-800 break-all">
                      {launchData.liveWebsiteUrl}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <a
                      href={launchData.liveWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#004098] hover:bg-[#003070] text-white text-xs font-bold transition-colors"
                    >
                      <span>Open Site</span>
                      <ExternalLink size={13} />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(launchData.liveWebsiteUrl, 'website')}
                      className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      {copiedField === 'website' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                      <span>{copiedField === 'website' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Card 2: 1-Click Open Admin Panel */}
                <div className="bg-[#071326] text-white rounded-2xl border-2 border-[#009FA8]/70 shadow-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-[#00D2D3] flex items-center justify-center mb-4">
                      <LayoutDashboard size={20} />
                    </div>
                    <h2 className="text-lg font-bold text-white">
                      2. Open Admin Panel
                    </h2>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      {isUpgradeIntent
                        ? 'Launch your dashboard with 1-click sign-in and complete your Growth Plan upgrade.'
                        : 'Log straight into your dashboard with 1-click secure handoff to add students, batches, and fees.'}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <a
                      href={adminLaunchHref}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#009FA8] hover:bg-[#00878F] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
                    >
                      <span>
                        {isUpgradeIntent ? 'Open Dashboard & Upgrade' : '1-Click Open Admin Panel'}
                      </span>
                      <ArrowRight size={15} />
                    </a>
                    <p className="text-[11px] text-slate-400 text-center">
                      Signed in as {email.trim().toLowerCase()}
                    </p>
                  </div>
                </div>

                {/* Card 3: Universal Cestrix Student App */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#009FA8] flex items-center justify-center mb-4">
                      <Smartphone size={20} />
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">
                      3. Cestrix Student App
                    </h2>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Share the universal Android APK and Institute Code so students can join immediately.
                    </p>

                    <div className="mt-4 rounded-xl bg-teal-50/70 border border-teal-200 px-3 py-2 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-teal-800">
                          Institute Code
                        </div>
                        <div className="text-sm font-mono font-extrabold text-slate-900">
                          {launchData.instituteCode}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(launchData.instituteCode, 'code')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-teal-300 text-[11px] font-semibold text-teal-900 hover:bg-teal-50 cursor-pointer"
                      >
                        {copiedField === 'code' ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                        <span>{copiedField === 'code' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2">
                    <a
                      href={launchData.studentAppApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-colors"
                    >
                      <Download size={13} />
                      <span>Download Student APK</span>
                    </a>
                    <a
                      href={whatsappInviteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                    >
                      <MessageCircle size={13} />
                      <span>Share on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
