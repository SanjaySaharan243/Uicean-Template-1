import React, { useState } from 'react';
import { ArrowRight, ArrowUp, Check, ShieldCheck, Star } from 'lucide-react';

interface FinalCtaAndFooterProps {
  onOpenInfo: (key: 'privacy' | 'terms' | 'research' | 'contact') => void;
  onOpenVideo: () => void;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onOpenInfo,
  onOpenVideo,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Final CTA Banner */}
      <section aria-label="Start sustainable pacing" className="final-cta-gradient py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-white/80 mb-3">
                Ready to feel rested at 6 PM?
              </p>
              <h2
                className="font-serif text-white leading-[1.08] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.6rem)' }}
              >
                Stop running on empty.{' '}
                <span className="italic">Work at a human pace.</span>
              </h2>
              <p className="mt-4 max-w-[500px] text-[15.5px] leading-[1.65] text-white/82">
                Join 50,000+ engineers, educators, and team leads protecting their
                stamina every week. Free forever on Essential — start in two minutes.
              </p>
            </div>

            <div className="lg:col-span-5">
              {submitted ? (
                <div className="rounded-[24px] bg-white/14 backdrop-blur-md p-6 border border-white/25">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF38B] text-[#141413] mb-3">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[18px] font-medium text-white">
                    Your starter guide is on the way.
                  </h3>
                  <p className="mt-1.5 text-[14px] text-white/82">
                    We sent your Lento access link to{' '}
                    <span className="font-medium text-white">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEmail('');
                    }}
                    className="mt-4 text-[13px] font-medium text-white underline underline-offset-4 hover:text-[#DDF38B] transition-colors"
                  >
                    Use a different email
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-[24px] bg-white/12 backdrop-blur-md p-6 border border-white/22"
                >
                  <label
                    htmlFor="final-cta-email"
                    className="block text-[13.5px] font-medium text-white mb-2.5"
                  >
                    Receive your personal energy rhythm link
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      id="final-cta-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@company.com"
                      className="flex-1 rounded-full bg-white px-5 py-3 text-[14px] text-[#141413] placeholder:text-[#7B7973] focus:outline-none focus:ring-2 focus:ring-[#DDF38B]"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141413] px-6 py-3 text-[14px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Start free</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  {error && (
                    <p className="mt-2.5 text-[12.5px] text-[#FFD4B2]">{error}</p>
                  )}
                  <p className="mt-3 text-[12px] text-white/72">
                    No credit card required · 14-day Rhythm Pro trial included
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Summary Buildup */}
      <footer className="bg-[#F9F8F6] border-t border-[#141413]/8 pt-16 pb-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#141413]/10">
            <div className="md:col-span-4 space-y-4">
              <a
                href="#top"
                className="inline-block text-[22px] font-bold tracking-tight text-[#141413]"
              >
                Lento<span className="font-normal">°</span>
              </a>
              <p className="max-w-[295px] text-[14px] leading-[1.6] text-[#5F5E58]">
                Sustainable daily pacing built to protect mental energy, reduce
                meeting fatigue, and keep evenings genuinely yours.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <div className="rounded-xl bg-white px-3.5 py-2.5 border border-[#141413]/8">
                  <div className="flex items-center gap-1 text-[#0B7A53]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-[11.5px] font-medium text-[#141413] tabular-nums">
                    4.9 / 5 · 3,240+ reviews
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[12px] text-[#5F5E58]">
                  <ShieldCheck className="h-4.5 w-4.5 text-[#141413] shrink-0" aria-hidden="true" />
                  <span>Private on-device logs<br />Never shared with employers</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-[13px] font-semibold text-[#141413] mb-4">
                Practices
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#5F5E58]">
                <li>
                  <a href="#solution" className="hover:text-[#141413] transition-colors">
                    Energy planner
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#141413] transition-colors">
                    Breath resets
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#141413] transition-colors">
                    Method
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#141413] transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-[13px] font-semibold text-[#141413] mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#5F5E58]">
                <li>
                  <a href="#problem" className="hover:text-[#141413] transition-colors">
                    Why pacing matters
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#141413] transition-colors">
                    Member stories
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#141413] transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenVideo}
                    className="hover:text-[#141413] transition-colors text-left"
                  >
                    Watch walkthrough
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-[13px] font-semibold text-[#141413] mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#5F5E58]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('research')}
                    className="hover:text-[#141413] transition-colors text-left"
                  >
                    Research notes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('privacy')}
                    className="hover:text-[#141413] transition-colors text-left"
                  >
                    Wellbeing privacy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('terms')}
                    className="hover:text-[#141413] transition-colors text-left"
                  >
                    Terms of service
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-[13px] font-semibold text-[#141413] mb-4">
                Studio
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#5F5E58]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="hover:text-[#141413] transition-colors text-left"
                  >
                    Contact support
                  </button>
                </li>
                <li>
                  <span className="text-[#7B7973]">Stockholm · Remote</span>
                </li>
                <li>
                  <a
                    href="mailto:hello@lento.health"
                    className="hover:text-[#141413] transition-colors"
                  >
                    hello@lento.health
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#6E6C66]">
            <p>© 2026 Lento Wellness Lab. All rights reserved.</p>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-medium text-[#141413] hover:text-[#47580C] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
