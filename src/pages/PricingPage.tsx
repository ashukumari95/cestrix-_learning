import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check, CheckCircle2, ArrowRight, Building2,
  ChevronDown, Star, DollarSign, Award,
  Lock, Laptop, BookOpen, Layers,
  Globe, Gift, Headset
} from 'lucide-react'

import { PRICING_PLANS } from '../data/pricingData'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { useDemoModal } from '../context/DemoModalContext'

export const PricingPage: React.FC = () => {
  const { openDemoModal } = useDemoModal()
  const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'YEARLY'>('YEARLY')
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  // 3 Transparent SaaS Plans (Single Source of Truth)
  const plans = PRICING_PLANS

  // Frequently Asked Questions
  const faqs = [
    {
      q: 'Does Cestrix charge any commission on student fees or course sales?',
      a: 'Zero percent. Cestrix charges 0% platform commission across all plans. Tuition fees collected via direct UPI or desk cash have zero charges. For online debit/credit card payments via gateway, standard bank MDR (~1.9%) applies and settles 100% directly into your registered bank account.'
    },
    {
      q: 'What are the student, branch, and staff limits across plans?',
      a: 'Starter (₹0 Free Forever) includes up to 50 active students, 1 campus branch, 2 staff logins, 500 MB storage (5 MB max/file), and 25,000 AI tokens/month. Growth supports up to 1,000 active students, 3 branches, 15 staff logins, 15 GB storage (20 MB max/file), and 500,000 AI tokens/month. Institute (Custom) offers unlimited students, branches, and staff logins with 100 GB+ storage and 2,000,000 AI tokens/month.'
    },
    {
      q: 'Do teachers have a dedicated portal, and can they see our coaching fee collections?',
      a: 'Zero fee leak guarantee. Cestrix provides a dedicated Teacher & Parent Panel strictly separated from your coaching finances. Teachers can schedule classes, mark attendance, share study notes, evaluate tests, and assign homework—with zero access to student fee collections, cash ledgers, profit reports, or bank settings.'
    },
    {
      q: 'Can we conduct Live Interactive Classes on Cestrix?',
      a: 'Yes! Cestrix integrates directly with Zoom and Google Meet across all plans. Teachers can schedule and launch live interactive classes with one tap from the teacher portal. Students join directly inside their student portal or mobile app without needing external links, and Cestrix charges zero extra per-hour fees.'
    },
    {
      q: 'What is the difference between Starter (Free Forever) and Growth?',
      a: 'Starter is 100% Free Forever for up to 50 active students, 1 branch, 2 staff logins, 500 MB storage, and a coaching website carrying a subtle "Powered by Cestrix Learning" badge. Growth unlocks 1,000 active students, 3 branches, 15 staff logins, 15 GB storage, 500,000 AI tokens/month, custom domain connection (yourcoaching.com), and removes all Cestrix badges from your website and fee receipts.'
    },
    {
      q: 'How much storage and max file size is included per plan?',
      a: 'Starter includes 500 MB cloud storage (5 MB max/file), Growth includes 15 GB cloud storage (20 MB max/file), and Institute includes 100 GB cloud storage (50 MB max/file, with custom org-level overrides). You can also embed unlisted YouTube videos directly into batches without consuming your private cloud storage.'
    },
    {
      q: 'Are there extra charges for WhatsApp notifications?',
      a: 'No hidden charges. Automated WhatsApp alerts for attendance, fee reminders, and announcements are included across all plans with zero per-message charges from Cestrix.'
    },
    {
      q: 'Is our student and financial data secure?',
      a: 'Yes, 100%. Your data belongs entirely to your institute and is protected with bank-grade 256-bit encryption. We never sell, share, or market to your students or parents.'
    },
    {
      q: 'How does onboarding and data migration work?',
      a: 'We handle the onboarding process for you. Our team helps import your existing student records and fee data from Excel, followed by a live 1-on-1 walkthrough so your staff can start smoothly.'
    },
    {
      q: 'Can we get our own branded mobile app on Google Play Store?',
      a: 'Yes! Both Pro Solutions and Custom plans include your own standalone app published under your coaching’s name on the Google Play Store. On annual plans, the ₹9,599 setup fee is completely waived (₹0).'
    }
  ]

  const pricingSchema = {
    '@context': 'https://schema.org',
    '@type': 'PriceSpecification',
    priceCurrency: 'INR',
    description: 'Cestrix Learning Coaching Operating System Transparent Pricing'
  }

  return (
    <div className="bg-white min-h-screen text-slate-900">
      <SchemaMarkup data={pricingSchema} />

      {/* ── Section 1: Hero Header (Centered Clean Structure) ── */}
      <section className="pt-14 sm:pt-20 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse"></span>
          <span>Plans & Pricing</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-slate-900 tracking-tight leading-[1.12]">
          Choose the plan that fits <span className="text-[#004098]">your coaching.</span>
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Start free forever on Starter, upgrade to Growth when you scale, or go custom with Institute.
        </p>

        {/* ── Centered Billing Pill Switcher ── */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2.5">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-full border border-slate-200 shadow-2xs">
            <button
              type="button"
              onClick={() => setBillingCycle('YEARLY')}
              className={`px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-1.5 ${
                billingCycle === 'YEARLY'
                  ? 'bg-[#004098] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              <span>Yearly</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${billingCycle === 'YEARLY' ? 'bg-teal-400/25 text-teal-100' : 'bg-teal-50 text-[#009FA8]'}`}>
                Save 20%
              </span>
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('MONTHLY')}
              className={`px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                billingCycle === 'MONTHLY'
                  ? 'bg-[#004098] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              Monthly
            </button>
          </div>
          <p className="text-xs text-slate-500">
            0% platform commission across all plans · Transparent limits with instant upgrade anytime.
          </p>
        </div>
      </section>

      {/* ── Section 2: 3 Structured Pricing Cards ── */}
      <section className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">

          {/* 1. STARTER PLAN CARD (Free Forever) */}
          {(() => {
            const plan = plans.find(p => p.id === 'starter') || plans[0]
            return (
              <div className="rounded-3xl p-7 sm:p-9 bg-[#F8FAFC] border border-slate-200 flex flex-col shadow-2xs hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className={plan.badgeClass + ' text-[11px] uppercase tracking-wider px-3 py-1 rounded-full'}>
                    {plan.badge}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{plan.name}</h3>
                <p className="text-sm text-slate-600 mt-2 min-h-[44px] leading-relaxed">
                  {plan.subtitle}
                </p>

                <div className="mt-6 min-h-[84px]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl sm:text-[54px] font-black text-emerald-600 tracking-tight leading-none">
                      Free
                    </span>
                    <span className="text-sm text-slate-500 font-semibold">
                      ₹0/month
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-2">
                    Free Forever · No credit card required
                  </p>
                </div>

                <div className="mt-5 mb-6 space-y-2.5">
                  <Link
                    to="/create-coaching"
                    className="block w-full py-3.5 rounded-full bg-[#004098] hover:bg-[#003070] text-white font-bold text-sm sm:text-base text-center shadow-sm transition-all"
                  >
                    Get Started Free
                  </Link>
                  <button
                    type="button"
                    onClick={() => openDemoModal('starter')}
                    className="w-full py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs sm:text-sm text-center transition-all cursor-pointer"
                  >
                    Book a Live Demo
                  </button>
                </div>

                <div className="flex items-center gap-2 py-3.5 border-t border-slate-200/80 text-sm font-bold text-slate-800">
                  <CheckCircle2 size={17} className="text-[#009FA8] shrink-0" />
                  <span>Starter Limits &amp; Features:</span>
                </div>

                <ul className="space-y-2.5 pt-2 text-[13.5px] sm:text-sm text-slate-700">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check size={16} className="text-[#009FA8] stroke-[2.75] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })()}

          {/* 2. GROWTH PLAN CARD (Most Popular) */}
          {(() => {
            const plan = plans.find(p => p.id === 'growth') || plans[1]
            const price = billingCycle === 'YEARLY' ? plan.annualPrice : plan.monthlyPrice
            return (
              <div className="rounded-3xl p-7 sm:p-9 bg-[#071326] border-2 border-[#009FA8]/70 flex flex-col shadow-2xl text-white relative">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-[#009FA8] text-white font-extrabold text-[11px] px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">
                    ★ MOST POPULAR
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-white/10 text-[#00D2D3] border border-white/10 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{plan.name}</h3>
                <p className="text-sm text-slate-300 mt-2 min-h-[44px] leading-relaxed">
                  {plan.subtitle}
                </p>

                <div className="mt-6 min-h-[84px]">
                  <div className="flex items-baseline gap-2">
                    {billingCycle === 'YEARLY' && (
                      <span className="text-base text-slate-400 font-medium line-through mr-1">
                        ₹{plan.monthlyPrice.toLocaleString()}
                      </span>
                    )}
                    <span className="text-5xl sm:text-[54px] font-black text-[#00D2D3] tracking-tight leading-none">
                      ₹{price.toLocaleString()}
                    </span>
                    <span className="text-sm text-slate-300 font-medium">
                      /month
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#00D2D3] font-medium mt-2">
                    {billingCycle === 'YEARLY'
                      ? 'Billed yearly (Save 20%) · Custom domain & badge-free'
                      : 'Billed monthly · Switch to yearly to save 20%'}
                  </p>
                </div>

                <div className="mt-5 mb-6 space-y-2.5">
                  <Link
                    to="/create-coaching?intent=upgrade_growth"
                    className="block w-full py-3.5 rounded-full bg-[#009FA8] hover:bg-[#00878F] text-white font-extrabold text-sm sm:text-base text-center shadow-lg transition-all"
                  >
                    Start Free &amp; Upgrade
                  </Link>
                  <button
                    type="button"
                    onClick={() => openDemoModal('growth')}
                    className="w-full py-2.5 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm text-center transition-all cursor-pointer"
                  >
                    Book a Live Demo
                  </button>
                </div>

                <div className="flex items-center gap-2 py-3.5 border-t border-slate-700/80 text-sm font-bold text-[#00D2D3]">
                  <CheckCircle2 size={17} className="text-[#00D2D3] shrink-0" />
                  <span>Everything in Starter, plus:</span>
                </div>

                <ul className="space-y-2.5 pt-2 text-[13.5px] sm:text-sm text-slate-200">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check size={16} className="text-[#00D2D3] stroke-[2.75] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })()}

          {/* 3. INSTITUTE PLAN CARD (Custom Pricing) */}
          {(() => {
            const plan = plans.find(p => p.id === 'custom') || plans[2]
            return (
              <div className="rounded-3xl p-7 sm:p-9 bg-[#F8FAFC] border border-slate-200 text-slate-900 flex flex-col shadow-2xs hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className={plan.badgeClass + ' text-[11px] uppercase tracking-wider px-3 py-1 rounded-full'}>
                    {plan.badge}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{plan.name}</h3>
                <p className="text-sm text-slate-600 mt-2 min-h-[44px] leading-relaxed">
                  {plan.subtitle}
                </p>

                <div className="mt-6 min-h-[84px]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-[42px] font-black text-slate-900 tracking-tight leading-none">
                      Custom Pricing
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-2.5">
                    Unlimited students, branches &amp; white-label mobile app
                  </p>
                </div>

                <div className="mt-5 mb-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openDemoModal('custom')}
                    className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-black text-white font-bold text-sm sm:text-base text-center shadow-sm transition-all cursor-pointer"
                  >
                    Contact Sales
                  </button>
                  <button
                    type="button"
                    onClick={() => openDemoModal('custom')}
                    className="w-full py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs sm:text-sm text-center transition-all cursor-pointer"
                  >
                    Request Custom Proposal
                  </button>
                </div>

                <div className="flex items-center gap-2 py-3.5 border-t border-slate-200/80 text-sm font-bold text-[#004098]">
                  <CheckCircle2 size={17} className="text-[#004098] shrink-0" />
                  <span>Everything in Growth, plus:</span>
                </div>

                <ul className="space-y-2.5 pt-2 text-[13.5px] sm:text-sm text-slate-700">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check size={16} className="text-[#004098] stroke-[2.75] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })()}

        </div>
      </section>

      {/* ── Section 3: Social Proof & Trusted Institutes ── */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
            Trusted by 500+ Premier Coaching Institutes & Academies Across India
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-extrabold text-base sm:text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <Building2 size={18} className="text-[#173F8A]" />
              <span>APEX IIT ACADEMY</span>
            </span>
            <span className="font-extrabold text-base sm:text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <Award size={18} className="text-purple-600" />
              <span>ZENITH TEST PREP</span>
            </span>
            <span className="font-extrabold text-base sm:text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <BookOpen size={18} className="text-emerald-600" />
              <span>PRAGATI CLASSES</span>
            </span>
            <span className="font-extrabold text-base sm:text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <Star size={18} className="text-amber-500" />
              <span>TARGET PMT HUB</span>
            </span>
            <span className="font-extrabold text-base sm:text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <Layers size={18} className="text-indigo-600" />
              <span>VIDYA MANDIR PREP</span>
            </span>
          </div>
        </div>
      </section>

      {/* ── Section 5: Coaching Infrastructure Pillars ── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#173F8A] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Platform Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight mt-3">
            Everything you need to run your coaching institute
          </h2>
          <p className="text-sm text-slate-500 mt-2 max-w-xl mx-auto">
            Manage student admissions, biometric attendance, online fees, CBT exams, and recorded video lectures in one unified system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#173F8A] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#173F8A] flex items-center justify-center mb-4">
              <Globe size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Coaching Website & Portal</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Get an instant, search-friendly website with course listings, faculty details, student admission inquiry forms, and student login.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#173F8A] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <DollarSign size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">0% Commission on Offline Fees</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Cestrix charges 0% platform fee on cash, counter payments, and direct UPI collections. Keep 100% of your offline tuition revenue.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#173F8A] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4">
              <Lock size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Protected Video Lectures</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Keep your lecture videos safe with anti-screen recording protection, dynamic student phone watermarks, and secure streaming.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#173F8A] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center mb-4">
              <Laptop size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">CBT Exam & Quiz Engine</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Conduct online tests with countdown timers, question palettes, negative marking, and instant student performance scorecards.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#173F8A] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
              <Headset size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Free Data Import & Staff Training</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Our team assists you with formatting and uploading historical student records from Excel, followed by a live 1-on-1 staff walkthrough.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#173F8A] transition-all shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center mb-4">
              <Gift size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">₹0 App Setup on Annual Plans</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Save ₹9,599 in initial setup costs. Publish your own branded Android app on Google Play Store with zero setup fee on annual Pro & Enterprise plans.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 6: Testimonials ── */}
      <section className="py-16 bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight mt-2">
            Trusted by coaching institutes across India
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "Setting up our website and student portal was quick and smooth. Attendance tracking and automated WhatsApp fee reminders have saved our staff hours of manual work every week."
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#173F8A] text-white font-bold flex items-center justify-center text-xs">
                  DM
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">D. K. Mishra</h4>
                  <p className="text-[11px] text-slate-400">Managing Director, Mishra Physics Classes (Patna)</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "The CBT exam simulator is an exact match for competitive exam practice. Our students get realistic test experience with instant scorecards."
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-700 text-white font-bold flex items-center justify-center text-xs">
                  SM
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Dr. S. Mukherjee</h4>
                  <p className="text-[11px] text-slate-400">Founder, Target PMT Classes (Kolkata)</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "Migrating our student data from Excel was completely hassle-free. Having our own branded app on Google Play Store gives our institute a much more professional presence."
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs">
                  AS
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Amitabh Sharma</h4>
                  <p className="text-[11px] text-slate-400">Executive Director, Zenith Prep (Jaipur)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 7: FAQ Accordion ── */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#173F8A] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            FAQs
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Simple answers to common questions about plans, features, and setup.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-2xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-[#173F8A]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#173F8A]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Section 8: Bottom CTA Banner ── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#173F8A] to-[#0F172A] p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative max-w-3xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-white/10 text-blue-200 border border-white/20 inline-block mb-4">
              Simple & Powerful Coaching Software
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Ready to upgrade your coaching institute?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-xl mx-auto">
              Start free on Starter in 60 seconds and upgrade seamlessly as your coaching institute scales.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/create-coaching"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Start Free</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/book-demo"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/30 backdrop-blur-sm transition-all text-center"
              >
                Book a Live Demo
              </Link>
            </div>

            <p className="mt-6 text-xs text-blue-200/70 font-medium">
              No credit card required • Set up in 2 minutes • Free historical data import
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
