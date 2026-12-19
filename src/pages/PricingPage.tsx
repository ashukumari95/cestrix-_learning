import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check, CheckCircle2, XCircle, ArrowRight, Building2,
  ChevronDown, Star, Users, Video, DollarSign, Award,
  Lock, Laptop, BookOpen, Layers, ShieldCheck,
  Globe, Gift, HelpCircle, Headset
} from 'lucide-react'

import { PRICING_PLANS } from '../data/pricingData'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { useDemoModal } from '../context/DemoModalContext'

export const PricingPage: React.FC = () => {
  const { openDemoModal, openCheckoutModal } = useDemoModal()
  const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'YEARLY'>('YEARLY')
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  // 4 Enterprise-Grade Transparent SaaS Plans (Single Source of Truth)
  const plans = PRICING_PLANS

  // Unified Feature Comparison Matrix (Zero Duplicates, Formstack Clean Design)
  const comparisonSections = [
    {
      category: 'Academic Operations & Coaching ERP',
      icon: Building2,
      items: [
        {
          name: 'Coaching Master Admin Panel',
          desc: 'Central command for Director & Management: fee records, analytics, admissions, staff control & branches',
          growth: 'Web Browser Panel',
          pro: 'Web + Android APK',
          enterprise: 'Web + Custom APK'
        },
        {
          name: 'Dedicated Teacher & Parent Panel',
          desc: 'Independent portal & app for teachers to mark attendance, assign DPP/homework, upload notes & live classes with zero fee access',
          growth: 'Web Portal Only',
          pro: 'Android APK + Web',
          enterprise: 'Android/iOS APK + Web'
        },
        {
          name: 'Role-Based Staff Permissions',
          desc: 'Role separation for Admin, Faculty, Accountant, and Counselor to protect financial privacy and fee records',
          growth: 'Multi-Staff Access',
          pro: 'Granular Permissions',
          enterprise: 'Custom Hierarchy'
        },
        {
          name: 'Unlimited Students',
          desc: 'No student caps or per-seat penalties; grow freely without surprise charges',
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Unlimited Branches',
          desc: 'Manage all branch locations and classrooms under one unified admin dashboard',
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Walk-In Inquiry & Lead CRM',
          desc: 'Track offline walk-in student inquiries, follow-up callbacks, and admission pipeline',
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Attendance & QR ID Cards',
          desc: 'Daily attendance tracking, faculty check-in, and printable student ID cards',
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Biometric Attendance Sync',
          desc: 'Real-time sync with fingerprint and facial recognition biometric machines',
          growth: false,
          pro: true,
          enterprise: true
        },
        {
          name: 'Batch Scheduling & Timetables',
          desc: 'Manage morning/evening shifts with automatic classroom conflict alerts',
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Dedicated Parent Portal & App',
          desc: 'Separate parent login to track daily attendance, test performance scorecards, and payment receipts',
          growth: 'Web Portal Only',
          pro: 'Mobile App + Web',
          enterprise: 'Mobile App + Web'
        },
        {
          name: 'Student ID & Certificate Generator',
          desc: '1-click generation of printable student ID cards with QR barcodes and course completion certificates',
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Archived Student Records',
          desc: 'Retain historical student fee receipts, academic marks, and certificates for free',
          growth: true,
          pro: true,
          enterprise: true
        }
      ]
    },
    {
      category: 'Website, Mobile App & Communication',
      icon: Globe,
      items: [
        {
          name: 'Student Mobile App (Play Store)',
          desc: 'Dedicated branded mobile application for students published on Google Play Store',
          growth: false,
          pro: 'Your Play Store App',
          enterprise: 'Play Store + iOS App'
        },
        {
          name: 'Staff & Teacher Mobile APKs',
          desc: 'Independent Android APK applications for teachers and management staff for on-the-go tracking',
          growth: false,
          pro: 'Included (Android APKs)',
          enterprise: 'Custom APKs & iOS'
        },
        {
          name: 'Website & Domain',
          desc: 'Branded public portal with course listings and online admission inquiry forms',
          growth: 'yourname.cestrix.com',
          pro: 'yourcoaching.com',
          enterprise: 'yourcoaching.com (Domain Included)'
        },
        {
          name: 'Course Selling Storefront',
          desc: 'Sell recorded batches, study notes, and test series online with instant payment',
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'App Push & WhatsApp Alerts',
          desc: 'Automated real-time attendance alerts and fee due reminders to parents via App & WhatsApp',
          growth: 'WhatsApp Alerts',
          pro: 'WhatsApp + App Push',
          enterprise: 'WhatsApp + App Push'
        },
        {
          name: 'Discount Coupons & Promo Codes',
          desc: 'Create custom promo codes (e.g. DIWALI50, NEET2026) with flat or percentage discounts for course sales',
          growth: true,
          pro: true,
          enterprise: true
        }
      ]
    },
    {
      category: 'Tuition Fee Automation & Payments',
      icon: DollarSign,
      items: [
        {
          name: 'Platform Commission',
          desc: 'Zero platform commission on courses and tuition fees; 100% of your earnings go to your bank',
          starter: '0%',
          growth: '0%',
          pro: '0%',
          enterprise: '0%'
        },
        {
          name: 'Online Payment Gateway',
          desc: '0% on Direct UPI. Standard bank MDR (~1.9%) on cards/netbanking settled directly to your account',
          starter: 'Direct UPI + PG',
          growth: 'Direct UPI + PG',
          pro: 'Direct UPI + PG',
          enterprise: 'Custom Own PG'
        },
        {
          name: 'Installments & Late Fine',
          desc: 'Automated installment schedules, late fine recalculation, and WhatsApp payment links',
          starter: true,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'GST Invoicing',
          desc: 'Audit-ready, GST-compliant fee receipts with itemized tax breakdowns and serial numbering',
          starter: true,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Custom Payment Gateway',
          desc: 'Connect Razorpay, Cashfree, or PayU for direct same-day (T+0) bank settlement',
          starter: false,
          growth: false,
          pro: false,
          enterprise: true
        }
      ]
    },
    {
      category: 'Video LMS & Storage',
      icon: Video,
      items: [
        {
          name: 'Live Interactive Classes',
          desc: 'Seamless Zoom & Google Meet integration with zero per-hour overages or cuts',
          starter: true,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Storage (Lectures & Notes)',
          desc: 'Encrypted cloud storage for recorded lectures, assignments, and curriculum notes',
          starter: '5 GB (~50 hrs)',
          growth: '15 GB (~150 hrs)',
          pro: '35 GB (~350 hrs)',
          enterprise: 'Custom (100 GB+)'
        },
        {
          name: 'Video Protection & Watermarks',
          desc: 'Screen recording blocker and dynamic student phone watermark overlay on video playback',
          starter: false,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Protected PDF & Study Notes',
          desc: 'Secure hosting for daily practice problems (DPP) with view-only modes and restrictions',
          starter: true,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Single-Device Login (Anti-Piracy)',
          desc: 'Locks student account to 1 registered device; blocks unauthorized password sharing among friends',
          starter: false,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'In-App Offline Video Downloads',
          desc: 'Students can download lectures inside the mobile app to watch without internet (encrypted & non-transferable)',
          growth: false,
          pro: true,
          enterprise: true
        }
      ]
    },
    {
      category: 'Exam Engine & AI Doubt Solver',
      icon: Award,
      items: [
        {
          name: 'Online Practice Tests',
          desc: 'Objective quizzes with immediate scorecard generation, answer keys, and solutions',
          starter: true,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'CBT Exam Simulator',
          desc: 'NTA-pattern online exams with timers, question palettes, and negative marking',
          starter: false,
          growth: true,
          pro: true,
          enterprise: true
        },
        {
          name: 'Student Error Notebook',
          desc: 'Automatic repository capturing incorrectly answered questions for focused revision',
          starter: false,
          growth: false,
          pro: true,
          enterprise: true
        },
        {
          name: 'Rank Analytics & Percentile',
          desc: 'Batch-wide percentiles, subject-wise accuracy metrics, and benchmark leaderboards',
          starter: false,
          growth: 'Batch Rankings',
          pro: true,
          enterprise: true
        },
        {
          name: 'AI Doubt Solver',
          desc: 'Enrolled students photo-snap difficult questions for step-by-step guidance',
          starter: false,
          growth: false,
          pro: true,
          enterprise: true
        },
        {
          name: 'OMR Sheet Generator & Offline Tests',
          desc: 'Print standard OMR answer sheets and generate digital rank scorecards for offline pen-and-paper exams',
          starter: true,
          growth: true,
          pro: true,
          enterprise: true
        }
      ]
    },
    {
      category: 'Onboarding & Dedicated Support',
      icon: Headset,
      items: [
        {
          name: 'Data Migration & Training',
          desc: 'Historical Excel student ledger upload and live 1-on-1 staff onboarding sessions',
          starter: 'Self-Service',
          growth: '1-on-1 Session',
          pro: 'Live Training',
          enterprise: 'Dedicated Manager & SLA'
        }
      ]
    }
  ]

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

      {/* ── Section 1: Hero Header (Formstack Clean Style) ── */}
      <section className="pt-16 sm:pt-24 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse"></span>
          <span>Plans & Pricing</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-slate-900 tracking-tight leading-[1.14]">
          Choose the plan that fits <span className="text-[#004098]">your coaching.</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Start with what you need. Scale when you’re ready.
        </p>

        {/* ── Annual Incentive + Pill Switcher ── */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-end gap-3 max-w-6xl mx-auto">
          <span className="text-[#009FA8] font-semibold text-xs sm:text-sm">
            Save 2 months with annual plans
          </span>
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-full border border-slate-200 shadow-2xs">
            <button
              type="button"
              onClick={() => setBillingCycle('YEARLY')}
              className={`px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
                billingCycle === 'YEARLY'
                  ? 'bg-[#101828] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              Annually
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('MONTHLY')}
              className={`px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
                billingCycle === 'MONTHLY'
                  ? 'bg-[#101828] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
      </section>

      {/* ── Section 2: 3 Clean High-Converting Pricing Cards ── */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* 1. GROWTH PLAN CARD (Clean White with Cestrix Accents) */}
          {(() => {
            const plan = plans.find(p => p.id === 'growth') || plans[0]
            const price = billingCycle === 'YEARLY' ? plan.annualPrice : plan.monthlyPrice
            return (
              <div className="rounded-3xl p-7 sm:p-8 bg-white border border-slate-200 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#009FA8] border border-teal-200/60 flex items-center justify-center shrink-0">
                      <Layers size={16} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Growth</h3>
                  </div>
                  <p className="text-xs text-slate-500 min-h-[38px] leading-relaxed">
                    Web browser panels for coaching admin & teachers. Manage admissions, tests, and fees without a mobile app.
                  </p>

                  <div className="mt-5 mb-3">
                    {price === 0 ? (
                      <>
                        <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full mb-2">
                          Free Forever
                        </span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-5xl sm:text-6xl font-black text-emerald-600 tracking-tight">
                            Free
                          </span>
                          <div className="text-xs text-slate-500 font-medium leading-tight">
                            <span>₹0/month</span>
                            <span className="block text-[11px] text-slate-400">
                              no credit card needed
                            </span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {billingCycle === 'YEARLY' && (
                          <span className="text-xs text-slate-400 font-medium line-through block mb-1">
                            ₹{plan.monthlyPrice.toLocaleString()}/month
                          </span>
                        )}
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-5xl sm:text-6xl font-black text-slate-900 tracking-tight">
                            ₹{price.toLocaleString()}
                          </span>
                          <div className="text-xs text-slate-500 font-medium leading-tight">
                            <span>/month</span>
                            <span className="block text-[11px] text-slate-400">
                              {billingCycle === 'YEARLY' ? 'paid annually' : 'paid monthly'}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Highlight Info Box (like reference image) */}
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center justify-between mb-6">
                    <span>
                      {price === 0
                        ? '100% Free Forever · ₹0 Setup Fee · No Lock-in'
                        : billingCycle === 'YEARLY'
                        ? `Min. Billed ₹${(plan.annualPrice * 12).toLocaleString()}/Year · ₹0 Setup Fee`
                        : 'Monthly Flexible Billing · No Lock-in'}
                    </span>
                  </div>

                  {/* Diff Tag Header */}
                  <div className="mb-4 pb-2 border-b border-slate-100">
                    <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                      WHAT'S INCLUDED:
                    </span>
                  </div>

                  {/* Bullet Features with Logo Teal Checks */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-900">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-bold text-slate-900">Admin Web Panel</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-900">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-bold text-slate-900">Teacher & Parent Web Panel (Browser)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-200">
                      <XCircle size={16} className="text-slate-400 stroke-[2.5] shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium text-xs">Student Mobile App: Not Included (Web Access Only)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-900">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-bold text-slate-900">Unlimited Students</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-medium text-slate-900">Role-Based Staff Access (Multi-Faculty)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span>Live Classes (Zoom & Meet Sync)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span>Daily Attendance & QR ID Cards</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span>CBT Online Exam Simulator (Web)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span>Course Selling Storefront (0% cut)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span>15 GB Storage (~150 hrs lectures)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span>Automated WhatsApp Fee Reminders</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#009FA8] stroke-[3] shrink-0 mt-0.5" />
                      <span>0% Platform Commission</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openDemoModal('growth')}
                    className="w-full py-3.5 rounded-xl bg-[#004098] hover:bg-[#003070] text-white font-bold text-sm text-center shadow-sm block transition-all cursor-pointer"
                  >
                    Get Started Free
                  </button>
                  <button
                    type="button"
                    onClick={() => openDemoModal('growth')}
                    className="w-full py-3 rounded-xl border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold text-sm text-center block transition-all cursor-pointer"
                  >
                    Book a Live Demo
                  </button>
                </div>
              </div>
            )
          })()}

          {/* 2. PRO SOLUTIONS PLAN CARD (Hero Centerpiece - Dark Card with ★ MOST POPULAR) */}
          {(() => {
            const plan = plans.find(p => p.id === 'pro') || plans[1]
            const price = billingCycle === 'YEARLY' ? plan.annualPrice : plan.monthlyPrice
            return (
              <div className="rounded-3xl p-7 sm:p-8 bg-[#071326] border-2 border-[#009FA8]/60 flex flex-col justify-between shadow-2xl transition-all relative scale-[1.03] z-10 text-white">
                {/* Top Floating Badge */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-[#009FA8] text-white font-extrabold text-[11px] px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1.5">
                    <span>★</span>
                    <span>MOST POPULAR</span>
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2.5 mb-2 mt-1">
                    <div className="w-8 h-8 rounded-lg bg-[#004098] text-white flex items-center justify-center shrink-0">
                      <Building2 size={16} />
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">Pro Solutions</h3>
                  </div>
                  <p className="text-xs text-slate-300 min-h-[38px] leading-relaxed">
                    Staff Mobile APKs + Your Own Branded Student App published on Google Play Store.
                  </p>

                  <div className="mt-5 mb-3">
                    {billingCycle === 'YEARLY' && (
                      <span className="text-xs text-slate-500 font-medium line-through block mb-1">
                        ₹2,999/month
                      </span>
                    )}
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-5xl sm:text-6xl font-black text-[#00D2D3] tracking-tight">
                        ₹{price.toLocaleString()}
                      </span>
                      <div className="text-xs text-slate-400 font-medium leading-tight">
                        <span>/month</span>
                        <span className="block text-[11px] text-slate-500">
                          {billingCycle === 'YEARLY' ? 'paid annually' : 'paid monthly'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Highlight Info Box (like reference image) */}
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-[#00D2D3] flex items-center justify-between mb-6">
                    <span>{billingCycle === 'YEARLY' ? '★ ₹9,599 Play Store Setup Waived (100% Free)' : 'Min. Billed ₹2,999/Month + One-Time Setup'}</span>
                  </div>

                  {/* Sub-tag & Diff Header */}
                  <div className="mb-2">
                    <span className="text-[11px] font-bold text-[#38BDF8] uppercase tracking-wider block">
                      → Everything in Growth, plus:
                    </span>
                  </div>
                  <div className="mb-4 pb-2 border-b border-slate-700/80">
                    <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                      PRO APK & PLAY STORE SUITE:
                    </span>
                  </div>

                  {/* Bullet Features with Glowing Cyan Checks */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white bg-white/10 p-2.5 rounded-xl border border-white/15">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-white block">Your Own Student App on Google Play Store</span>
                        <span className="text-[11px] font-semibold text-[#00D2D3]">
                          {billingCycle === 'YEARLY' ? '₹9,599 Setup Fee Waived (100% Free)' : 'One-time ₹9,599 App Setup Fee'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-bold text-white">Teacher & Parent Mobile App (Android APK)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-bold text-white">Admin Management Mobile App (Android APK)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span>Biometric Machine Attendance Sync</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span>Connect Custom Domain (yourcoaching.com)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span>35 GB Storage (~350 hrs lectures)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-medium text-white">Granular Staff Permissions (No Fee Leak)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span>Automated WhatsApp & App Alerts</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span>Student Error Notebook & Analytics</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span>AI Doubt Solver for Students</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <Check size={16} className="text-[#00D2D3] stroke-[3] shrink-0 mt-0.5" />
                      <span>Priority Dedicated VIP Support</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openCheckoutModal('pro')}
                    className="w-full py-3.5 rounded-xl bg-[#009FA8] hover:bg-[#00878F] text-white font-extrabold text-sm text-center shadow-lg block transition-all cursor-pointer"
                  >
                    Buy Now
                  </button>
                  <button
                    type="button"
                    onClick={() => openDemoModal('pro')}
                    className="w-full py-3 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 font-bold text-sm text-center block transition-all cursor-pointer"
                  >
                    Try It Free
                  </button>
                </div>
              </div>
            )
          })()}

          {/* 3. CUSTOM (Clean White Card) */}
          {(() => {
            const plan = plans.find(p => p.id === 'custom') || plans.find(p => p.id === 'enterprise') || plans[2]
            return (
              <div className="rounded-3xl p-7 sm:p-8 bg-white border border-slate-200 text-slate-900 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-2 mt-1">
                    Custom Quote
                  </h3>
                  <p className="text-xs text-slate-500 min-h-[38px] leading-relaxed">
                    Custom setup for multi-campus coaching institutes, franchise networks, and universities.
                  </p>

                  <div className="mt-5 mb-3">
                    <span className="text-xs font-semibold text-slate-400 block mb-1 uppercase tracking-wider">Custom Tailored Pricing</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                        Custom Quote
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium block mt-1.5">
                      Tailored to your campus size, students & custom modules
                    </span>
                  </div>

                  {/* Highlight Info Box (like reference image) */}
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center justify-between mb-6">
                    <span>Unlimited Students & Multi-Campus Branches</span>
                  </div>

                  {/* Sub-tag & Diff Header */}
                  <div className="mb-2">
                    <span className="text-[11px] font-bold text-[#004098] uppercase tracking-wider block">
                      → Everything in Pro, plus:
                    </span>
                  </div>
                  <div className="mb-4 pb-2 border-b border-slate-100">
                    <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                      ENTERPRISE FEATURES:
                    </span>
                  </div>

                  {/* Bullet Features with Royal Blue Checks */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-900">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span className="font-bold text-[#004098]">Play Store Android App + Apple iOS App</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span>Custom APKs for Multi-Branch Admins & Staff</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span>Free Custom Domain Included (.com / .in)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span>Scalable Cloud Storage (100 GB to Multi-TB)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span>Custom Payment Gateway (Direct T+0 Settlement)</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span>Multi-Campus Franchise Admin Control</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span>Dedicated Account Manager & 24/7 SLA</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check size={16} className="text-[#004098] stroke-[3] shrink-0 mt-0.5" />
                      <span>Custom ERP & API Integrations</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openDemoModal('custom')}
                    className="w-full py-4 rounded-xl bg-slate-900 hover:bg-black text-white font-extrabold text-sm text-center shadow-md block transition-all cursor-pointer"
                  >
                    Contact Enterprise
                  </button>
                </div>
              </div>
            )
          })()}

        </div>

        {/* Quick helper link to jump down to comparison */}
        <div className="mt-8 text-center">
          <a
            href="#compare"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#173F8A] hover:text-blue-800 transition-colors bg-blue-50/80 hover:bg-blue-100/80 px-4 py-2 rounded-full border border-blue-200/60"
          >
            <span>Compare all features side-by-side in the detailed matrix</span>
            <ChevronDown size={15} />
          </a>
        </div>
      </section>

      {/* ── Section 3: Formstack-Style "Compare Features" Table (Image 3) ── */}
      <section id="compare" className="py-20 bg-white border-t border-slate-200 scroll-mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header & Toggle */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 tracking-tight">
              Compare Features
            </h2>
            
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-full border border-slate-200 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setBillingCycle('YEARLY')}
                  className={`px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
                    billingCycle === 'YEARLY'
                      ? 'bg-[#101828] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 font-medium'
                  }`}
                >
                  Annually
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('MONTHLY')}
                  className={`px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
                    billingCycle === 'MONTHLY'
                      ? 'bg-[#101828] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 font-medium'
                  }`}
                >
                  Monthly
                </button>
              </div>

              <div className="text-xs text-slate-500 font-medium">
                * All plans include <strong className="text-slate-900">Unlimited Students & Branches</strong> with zero extra fees
              </div>
            </div>
          </div>

          {/* Formstack Clean Table Container */}
          <div className="border-t border-slate-200">
            {/* Sticky Table Header (Growth, Pro Solutions, Custom) */}
            <div className="grid grid-cols-10 py-6 border-b border-slate-200 text-center items-end bg-white">
              <div className="col-span-4 text-left font-bold text-slate-400 uppercase text-xs tracking-wider">
                Capabilities
              </div>

              {/* Growth Column */}
              <div className="col-span-2 px-2">
                <h4 className="font-bold text-base text-slate-900">Growth</h4>
                <p className="text-[11px] font-bold text-emerald-600 mt-0.5">
                  {plans[0].annualPrice === 0 && plans[0].monthlyPrice === 0
                    ? 'Free (₹0/mo)'
                    : `₹${billingCycle === 'YEARLY' ? plans[0].annualPrice : plans[0].monthlyPrice}/mo`}
                </p>
                <p className="text-[10px] text-slate-400 mb-3">
                  {plans[0].annualPrice === 0 && plans[0].monthlyPrice === 0
                    ? 'free forever'
                    : billingCycle === 'YEARLY' ? 'paid annually' : 'paid monthly'}
                </p>
                <Link
                  to="/book-demo?plan=growth"
                  className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-black text-white text-xs font-bold inline-block shadow-2xs transition-all"
                >
                  Start Free
                </Link>
              </div>

              {/* Pro Column */}
              <div className="col-span-2 px-2">
                <h4 className="font-bold text-base text-[#004098]">Pro Solutions</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  ₹{billingCycle === 'YEARLY' ? plans[1].annualPrice : plans[1].monthlyPrice}/mo
                </p>
                <p className="text-[10px] text-slate-400 mb-3">
                  {billingCycle === 'YEARLY' ? 'paid annually' : 'paid monthly'}
                </p>
                <Link
                  to="/book-demo?plan=pro"
                  className="px-4 py-1.5 rounded-lg bg-[#004098] hover:bg-[#00337A] text-white text-xs font-bold inline-block shadow-2xs transition-all"
                >
                  Buy Now
                </Link>
              </div>

              {/* Custom Column */}
              <div className="col-span-2 px-2">
                <h4 className="font-bold text-base text-slate-900">Custom</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Custom Quote
                </p>
                <p className="text-[10px] text-slate-400 mb-3">Tailored to Scale</p>
                <Link
                  to="/book-demo?plan=custom"
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-black text-white text-xs font-bold inline-block shadow-2xs transition-all"
                >
                  Contact Enterprise
                </Link>
              </div>
            </div>

            {/* Unified Feature Matrix by Category (Zero Duplicates, Formstack Clean Design) */}
            <div className="divide-y divide-slate-200">
              {comparisonSections.map((sec, secIdx) => {
                const SecIcon = sec.icon
                return (
                  <div key={secIdx}>
                    <div className="bg-slate-50 px-4 py-3 flex items-center gap-2 border-y border-slate-200 text-slate-900 font-extrabold text-xs sm:text-sm">
                      <SecIcon size={16} className="text-[#004098]" />
                      <span>{sec.category}</span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {sec.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="grid grid-cols-10 py-3.5 px-2 text-xs items-center hover:bg-slate-50/60 transition-colors"
                        >
                          <div className="col-span-4 pr-3">
                            <span className="font-semibold text-slate-900 block text-xs sm:text-sm">
                              {item.name}
                            </span>
                            <span className="text-[11px] text-slate-500 hidden sm:block mt-0.5">
                              {item.desc}
                            </span>
                          </div>

                          <div className="col-span-2 text-center text-slate-700 font-medium">
                            {typeof item.growth === 'boolean' ? (
                              item.growth ? (
                                <CheckCircle2 className="w-5 h-5 text-[#009FA8] mx-auto" />
                              ) : (
                                <XCircle className="w-5 h-5 text-slate-300 mx-auto" />
                              )
                            ) : (
                              <span className="text-slate-800 font-bold">{item.growth}</span>
                            )}
                          </div>

                          <div className="col-span-2 text-center text-slate-700 font-medium">
                            {typeof item.pro === 'boolean' ? (
                              item.pro ? (
                                <CheckCircle2 className="w-5 h-5 text-[#004098] mx-auto" />
                              ) : (
                                <XCircle className="w-5 h-5 text-slate-300 mx-auto" />
                              )
                            ) : (
                              <span className="text-[#004098] font-bold">{item.pro}</span>
                            )}
                          </div>

                          <div className="col-span-2 text-center text-slate-700 font-medium">
                            {typeof item.enterprise === 'boolean' ? (
                              item.enterprise ? (
                                <CheckCircle2 className="w-5 h-5 text-slate-900 mx-auto" />
                              ) : (
                                <XCircle className="w-5 h-5 text-slate-300 mx-auto" />
                              )
                            ) : (
                              <span className="text-slate-900 font-bold">{item.enterprise}</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 4: Social Proof & Trusted Institutes ── */}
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
