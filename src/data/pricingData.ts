export interface PricingPlan {
  id: string
  tierCode: 'FREE_FOREVER' | 'GROWTH' | 'CUSTOM'
  name: string
  badge: string
  badgeClass: string
  subtitle: string
  monthlyPrice: number
  annualPrice: number
  studentsCap: string
  branchesText: string
  staffText: string
  storageText: string
  maxFileSizeText: string
  aiTokensText: string
  bandwidthText: string
  whatsappText: string
  commissionBadge: string
  commissionSub: string
  allowCustomDomain: boolean
  showPoweredByBadge: boolean
  allowWhiteLabelApp: boolean
  isPopular: boolean
  isEnterprise: boolean
  cardBorder: string
  ctaText: string
  ctaClass: string
  ctaLink: string
  diffTag: string
  features: string[]
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    tierCode: 'FREE_FOREVER',
    name: 'Starter',
    badge: 'Free Forever',
    badgeClass: 'bg-teal-50 text-[#009FA8] border border-teal-200 font-bold',
    subtitle: 'Everything a solo teacher or new coaching needs to go digital with zero monthly cost.',
    monthlyPrice: 0,
    annualPrice: 0,
    studentsCap: '50 Active Students',
    branchesText: '1 Branch',
    staffText: '2 Staff Logins',
    storageText: '500 MB Storage (5 MB max/file)',
    maxFileSizeText: '5 MB max/file',
    aiTokensText: '25,000 AI Tokens/mo',
    bandwidthText: '500 MB Cloud Storage',
    whatsappText: '1-Click WhatsApp Reminder',
    commissionBadge: '0% Commission',
    commissionSub: 'Direct UPI & Bank Settlement',
    allowCustomDomain: false,
    showPoweredByBadge: true,
    allowWhiteLabelApp: false,
    isPopular: false,
    isEnterprise: false,
    cardBorder: 'border-slate-200 hover:border-slate-300 bg-white shadow-sm',
    ctaText: 'Start Free',
    ctaClass: 'bg-[#004098] hover:bg-[#003070] text-white shadow-sm',
    ctaLink: '/create-coaching',
    diffTag: "WHAT'S INCLUDED:",
    features: [
      'Up to 50 Active Students (Archived records free)',
      '1 Campus Branch & 2 Staff Logins',
      '500 MB Cloud Storage (5 MB max/file)',
      '25,000 AI Tokens/month',
      'Instant Coaching Website (Powered by Cestrix badge)',
      'Universal Student App + Web Portal Access',
      'Daily Attendance, Fee Receipts & CBT Exams',
      '0% Platform Commission'
    ]
  },
  {
    id: 'growth',
    tierCode: 'GROWTH',
    name: 'Growth',
    badge: 'Most Popular',
    badgeClass: 'bg-[#009FA8] text-white font-bold',
    subtitle: 'Scale your institute with custom domain branding, higher capacity, and zero Cestrix badge.',
    monthlyPrice: 1499,
    annualPrice: 1199,
    studentsCap: '1,000 Active Students',
    branchesText: '3 Branches',
    staffText: '15 Staff Logins',
    storageText: '15 GB Storage (20 MB max/file)',
    maxFileSizeText: '20 MB max/file',
    aiTokensText: '500,000 AI Tokens/mo',
    bandwidthText: '15 GB Cloud Storage',
    whatsappText: 'Automated WhatsApp & App Alerts',
    commissionBadge: '0% Commission',
    commissionSub: 'Direct UPI & Bank Settlement',
    allowCustomDomain: true,
    showPoweredByBadge: false,
    allowWhiteLabelApp: false,
    isPopular: true,
    isEnterprise: false,
    cardBorder: 'border-2 border-[#009FA8]/50 bg-[#0B1528] text-white shadow-2xl',
    ctaText: 'Start Free & Upgrade',
    ctaClass: 'bg-[#009FA8] hover:bg-[#00878F] text-white shadow-md',
    ctaLink: '/create-coaching?intent=upgrade_growth',
    diffTag: '→ EVERYTHING IN STARTER, PLUS:',
    features: [
      'Up to 1,000 Active Students',
      '3 Campus Branches & 15 Staff Logins',
      '15 GB Cloud Storage (20 MB max/file)',
      '500,000 AI Tokens/month (Doubt Solver & Question AI)',
      'Connect Custom Domain (yourcoaching.com)',
      '100% Badge-Free Websites & Fee Receipts',
      'DRM Lecture Protection & Rank Analytics',
      'Priority Support & 0% Platform Commission'
    ]
  },
  {
    id: 'custom',
    tierCode: 'CUSTOM',
    name: 'Institute',
    badge: 'Custom Pricing',
    badgeClass: 'bg-slate-100 text-slate-800 border border-slate-200 font-bold',
    subtitle: 'White-label Play Store apps, unlimited capacity, and dedicated infrastructure for multi-campus institutes.',
    monthlyPrice: 0,
    annualPrice: 0,
    studentsCap: 'Unlimited Students',
    branchesText: 'Unlimited Branches',
    staffText: 'Unlimited Staff Logins',
    storageText: '100 GB Storage (50 MB max/file)',
    maxFileSizeText: '50 MB max/file',
    aiTokensText: '2,000,000 AI Tokens/mo',
    bandwidthText: '100 GB+ Scalable Storage',
    whatsappText: 'Custom High-Volume Gateway',
    commissionBadge: '0% Commission',
    commissionSub: 'Direct T+0 Bank Settlement',
    allowCustomDomain: true,
    showPoweredByBadge: false,
    allowWhiteLabelApp: true,
    isPopular: false,
    isEnterprise: true,
    cardBorder: 'border-slate-200 hover:border-slate-300 bg-white text-slate-900 shadow-sm',
    ctaText: 'Contact Sales',
    ctaClass: 'bg-slate-900 hover:bg-black text-white shadow-md',
    ctaLink: '/book-demo?plan=custom',
    diffTag: '→ EVERYTHING IN GROWTH, PLUS:',
    features: [
      'Unlimited Active Students, Branches & Staff Logins',
      '100 GB Cloud Storage (50 MB max/file, custom overrides)',
      '2,000,000 AI Tokens/month',
      'Branded White-Label Mobile App (Play Store / App Store)',
      'Custom Domain Included & Badge-Free Experience',
      'Custom Payment Gateway (Direct T+0 Settlement)',
      'Multi-Campus Franchise Control & Dedicated SLA',
      'Custom ERP & API Integrations'
    ]
  }
]
