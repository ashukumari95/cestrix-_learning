import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { PRICING_PLANS } from '../../data/pricingData'

export const PricingPreviewSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'YEARLY' | 'MONTHLY'>('YEARLY')

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#173F8A] bg-blue-50 px-3 py-1 rounded-full border border-blue-200/60">
            Transparent &amp; Scalable
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] text-[#0F172A] mt-4 tracking-tight font-normal">
            Flexible Plans for Growing Coaching Institutes.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
            Start free forever on Starter, upgrade to Growth when you scale, or go custom for white-label apps.
          </p>

          {/* Monthly / Yearly Toggle (Default Yearly) */}
          <div className="mt-7 inline-flex items-center p-1 bg-white rounded-full border border-slate-200 shadow-2xs">
            <button
              type="button"
              onClick={() => setBillingCycle('YEARLY')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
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
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                billingCycle === 'MONTHLY'
                  ? 'bg-[#004098] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch mt-10">
          {PRICING_PLANS.map((plan) => {
            const isGrowth = plan.id === 'growth'
            const activePrice = billingCycle === 'YEARLY' ? plan.annualPrice : plan.monthlyPrice

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col transition-all duration-300 ${
                  isGrowth
                    ? 'bg-[#071326] text-white border-2 border-[#009FA8]/70 shadow-2xl relative z-10'
                    : 'bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#009FA8] text-white font-extrabold text-[11px] px-4 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
                      <span>★</span>
                      <span>MOST POPULAR</span>
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        isGrowth ? 'bg-white/10 text-[#00D2D3] border border-white/10' : plan.badgeClass
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span className={`text-xs font-medium ${isGrowth ? 'text-slate-400' : 'text-slate-500'}`}>
                      {plan.branchesText}
                    </span>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isGrowth ? 'text-white' : 'text-slate-900'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm mt-2 min-h-[42px] leading-relaxed ${isGrowth ? 'text-slate-300' : 'text-slate-600'}`}>
                    {plan.subtitle}
                  </p>

                  <div className="mt-5 mb-5 min-h-[72px]">
                    {plan.isEnterprise ? (
                      <>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                            Custom Pricing
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 font-medium mt-1.5">
                          Tailored for large &amp; multi-campus institutes
                        </div>
                      </>
                    ) : activePrice === 0 ? (
                      <>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl sm:text-5xl font-extrabold text-emerald-600 tracking-tight">
                            Free
                          </span>
                          <span className="text-sm font-semibold text-slate-500">
                            (₹0/mo)
                          </span>
                        </div>
                        <div className="text-xs font-semibold mt-1.5 text-[#009FA8]">
                          Free Forever · No Credit Card Required
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-baseline gap-1.5">
                          {billingCycle === 'YEARLY' && (
                            <span className="text-base text-slate-400 line-through mr-1">
                              ₹{plan.monthlyPrice.toLocaleString()}
                            </span>
                          )}
                          <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#00D2D3]">
                            ₹{activePrice.toLocaleString()}
                          </span>
                          <span className="text-sm font-medium text-slate-400">
                            /mo
                          </span>
                        </div>
                        <div className="text-xs font-semibold mt-1.5 text-[#00D2D3]">
                          {billingCycle === 'YEARLY'
                            ? `Billed yearly (Save 20%) · ₹${plan.monthlyPrice.toLocaleString()}/mo monthly`
                            : `Billed monthly · Save 20% on yearly (₹${plan.annualPrice.toLocaleString()}/mo)`}
                        </div>
                      </>
                    )}
                  </div>

                  {/* CTA Pill */}
                  <div className="mb-6">
                    <Link
                      to={plan.ctaLink}
                      className={`w-full py-3 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-1.5 ${
                        isGrowth
                          ? 'bg-[#009FA8] hover:bg-[#00878F] text-white shadow-lg'
                          : plan.id === 'starter'
                          ? 'bg-[#004098] hover:bg-[#003070] text-white shadow-sm'
                          : 'bg-slate-900 hover:bg-black text-white shadow-md'
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>

                  {/* Capacity Info Box */}
                  <div
                    className={`p-3.5 rounded-xl text-xs sm:text-[13px] space-y-1.5 mb-5 border ${
                      isGrowth ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-50 border-slate-200/80 text-slate-700'
                    }`}
                  >
                    <div className="flex justify-between">
                      <span className={isGrowth ? 'font-medium text-slate-300' : 'font-semibold text-slate-900'}>Students:</span>
                      <span className={`font-bold ${isGrowth ? 'text-[#00D2D3]' : 'text-[#004098]'}`}>{plan.studentsCap}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isGrowth ? 'font-medium text-slate-300' : 'font-semibold text-slate-900'}>Staff &amp; Branches:</span>
                      <span className={isGrowth ? 'text-white' : 'font-medium text-slate-800'}>{plan.staffText} · {plan.branchesText}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isGrowth ? 'font-medium text-slate-300' : 'font-semibold text-slate-900'}>Storage:</span>
                      <span className={isGrowth ? 'text-white' : 'font-medium text-slate-800'}>{plan.storageText}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isGrowth ? 'font-medium text-slate-300' : 'font-semibold text-slate-900'}>AI Quota:</span>
                      <span className={isGrowth ? 'font-bold text-[#00D2D3]' : 'font-semibold text-slate-800'}>{plan.aiTokensText}</span>
                    </div>
                  </div>

                  {/* Diff Tag */}
                  <div
                    className={`text-xs font-bold uppercase tracking-wider mb-3 pt-3.5 border-t ${
                      isGrowth ? 'border-slate-800 text-[#38BDF8]' : 'border-slate-200/80 text-slate-700'
                    }`}
                  >
                    {plan.diffTag}
                  </div>

                  {/* Features */}
                  <div className={`space-y-2.5 text-[13.5px] sm:text-sm ${isGrowth ? 'text-slate-200' : 'text-slate-700'}`}>
                    {plan.features.slice(0, 6).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isGrowth ? 'text-[#00D2D3]' : plan.id === 'starter' ? 'text-[#009FA8]' : 'text-[#004098]'
                          }`}
                        />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#173F8A] hover:underline"
          >
            <span>View full comparison matrix and FAQs on our dedicated Pricing Page</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
