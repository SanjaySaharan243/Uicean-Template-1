import React, { useState } from 'react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, OBJECTIONS } from '../data/lentoData';

interface ObjectionsAndFaqProps {
  onOpenSignup: (plan?: 'free' | 'pro') => void;
}

export const ObjectionsAndFaq: React.FC<ObjectionsAndFaqProps> = ({
  onOpenSignup,
}) => {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-28 border-t border-[#141413]/8"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Part A: Objection Handling */}
        <div className="max-w-[620px]">
          <p className="text-[13px] font-medium text-[#6E6C66] mb-3">
            Honest answers
          </p>
          <h2
            className="font-serif text-[#141413] leading-[1.1] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
          >
            Common doubts about{' '}
            <span className="italic">slowing down.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {OBJECTIONS.map((obj) => (
            <div
              key={obj.title}
              className="flex flex-col justify-between rounded-[24px] bg-[#F9F8F6] p-7 border border-[#141413]/8"
            >
              <div>
                <h3 className="text-[18px] font-medium leading-[1.35] text-[#141413]">
                  {obj.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5F5E58]">
                  {obj.answer}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-[#141413]/8 text-[12.5px] font-medium text-[#47580C]">
                {obj.proof}
              </p>
            </div>
          ))}
        </div>

        {/* Part B: Simple Pricing */}
        <div id="pricing" className="mt-24 pt-20 border-t border-[#141413]/8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-[13px] font-medium text-[#6E6C66] mb-2">
                Simple plans
              </p>
              <h3
                className="font-serif text-[#141413] leading-[1.12] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
              >
                Start free. Upgrade when you want <span className="italic">automatic pacing.</span>
              </h3>
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-[#EEEDE8] p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  !annual
                    ? 'bg-white text-[#141413] shadow-[0_1px_3px_rgba(20,20,19,0.08)]'
                    : 'text-[#5F5E58] hover:text-[#141413]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  annual
                    ? 'bg-white text-[#141413] shadow-[0_1px_3px_rgba(20,20,19,0.08)]'
                    : 'text-[#5F5E58] hover:text-[#141413]'
                }`}
              >
                Annual · Save 25%
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col justify-between rounded-[26px] bg-[#F9F8F6] p-8 border border-[#141413]/8">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="text-[20px] font-medium text-[#141413]">Essential</h4>
                  <span className="text-[12.5px] text-[#7B7973]">Personal daily pace</span>
                </div>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-serif text-[44px] leading-none text-[#141413] tabular-nums">
                    $0
                  </span>
                  <span className="text-[14px] text-[#6E6C66]">forever</span>
                </div>
                <p className="mt-3 text-[14.5px] text-[#5F5E58]">
                  Build sustainable daily energy habits at zero cost.
                </p>

                <ul className="mt-6 space-y-2.5 text-[14px] text-[#141413]">
                  {[
                    'Daily energy check-ins & cognitive load meter',
                    'Guided 2m, 5m & 25m breath reset timers',
                    'Evening shutdown ritual checklist',
                    'Full local-first privacy & CSV export',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#47580C] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenSignup('free')}
                className="mt-8 w-full rounded-full bg-white py-3 text-[14px] font-medium text-[#141413] border border-[#141413]/14 hover:bg-[#F2F0EC] transition-colors"
              >
                Start with Essential
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-[26px] bg-[#141413] p-8 text-[#F9F8F6]">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="text-[20px] font-medium text-white">Rhythm Pro</h4>
                  <span className="text-[12.5px] text-[#DDF38B]">14-day free trial</span>
                </div>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-serif text-[44px] leading-none text-white tabular-nums">
                    {annual ? '$9' : '$12'}
                  </span>
                  <span className="text-[14px] text-[#F9F8F6]/70">
                    / month {annual ? 'billed annually' : 'billed monthly'}
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] text-[#F9F8F6]/75">
                  For heavy meeting weeks, remote teams, and cross-device calm boundaries.
                </p>

                <ul className="mt-6 space-y-2.5 text-[14px] text-[#F9F8F6]/92">
                  {[
                    'Everything in Essential, plus calendar load forecasting',
                    'Automatic meeting-buffer suggestions before overload',
                    'Cross-device evening shutdown & notification quiet mode',
                    'Monthly burnout trend digest & priority human support',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#DDF38B] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenSignup('pro')}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F9F8F6] py-3 text-[14px] font-medium text-[#141413] hover:bg-[#ECEAE4] transition-colors"
              >
                <span>Start 14-day Rhythm Pro trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Part C: FAQ Accordion */}
        <div className="mt-24 pt-20 border-t border-[#141413]/8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h3
              className="font-serif text-[#141413] leading-[1.15] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              Frequently asked <span className="italic">questions.</span>
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#5F5E58]">
              Clear answers before you begin. Reach our team directly anytime via
              the footer.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-medium text-[#141413] hover:text-[#47580C] transition-colors"
                  >
                    <span>{item.q}</span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2F0EC] text-[#141413]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-8 text-[14.5px] leading-[1.68] text-[#5F5E58] animate-modal-in">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
