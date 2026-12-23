import React, { useEffect, useMemo, useState } from 'react';
import {
  Laptop,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { MEDIA_ASSETS, PLAYBOOK_TIPS } from '../data/lentoData';

type ResetMode = 2 | 5 | 25;

const MODE_LABELS: Record<ResetMode, string> = {
  2: 'Quick breath reset',
  5: 'Midday nervous-system pause',
  25: 'Uninterrupted deep sprint',
};

export const FeaturesSection: React.FC = () => {
  const [resetMode, setResetMode] = useState<ResetMode>(2);
  const [secondsLeft, setSecondsLeft] = useState<number>(2 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [query, setQuery] = useState('');
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const selectMode = (mode: ResetMode) => {
    setIsRunning(false);
    setResetMode(mode);
    setSecondsLeft(mode * 60);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(resetMode * 60);
  };

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(
    secondsLeft % 60
  ).padStart(2, '0')}`;

  const breathCue =
    !isRunning
      ? 'Ready to reset'
      : Math.floor((resetMode * 60 - secondsLeft) / 4) % 2 === 0
      ? 'Inhale slowly'
      : 'Exhale gently';

  const matchingTips = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLAYBOOK_TIPS.slice(0, 3);
    return PLAYBOOK_TIPS.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.snippet.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section
      id="features"
      className="bg-white py-20 sm:py-28 border-y border-[#141413]/8"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[650px]">
          <p className="text-[13px] font-medium text-[#6E6C66] mb-3">
            Daily recovery practices
          </p>
          <h2
            className="font-serif text-[#141413] leading-[1.1] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }}
          >
            Work with your biology, <span className="italic">not against it.</span>
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#5F5E58] max-w-[540px]">
            Small, research-grounded rituals built into the same quiet surface as
            your daily plan — try each one directly below.
          </p>
        </div>

        {/* Row 1: Guided Breathing & Reset Timer (7) + Fatigue Playbook Search (5) */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-[28px] bg-[#F9F8F6] p-7 sm:p-9 border border-[#141413]/8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-[360px]">
                <p className="text-[12.5px] font-mono text-[#7B7973] tabular-nums mb-2">
                  01. Lower midday tension fast
                </p>
                <h3 className="text-[22px] font-medium leading-[1.25] text-[#141413]">
                  Guided breath pauses between heavy blocks.
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5F5E58]">
                  Two minutes of unhurried breathing resets mental tension before
                  your next meeting or deep writing stretch.
                </p>
              </div>

              <div className="inline-flex items-center gap-1 rounded-full bg-white p-1 border border-[#141413]/8">
                {([2, 5, 25] as ResetMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => selectMode(mode)}
                    className={`rounded-full px-3 py-1.5 text-[12px] font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                      resetMode === mode
                        ? 'bg-[#DDF38B] text-[#47580C]'
                        : 'text-[#5F5E58] hover:text-[#141413]'
                    }`}
                  >
                    {mode}m
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[22px] bg-white p-6 border border-[#141413]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                  <div
                    className={`absolute inset-0 rounded-full bg-[#DDF38B]/65 transition-all ${
                      isRunning ? 'animate-breath' : ''
                    }`}
                  />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#141413]/10 text-[11px] font-medium text-[#141413]">
                    {isRunning ? 'Pace' : `${resetMode}m`}
                  </div>
                </div>

                <div>
                  <p className="text-[12px] font-medium text-[#6E6C66]">
                    {MODE_LABELS[resetMode]}
                  </p>
                  <p className="mt-1 font-mono text-[40px] sm:text-[46px] font-medium leading-none tracking-tight text-[#141413] tabular-nums">
                    {formattedTime}
                  </p>
                  <p className="mt-1.5 text-[12.5px] font-medium text-[#47580C]">
                    {breathCue}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-[13.5px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
                >
                  {isRunning ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>Begin reset</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={resetTimer}
                  aria-label="Reset timer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#141413]/12 text-[#141413] hover:bg-[#F2F0EC] transition-colors"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Feature 02: Evidence-based Burnout Playbook Search */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[28px] bg-[#F9F8F6] p-7 sm:p-8 border border-[#141413]/8">
            <div>
              <p className="text-[12.5px] font-mono text-[#7B7973] tabular-nums mb-2">
                02. Practical relief guides
              </p>
              <h3 className="text-[21px] font-medium leading-[1.25] text-[#141413]">
                Short remedies for real workday friction.
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5F5E58]">
                Look up quick resets for meeting fatigue, afternoon crashes, or
                late-night restlessness.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 border border-[#141413]/10 focus-within:border-[#141413]/35 transition-colors">
                <Search className="h-4 w-4 text-[#7B7973] shrink-0" aria-hidden="true" />
                <label htmlFor="playbook-search-demo" className="sr-only">
                  Search recovery playbooks
                </label>
                <input
                  id="playbook-search-demo"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try “meetings”, “sleep”, or “slump”"
                  className="w-full bg-transparent text-[13.5px] text-[#141413] placeholder:text-[#8E8C85] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                {matchingTips.length === 0 ? (
                  <p className="rounded-xl bg-white/80 px-4 py-5 text-center text-[13px] text-[#6E6C66]">
                    No guides matched “{query}”. Clear search to browse all tips.
                  </p>
                ) : (
                  matchingTips.map((tip) => (
                    <div
                      key={tip.id}
                      className="rounded-2xl bg-white p-3.5 border border-[#141413]/7"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#7B7973]">
                        <span className="font-medium text-[#141413]">{tip.category}</span>
                        <span>{tip.readTime}</span>
                      </div>
                      <p className="mt-1 text-[13.5px] font-medium text-[#141413]">
                        {tip.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#6E6C66]">
                        {tip.snippet}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Calm Photo + Evening Shutdown Cross-Device Preview */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 overflow-hidden rounded-[28px] border border-[#141413]/8 bg-[#F2F0EC]">
            <img
              src={MEDIA_ASSETS.featureDeepWork}
              alt="Calm evening journaling beside a ceramic tea mug on pale stone"
              referrerPolicy="no-referrer"
              className="h-full min-h-[280px] w-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-[28px] bg-[#F9F8F6] p-7 sm:p-9 border border-[#141413]/8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-[400px]">
                <p className="text-[12.5px] font-mono text-[#7B7973] tabular-nums mb-2">
                  03. Evening shutdown everywhere
                </p>
                <h3 className="text-[22px] font-medium leading-[1.25] text-[#141413]">
                  Close the laptop once — rest across every screen.
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5F5E58]">
                  Triggering your evening wrap-up quietly mutes non-urgent check-ins
                  on laptop, tablet, and phone until morning.
                </p>
              </div>

              <div className="inline-flex items-center gap-1 rounded-full bg-white p-1 border border-[#141413]/8">
                {(
                  [
                    { key: 'desktop', icon: Laptop, label: 'Desktop' },
                    { key: 'tablet', icon: Tablet, label: 'Tablet' },
                    { key: 'mobile', icon: Smartphone, label: 'Mobile' },
                  ] as const
                ).map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDevice(key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      device === key
                        ? 'bg-[#141413] text-[#F9F8F6]'
                        : 'text-[#5F5E58] hover:text-[#141413]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex justify-center rounded-[22px] bg-[#EFEDE8] p-6 sm:p-8">
              <div
                className={`rounded-[20px] bg-white p-5 border border-[#141413]/10 shadow-[0_14px_30px_-18px_rgba(20,20,19,0.16)] transition-all duration-300 ${
                  device === 'desktop'
                    ? 'w-full'
                    : device === 'tablet'
                    ? 'w-[78%]'
                    : 'w-[54%] min-w-[230px]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#141413]/8 text-[12px] text-[#6E6C66]">
                  <span className="font-semibold text-[#141413]">Lento°</span>
                  <span className="capitalize">{device} quiet mode</span>
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#3E2D80]">
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Evening shutdown active · 18:00</span>
                  </div>
                  <p className="text-[14px] leading-[1.55] text-[#141413]">
                    “Today is finished. Tomorrow’s single morning priority is saved
                    for 08:30 AM — enjoy your evening away from screens.”
                  </p>
                  <p className="text-[12px] text-[#7B7973]">
                    Mirrored silently across macOS, iOS & Android
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
