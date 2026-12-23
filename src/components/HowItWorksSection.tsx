import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, MEDIA_ASSETS } from '../data/lentoData';

interface HowItWorksSectionProps {
  onOpenSignup: (plan?: 'free' | 'pro') => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  onOpenSignup,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HOW_IT_WORKS_STEPS[activeIndex];

  return (
    <section id="how-it-works" className="bg-[#F9F8F6] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[620px]">
          <p className="text-[13px] font-medium text-[#6E6C66] mb-3">
            The Lento method · 3 gentle steps
          </p>
          <h2
            className="font-serif text-[#141413] leading-[1.1] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.15rem)' }}
          >
            From drained evenings to{' '}
            <span className="italic">sustainable days.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`w-full rounded-[24px] p-6 text-left transition-all duration-200 border ${
                      isActive
                        ? 'bg-white border-[#141413]/15 shadow-[0_18px_40px_-24px_rgba(20,20,19,0.14)]'
                        : 'bg-transparent border-[#141413]/8 hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-mono text-[13px] tabular-nums mt-0.5 transition-colors ${
                          isActive ? 'text-[#141413] font-medium' : 'text-[#85837C]'
                        }`}
                      >
                        {item.step}.
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[18px] font-medium text-[#141413]">
                          {item.title}
                        </h3>
                        {isActive ? (
                          <div className="mt-2.5 animate-modal-in">
                            <p className="text-[14.5px] leading-[1.6] text-[#5F5E58]">
                              {item.description}
                            </p>
                            <p className="mt-3 text-[12.5px] text-[#7B7973]">
                              {item.detail}
                            </p>
                          </div>
                        ) : (
                          <p className="mt-1 text-[13.5px] text-[#7B7973]">
                            {item.headline}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenSignup('free')}
                className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-[14px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start your steady rhythm</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative overflow-hidden rounded-[28px] border border-[#141413]/8 bg-[#ECEAE4] min-h-[380px] flex flex-col justify-end">
            <img
              src={MEDIA_ASSETS.howItWorksMobile}
              alt="Matte black smartphone resting calmly on pale travertine stone beside stylus"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141413]/55 via-[#141413]/10 to-transparent"
            />

            <div
              key={current.step}
              className="relative z-10 m-5 sm:m-7 rounded-[22px] bg-white/95 backdrop-blur-md p-6 border border-white/80 shadow-[0_24px_48px_-20px_rgba(20,20,19,0.28)] animate-modal-in"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-semibold"
                  style={{ backgroundColor: current.accentBg, color: current.accentInk }}
                >
                  {current.previewTag}
                </span>
                <span className="font-mono text-[12px] text-[#7B7973] tabular-nums">
                  Step {current.step} / 03
                </span>
              </div>

              <h4 className="mt-4 text-[17px] font-medium text-[#141413]">
                {current.previewTitle}
              </h4>

              <div className="mt-3 space-y-2 border-t border-[#141413]/8 pt-3">
                {current.previewLines.map((line, i) => (
                  <p
                    key={i}
                    className={`text-[13.5px] leading-[1.5] ${
                      i === 0 ? 'text-[#141413]' : 'text-[#6E6C66]'
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
