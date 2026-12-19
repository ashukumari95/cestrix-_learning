import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check, CheckCircle2, ArrowRight, Building2,
  ChevronDown, Star, DollarSign, Award,
  Lock, Laptop, BookOpen, Layers, ShieldCheck,
  Globe, Gift, Headset, Smartphone, Users
} from 'lucide-react'

import { PRICING_PLANS } from '../data/pricingData'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { useDemoModal } from '../context/DemoModalContext'

export const PricingPage: React.FC = () => {
  const { openDemoModal, openCheckoutModal } = useDemoModal()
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
      q: 'Are students and campus branches really unlimited?',
      a: 'Yes! All Cestrix plans include unlimited students and unlimited campus branches. You can enroll as many students and manage as many branch centers as you need without extra per-student or per-branch charges.'
    },
    {
      q: 'Do teachers have a dedicated portal, and can they see our coaching fee collections?',
      a: 'Zero fee leak guarantee. Cestrix provides a dedicated Teacher & Parent Panel (Web Portal on Growth; Dedicated Android APK + Web Portal on Pro) strictly separated from your coaching finances. Teachers can schedule classes, mark attendance, share study notes, evaluate tests, and assign homework—with zero access to student fee collections, cash ledgers, profit reports, or bank settings.'
    },
    {
      q: 'Can we conduct Live Interactive Classes on Cestrix?',
      a: 'Yes! Cestrix integrates directly with Zoom and Google Meet across all plans. Teachers can schedule and launch live interactive classes with one tap from the teacher app or web portal. Students join directly inside their student portal or mobile app without needing external links, and Cestrix charges zero extra per-hour fees.'
    },
    {
      q: 'Growth aur Pro plan me panels aur app ka kya difference hai?',
      a: 'Growth plan me coaching operate karne ke liye Admin & Teacher Web Panels milte hain (PC/Laptop browser se complete coaching chala sakte hain) jisme student mobile app shamil nahi hai (students web portal se access karte hain). Pro Solutions plan me aapko staff ke liye dedicated Android APKs (Admin APK + Teacher APK) milte hain aur aapke coaching ke naam se branded Student Mobile App Google Play Store par live publish ki jaati hai!'
    },
    {
      q: 'How much video can we upload with 15 GB, 35 GB, and 100 GB+ storage?',
      a: '15 GB holds ~150 hours of HD lectures, 35 GB holds ~350 hours, and 100 GB+ holds ~1,000+ hours. In addition, you get unlimited free streaming by embedding unlisted YouTube videos directly into batches without consuming your plan’s private cloud storage.'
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
          Start free with Growth, or scale with your own branded Play Store app.
        </p>

        {/* ── Centered Billing Pill Switcher ── */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2.5">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-full border border-slate-200 shadow-2xs">
            <button
              type="button"
              onClick={() => setBillingCycle('YEARLY')}
              className={`px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                billingCycle === 'YEARLY'
                  ? 'bg-[#004098] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              Annually (Save 2 Months)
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
            0% platform commission across all plans · Unlimited students &amp; branches included.
          </p>
        </div>
      </section>

      {/* ── Section 2: 3 Structured Pricing Cards (Gemini Layout + Cestrix Colors) ── */}
      <section className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">

          {/* 1. GROWTH PLAN CARD */}
          {(() => {
            const plan = plans.find(p => p.id === 'growth') || plans[0]
            const price = billingCycle === 'YEARLY' ? plan.annualPrice : plan.monthlyPrice
            return (
              <div className="rounded-3xl p-7 sm:p-9 bg-[#F8FAFC] border border-slate-200 flex flex-col shadow-2xs hover:shadow-md transition-all">
                {/* Top Eyebrow */}
                <div className="mb-3.5">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#009FA8] bg-teal-50 border border-teal-200/80 px-3 py-1 rounded-full">
                    Free Forever · Web + Staff APKs
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Growth</h3>
                <p className="text-sm text-slate-600 mt-2 min-h-[44px] leading-relaxed">
                  Complete coaching management on web &amp; staff Android APKs with zero monthly cost.
                </p>

                {/* Price Block */}
                <div className="mt-6 min-h-[84px]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl sm:text-[54px] font-black text-emerald-600 tracking-tight leading-none">
                      {price === 0 ? 'Free' : `₹${price.toLocaleString()}`}
                    </span>
                    <span className="text-sm text-slate-500 font-semibold">
                      ₹0/month
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-2">
                    100% free forever · No credit card required
                  </p>
                </div>

                {/* CTA Right Below Price */}
                <div className="mt-5 mb-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openDemoModal('growth')}
                    className="w-full py-3.5 rounded-full bg-[#004098] hover:bg-[#003070] text-white font-bold text-sm sm:text-base text-center shadow-sm transition-all cursor-pointer"
                  >
                    Get Started Free
                  </button>
                  <button
                    type="button"
                    onClick={() => openDemoModal('growth')}
                    className="w-full py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs sm:text-sm text-center transition-all cursor-pointer"
                  >
                    Book a Live Demo
                  </button>
                </div>

                {/* Included Header */}
                <div className="flex items-center gap-2 py-3.5 border-t border-slate-200/80 text-sm font-bold text-slate-800">
                  <CheckCircle2 size={17} className="text-[#009FA8] shrink-0" />
                  <span>What&apos;s included in Growth:</span>
                </div>

                {/* Grouped Feature Blocks */}
                <div className="space-y-5 pt-2 text-sm">
                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-2">
                      <Laptop size={17} className="text-[#004098] shrink-0" />
                      <span>Admin &amp; Staff Panels</span>
                    </div>
                    <ul className="space-y-2 text-slate-600 pl-0.5 text-[13.5px] sm:text-sm">
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#009FA8] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>Coaching Master Admin (Web + Android APK)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#009FA8] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>Teacher &amp; Parent Panel (Web + Android APK)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#009FA8] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>Multi-staff role permissions &amp; unlimited students/branches</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <Globe size={17} className="text-[#004098] shrink-0" />
                      <span>Website &amp; Admissions CRM</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      Branded public portal (<span className="font-semibold text-slate-800">yourname.cestrix.com</span>) with walk-in inquiry &amp; lead tracking.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <BookOpen size={17} className="text-[#004098] shrink-0" />
                      <span>Exams, Classes &amp; Records</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      Daily attendance, QR ID &amp; certificate generator, batch timetables, Zoom/Meet live classes, CBT exams, OMR sheets &amp; archived student records.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <DollarSign size={17} className="text-[#004098] shrink-0" />
                      <span>Fees &amp; WhatsApp Reminders</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      0% platform commission, Direct UPI + PG, discount coupons &amp; 1-Click WhatsApp Reminder.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <Layers size={17} className="text-[#004098] shrink-0" />
                      <span>Cloud Storage</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      15 GB encrypted cloud storage (~150 hrs lectures) across notes, tests &amp; recordings.
                    </p>
                  </div>
                </div>
              </div>
            )
          })()}

          {/* 2. PRO SOLUTIONS PLAN CARD (Signature Dark Navy + Teal/Cyan) */}
          {(() => {
            const plan = plans.find(p => p.id === 'pro') || plans[1]
            const price = billingCycle === 'YEARLY' ? plan.annualPrice : plan.monthlyPrice
            return (
              <div className="rounded-3xl p-7 sm:p-9 bg-[#071326] border-2 border-[#009FA8]/70 flex flex-col shadow-2xl text-white relative">
                {/* Top Eyebrow */}
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#071326] bg-[#00D2D3] px-3 py-1 rounded-full">
                    <span>★</span>
                    <span>Most Popular</span>
                  </span>
                  <span className="text-xs font-semibold text-[#00D2D3]">
                    Play Store App + Staff APKs
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Pro Solutions</h3>
                <p className="text-sm text-slate-300 mt-2 min-h-[44px] leading-relaxed">
                  Your own branded Student Mobile App on Google Play Store + automated coaching suite.
                </p>

                {/* Price Block */}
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
                      ? 'Paid annually · ₹9,599 Play Store setup waived'
                      : 'Paid monthly · One-time ₹9,599 app setup fee'}
                  </p>
                </div>

                {/* CTA Right Below Price */}
                <div className="mt-5 mb-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openCheckoutModal('pro')}
                    className="w-full py-3.5 rounded-full bg-[#009FA8] hover:bg-[#00878F] text-white font-extrabold text-sm sm:text-base text-center shadow-lg transition-all cursor-pointer"
                  >
                    Buy Now
                  </button>
                  <button
                    type="button"
                    onClick={() => openDemoModal('pro')}
                    className="w-full py-2.5 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm text-center transition-all cursor-pointer"
                  >
                    Try It Free
                  </button>
                </div>

                {/* Included Header */}
                <div className="flex items-center gap-2 py-3.5 border-t border-slate-700/80 text-sm font-bold text-[#00D2D3]">
                  <CheckCircle2 size={17} className="text-[#00D2D3] shrink-0" />
                  <span>Everything in Growth, and:</span>
                </div>

                {/* Grouped Feature Blocks */}
                <div className="space-y-5 pt-2 text-sm">
                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-white mb-2">
                      <Smartphone size={17} className="text-[#00D2D3] shrink-0" />
                      <span>Your Branded Play Store App</span>
                    </div>
                    <ul className="space-y-2 text-slate-200 pl-0.5 text-[13.5px] sm:text-sm">
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#00D2D3] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>Dedicated Student App published on Google Play Store</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#00D2D3] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>In-app encrypted offline lecture downloads</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#00D2D3] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>Admin, Teacher &amp; Parent Android APKs</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-white mb-1">
                      <Globe size={17} className="text-[#00D2D3] shrink-0" />
                      <span>Custom Domain Website</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-300 leading-relaxed pl-[26px]">
                      Connect your own domain (<span className="font-semibold text-white">yourcoaching.com</span>) with course storefront.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-white mb-1">
                      <ShieldCheck size={17} className="text-[#00D2D3] shrink-0" />
                      <span>Biometric Sync &amp; Staff Controls</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-300 leading-relaxed pl-[26px]">
                      Fingerprint/face biometric machine attendance sync &amp; granular zero-fee-leak staff permissions.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-white mb-1">
                      <Award size={17} className="text-[#00D2D3] shrink-0" />
                      <span>AI Doubt Solver &amp; Analytics</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-300 leading-relaxed pl-[26px]">
                      Student photo-snap AI doubt solver, Error Notebook &amp; rank percentile analytics.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-white mb-1">
                      <Users size={17} className="text-[#00D2D3] shrink-0" />
                      <span>Automation &amp; VIP Support</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-300 leading-relaxed pl-[26px]">
                      Auto WhatsApp Reminder + App Push notifications with priority dedicated support.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-white mb-1">
                      <Layers size={17} className="text-[#00D2D3] shrink-0" />
                      <span>Cloud Storage</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-300 leading-relaxed pl-[26px]">
                      35 GB encrypted cloud storage (~350 hrs of HD lectures).
                    </p>
                  </div>
                </div>
              </div>
            )
          })()}

          {/* 3. CUSTOM ENTERPRISE PLAN CARD */}
          {(() => {
            const plan = plans.find(p => p.id === 'custom') || plans.find(p => p.id === 'enterprise') || plans[2]
            return (
              <div className="rounded-3xl p-7 sm:p-9 bg-[#F8FAFC] border border-slate-200 text-slate-900 flex flex-col shadow-2xs hover:shadow-md transition-all">
                {/* Top Eyebrow */}
                <div className="mb-3.5">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#004098] bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Custom</h3>
                <p className="text-sm text-slate-600 mt-2 min-h-[44px] leading-relaxed">
                  Custom APKs, iOS apps &amp; dedicated infrastructure for multi-campus coaching networks.
                </p>

                {/* Price Block */}
                <div className="mt-6 min-h-[84px]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-[42px] font-black text-slate-900 tracking-tight leading-none">
                      Custom Quote
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-2.5">
                    Tailored to your campus size, branches &amp; custom modules
                  </p>
                </div>

                {/* CTA Right Below Price */}
                <div className="mt-5 mb-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openDemoModal('custom')}
                    className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-black text-white font-bold text-sm sm:text-base text-center shadow-sm transition-all cursor-pointer"
                  >
                    Contact Enterprise
                  </button>
                  <button
                    type="button"
                    onClick={() => openDemoModal('custom')}
                    className="w-full py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs sm:text-sm text-center transition-all cursor-pointer"
                  >
                    Request Custom Proposal
                  </button>
                </div>

                {/* Included Header */}
                <div className="flex items-center gap-2 py-3.5 border-t border-slate-200/80 text-sm font-bold text-[#004098]">
                  <CheckCircle2 size={17} className="text-[#004098] shrink-0" />
                  <span>Everything in Pro Solutions, and:</span>
                </div>

                {/* Grouped Feature Blocks */}
                <div className="space-y-5 pt-2 text-sm">
                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-2">
                      <Smartphone size={17} className="text-[#004098] shrink-0" />
                      <span>Android + Apple iOS Suite</span>
                    </div>
                    <ul className="space-y-2 text-slate-600 pl-0.5 text-[13.5px] sm:text-sm">
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#004098] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>Play Store Android App + Apple App Store iOS App</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check size={16} className="text-[#004098] stroke-[2.75] shrink-0 mt-0.5" />
                        <span>Custom APKs for multi-branch admins &amp; faculty</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <Globe size={17} className="text-[#004098] shrink-0" />
                      <span>Free Custom Domain Included</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      Complimentary <span className="font-semibold text-slate-800">.com / .in</span> domain with centralized multi-campus web portals.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <DollarSign size={17} className="text-[#004098] shrink-0" />
                      <span>Custom Payment Gateway (T+0)</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      Connect your own Razorpay, Cashfree, or PayU account for direct same-day bank settlement.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <Building2 size={17} className="text-[#004098] shrink-0" />
                      <span>Franchise Control &amp; 24/7 SLA</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      Multi-campus hierarchy, custom ERP/API integrations, and a dedicated account manager.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 font-bold text-[15px] text-slate-900 mb-1">
                      <Layers size={17} className="text-[#004098] shrink-0" />
                      <span>Scalable Cloud Storage</span>
                    </div>
                    <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed pl-[26px]">
                      Dedicated CDN bandwidth with 100 GB to Multi-TB scalable lecture storage.
                    </p>
                  </div>
                </div>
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
              Try it free today. Unlimited students, unlimited branches, and all the tools you need to grow your academy.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/book-demo?plan=pro"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Try It Free</span>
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
