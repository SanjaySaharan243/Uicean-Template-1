import React, { useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Play,
  Plus,
  Sparkles,
} from 'lucide-react';
import { HERO_AVATARS, MEDIA_ASSETS } from '../data/lentoData';

interface HeroSectionProps {
  onOpenSignup: (plan?: 'free' | 'pro') => void;
  onOpenVideo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenSignup,
  onOpenVideo,
}) => {
  const [artFailed, setArtFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F9F8F6] lg:min-h-[calc(100svh-60px)] flex flex-col justify-between pt-5 sm:pt-7 lg:pt-6"
    >
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 flex-1 flex flex-col justify-between">
        {/* Rotating Circular Seal (Desktop upper right) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex absolute right-8 top-2 h-20 w-20 items-center justify-center select-none pointer-events-none"
        >
          <svg
            viewBox="0 0 120 120"
            className="h-20 w-20 animate-spin-slow text-[#5F5E58]"
          >
            <defs>
              <path
                id="lentoSealPath"
                d="M 60, 60 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="9.2"
              fontWeight="500"
              letterSpacing="2.3"
              className="font-sans"
            >
              <textPath href="#lentoSealPath" startOffset="0%">
                WORK AT A HUMAN PACE · EVERYDAY ·
              </textPath>
            </text>
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="absolute h-4 w-4 text-[#141413]"
            fill="currentColor"
          >
            <path d="M12 1.5l2.2 8.3L22.5 12l-8.3 2.2L12 22.5l-2.2-8.3L1.5 12l8.3-2.2L12 1.5z" />
          </svg>
        </div>

        {/* Center Headline Stack */}
        <div className="relative z-20 mx-auto max-w-[680px] text-center">
          <h1
            className="font-serif text-[#141413] leading-[1.03] tracking-[-0.025em] font-normal"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
          >
            Protect your energy
            <br />
            <span className="italic font-normal">not just your calendar.</span>
          </h1>

          <p className="mx-auto mt-3.5 max-w-[460px] text-[14px] sm:text-[15px] leading-[1.52] text-[#5F5E58]">
            Lento helps you prevent screen fatigue, balance daily cognitive load,
            and finish every workday with energy left for real life.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenSignup('free')}
              className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-[13.5px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-all duration-150 shadow-[0_10px_24px_-10px_rgba(20,20,19,0.42)] whitespace-nowrap shrink-0"
            >
              <span>Start your rhythm</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenVideo}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141413] border border-[#141413]/12 hover:border-[#141413]/28 hover:bg-[#FAF9F6] transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#141413] text-white">
                <Play className="h-2 w-2 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span>Watch walkthrough</span>
            </button>
          </div>
        </div>

        {/* Seamless Embedded Hero Visual Stage */}
        <div className="relative mx-auto mt-3 lg:mt-2 w-full flex-1 flex items-end justify-center min-h-[260px]">
          {/* Outer Left Floating Card */}
          <div className="hidden xl:block absolute left-4 -top-12 w-[184px] -rotate-[6deg] rounded-[20px] bg-white p-4 border border-[#141413]/6 shadow-[0_20px_44px_-22px_rgba(20,20,19,0.14)] animate-float-slow z-20">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F0EC] text-[#141413]">
              <BatteryCharging className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="text-[14px] font-medium leading-[1.28] text-[#141413]">
              Spot fatigue early.
            </p>
            <p className="mt-1.5 text-[12px] leading-[1.45] text-[#6E6C66]">
              Catch overload dips before afternoon burnout hits.
            </p>
          </div>

          {/* Outer Right Floating Card */}
          <div className="hidden xl:block absolute right-4 -top-4 w-[184px] rotate-[5deg] rounded-[20px] bg-white p-4 border border-[#141413]/6 shadow-[0_20px_44px_-22px_rgba(20,20,19,0.14)] animate-float-slow-alt z-20">
            <div className="mb-3 flex items-center -space-x-2">
              {HERO_AVATARS.slice(0, 3).map((person) => (
                <span
                  key={person.initials}
                  style={{ backgroundColor: person.bg, color: person.fg }}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[9.5px] font-semibold"
                  title={person.name}
                >
                  {person.initials}
                </span>
              ))}
              <button
                type="button"
                onClick={() => onOpenSignup('free')}
                aria-label="Join Lento community"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F2F0EC] text-[#141413] hover:bg-[#E5E2D9] transition-colors"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
            <p className="text-[14px] font-medium leading-[1.28] text-[#141413]">
              Protect real rest.
            </p>
            <p className="mt-1.5 text-[12px] leading-[1.45] text-[#6E6C66]">
              Gentle shutdown boundaries for calmer nights.
            </p>
          </div>

          {/* Subtle connector hairlines leading from outer cards to the artwork's built-in curves */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            fill="none"
            className="pointer-events-none hidden xl:block absolute inset-0 h-full w-full"
          >
            <path
              d="M 160 112 C 190 190, 232 215, 290 212"
              stroke="rgba(20,20,19,0.12)"
              strokeWidth="1"
            />
            <path
              d="M 1038 148 C 1002 205, 962 224, 905 220"
              stroke="rgba(20,20,19,0.12)"
              strokeWidth="1"
            />
          </svg>

          {/* Direct User-Provided Portrait Artwork — scaled to fit cleanly above the fold */}
          <div className="relative z-10 mx-auto w-full max-w-[660px] flex items-end justify-center">
            {!artFailed ? (
              <img
                src={MEDIA_ASSETS.heroProvidedArt}
                alt="Calm monochrome portrait surrounded by translucent Focus, Ideas, and Plan cards"
                referrerPolicy="no-referrer"
                onError={() => setArtFailed(true)}
                className="hero-embedded-art block w-full h-auto max-h-[340px] sm:max-h-[400px] lg:max-h-[min(51svh,440px)] object-contain object-bottom select-none pointer-events-none"
              />
            ) : (
              <div className="my-10 flex h-[280px] w-[260px] flex-col items-center justify-center rounded-t-full bg-[#ECEAE4] text-[#5F5E58]">
                <Sparkles className="h-8 w-8 mb-2 opacity-60" />
                <span className="text-sm font-serif italic">Restored attention</span>
              </div>
            )}
          </div>

          {/* Lower-Left Social Proof */}
          <div className="hidden lg:block absolute left-0 bottom-7 z-20">
            <span className="block h-px w-6 bg-[#141413]/30 mb-2.5" aria-hidden="true" />
            <p className="max-w-[175px] text-[12.5px] leading-[1.4] text-[#5F5E58]">
              Helping <span className="font-semibold text-[#141413] tabular-nums">50,000+</span>{' '}
              people work without burning out.
            </p>
            <div className="mt-2.5 flex items-center -space-x-2">
              {HERO_AVATARS.map((person) => (
                <span
                  key={person.initials}
                  style={{ backgroundColor: person.bg, color: person.fg }}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F9F8F6] text-[9.5px] font-semibold"
                  title={person.name}
                >
                  {person.initials}
                </span>
              ))}
              <button
                type="button"
                onClick={() => onOpenSignup('free')}
                aria-label="Start free with Lento"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F9F8F6] bg-white text-[#141413] hover:bg-[#F2F0EC] transition-colors"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Lower-Right Motto */}
          <div className="hidden lg:flex absolute right-0 bottom-7 flex-col items-end text-right z-20">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#141413] mb-2.5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 1.5l2.2 8.3L22.5 12l-8.3 2.2L12 22.5l-2.2-8.3L1.5 12l8.3-2.2L12 1.5z" />
            </svg>
            <span className="block h-px w-6 bg-[#141413]/30 mb-2" aria-hidden="true" />
            <p className="text-[12.5px] leading-[1.38] text-[#5F5E58]">
              Less urgency.
              <br />
              <span className="text-[#141413] font-medium">Better work.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom hairline anchoring hero directly to Companies strip */}
      <div className="border-b border-[#141413]/8" />
    </section>
  );
};
