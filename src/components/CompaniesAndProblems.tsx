import React, { useState } from 'react';
import { ArrowDownRight, Check, Minus, Plus } from 'lucide-react';
import { COMPANIES, PAIN_POINTS } from '../data/lentoData';

export const CompaniesAndProblems: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(PAIN_POINTS[0].id);

  return (
    <>
      {/* Section 2: Publications / Companies Strip */}
      <section aria-label="Featured publications" className="bg-[#F9F8F6] py-10 sm:py-12 border-b border-[#141413]/8">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-center text-[12px] font-medium text-[#7B7973] tracking-wide mb-7">
            Conversations on sustainable work & attention featured across
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center gap-y-6 gap-x-8 text-center">
            {COMPANIES.map((company) => (
              <div
                key={company.name}
                className={`text-[#141413]/55 hover:text-[#141413] transition-colors duration-200 select-none ${company.style}`}
              >
                {company.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Problem / Agitation Section */}
      <section id="problem" className="bg-[#F9F8F6] py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-[660px]">
            <p className="text-[13px] font-medium text-[#6E6C66] mb-3">
              The real cost of always-on work
            </p>
            <h2
              className="font-serif text-[#141413] leading-[1.1] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Why working harder stopped{' '}
              <span className="italic">working.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#5F5E58] max-w-[540px]">
              Chronic fatigue rarely comes from laziness or weak habits. It happens
              when modern schedules squeeze human attention without room to recover.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAIN_POINTS.map((point) => {
              const isExpanded = expandedId === point.id;
              return (
                <article
                  key={point.id}
                  className="flex flex-col rounded-[24px] bg-white p-7 border border-[#141413]/8 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(20,20,19,0.14)]"
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#141413]/8 pb-5">
                    <span className="font-mono text-[12px] text-[#7B7973] tabular-nums">
                      {point.index}.
                    </span>
                    <div className="text-right">
                      <p className="font-serif text-[28px] leading-none text-[#141413] tabular-nums">
                        {point.stat}
                      </p>
                      <p className="mt-1 text-[12px] text-[#6E6C66]">
                        {point.statLabel}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-6 text-[19px] font-medium leading-[1.3] text-[#141413]">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5F5E58] flex-1">
                    {point.summary}
                  </p>

                  {/* Interactive Before/After Comparison */}
                  <div className="mt-6 pt-5 border-t border-[#141413]/8">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : point.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between text-left text-[13px] font-medium text-[#141413] hover:text-[#47580C] transition-colors"
                    >
                      <span>{isExpanded ? 'Hide comparison' : 'See the shift'}</span>
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F2F0EC]">
                        {isExpanded ? (
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 space-y-3 text-[13px] leading-[1.55] animate-modal-in">
                        <div className="rounded-xl bg-[#F9F8F6] px-3.5 py-2.5 text-[#6E6C66]">
                          <span className="block text-[11px] font-medium text-[#85837C] mb-0.5">
                            Always-on day
                          </span>
                          {point.withoutLento}
                        </div>
                        <div className="rounded-xl bg-[#F3F8E0] px-3.5 py-2.5 text-[#2E3808]">
                          <span className="flex items-center gap-1 text-[11px] font-semibold text-[#47580C] mb-0.5">
                            <Check className="h-3 w-3" aria-hidden="true" />
                            With Lento
                          </span>
                          {point.withLento}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex justify-start sm:justify-end">
            <a
              href="#solution"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#141413] underline underline-offset-4 decoration-[#141413]/25 hover:decoration-[#141413] transition-colors"
            >
              <span>Test your daily cognitive load</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
