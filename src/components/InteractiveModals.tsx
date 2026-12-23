import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Check,
  Coffee,
  Moon,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { INFO_MODALS, MEDIA_ASSETS } from '../data/lentoData';

interface SignupModalProps {
  open: boolean;
  defaultPlan: 'free' | 'pro';
  onClose: () => void;
}

export const SignupModal: React.FC<SignupModalProps> = ({
  open,
  defaultPlan,
  onClose,
}) => {
  const [plan, setPlan] = useState<'free' | 'pro'>(defaultPlan);
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('Prevent afternoon brain fog');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setPlan(defaultPlan);
  }, [defaultPlan]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setDone(true);
  };

  const resetAndClose = () => {
    setDone(false);
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signup-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 backdrop-blur-sm p-4"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[460px] rounded-[28px] bg-[#F9F8F6] p-7 sm:p-8 border border-[#141413]/10 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-[#7B7973] mb-1">
              Start with Lento°
            </p>
            <h3
              id="signup-modal-title"
              className="font-serif text-[28px] leading-[1.15] text-[#141413]"
            >
              {done ? 'Your pace is ready.' : 'Design a steadier day.'}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141413]/10 bg-white text-[#141413] hover:bg-[#F2F0EC] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {done ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl bg-white p-5 border border-[#141413]/8">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#DDF38B] text-[#47580C] mb-3">
                <Check className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <p className="text-[14.5px] leading-[1.6] text-[#141413]">
                We prepared your{' '}
                <span className="font-semibold">
                  {plan === 'pro' ? '14-day Rhythm Pro trial' : 'Essential workspace'}
                </span>{' '}
                and emailed your setup link to{' '}
                <span className="font-medium underline">{email}</span>.
              </p>
              <p className="mt-2 text-[12.5px] text-[#6E6C66]">
                Starting focus: {goal}
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full rounded-full bg-[#141413] py-3 text-[14px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors"
            >
              Return to Lento
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid grid-cols-2 gap-1 rounded-full bg-[#EEEDE8] p-1">
              <button
                type="button"
                onClick={() => setPlan('free')}
                className={`rounded-full py-2 text-[13px] font-medium transition-colors ${
                  plan === 'free'
                    ? 'bg-white text-[#141413] shadow-[0_1px_3px_rgba(20,20,19,0.08)]'
                    : 'text-[#5F5E58] hover:text-[#141413]'
                }`}
              >
                Essential · $0
              </button>
              <button
                type="button"
                onClick={() => setPlan('pro')}
                className={`rounded-full py-2 text-[13px] font-medium transition-colors ${
                  plan === 'pro'
                    ? 'bg-white text-[#141413] shadow-[0_1px_3px_rgba(20,20,19,0.08)]'
                    : 'text-[#5F5E58] hover:text-[#141413]'
                }`}
              >
                Rhythm Pro · 14d
              </button>
            </div>

            <div>
              <label
                htmlFor="modal-email"
                className="block text-[13px] font-medium text-[#141413] mb-1.5"
              >
                Email address
              </label>
              <input
                id="modal-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@domain.com"
                className="w-full rounded-full bg-white px-4 py-3 text-[14px] text-[#141413] border border-[#141413]/14 focus:border-[#141413] focus:outline-none"
              />
              {error && (
                <p className="mt-1.5 text-[12px] text-[#9A3412]">{error}</p>
              )}
            </div>

            <div>
              <p className="text-[13px] font-medium text-[#141413] mb-2">
                What do you want to improve first?
              </p>
              <div className="space-y-2">
                {[
                  'Prevent afternoon brain fog',
                  'Stop checking work late at night',
                  'Space out back-to-back meetings',
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGoal(opt)}
                    className={`w-full flex items-center justify-between rounded-2xl px-4 py-2.5 text-left text-[13.5px] border transition-colors ${
                      goal === opt
                        ? 'bg-white border-[#141413] text-[#141413] font-medium'
                        : 'bg-white/60 border-[#141413]/10 text-[#5F5E58] hover:bg-white'
                    }`}
                  >
                    <span>{opt}</span>
                    {goal === opt && <Check className="h-4 w-4 text-[#47580C]" />}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141413] py-3.5 text-[14px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors"
            >
              <span>
                {plan === 'pro' ? 'Start 14-day Rhythm Pro trial' : 'Send setup link'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="text-center text-[12px] text-[#7B7973]">
              macOS, Windows, iOS & Android · No card required
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  onOpenSignup: (plan?: 'free' | 'pro') => void;
}

const CHAPTERS = [
  {
    id: 'energy',
    title: '01. Check your real energy',
    duration: '0:00 — 0:32',
    caption: 'Spot morning clarity peaks and hidden afternoon drain patterns in three seconds a day.',
    icon: BatteryCharging,
    accent: '#CEC2FF',
    accentInk: '#3E2D80',
    image: MEDIA_ASSETS.howItWorksMobile,
  },
  {
    id: 'buffer',
    title: '02. Add breathing room',
    duration: '0:32 — 1:08',
    caption: 'Insert gentle 15-minute resets between back-to-back calls before cognitive fatigue builds.',
    icon: Coffee,
    accent: '#FFD4B2',
    accentInk: '#7A3D10',
    image: MEDIA_ASSETS.solutionWorkspace,
  },
  {
    id: 'shutdown',
    title: '03. Close the day cleanly',
    duration: '1:08 — 1:45',
    caption: 'Park tomorrow’s first priority and silence screens so nights belong to real rest.',
    icon: Moon,
    accent: '#DDF38B',
    accentInk: '#47580C',
    image: MEDIA_ASSETS.featureDeepWork,
  },
] as const;

export const VideoModal: React.FC<VideoModalProps> = ({
  open,
  onClose,
  onOpenSignup,
}) => {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.8));
    }, 120);
    return () => window.clearInterval(id);
  }, [open, playing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const chapterIndex = progress < 34 ? 0 : progress < 68 ? 1 : 2;
  const chapter = CHAPTERS[chapterIndex];
  const Icon = chapter.icon;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lento pacing walkthrough preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] overflow-hidden rounded-[28px] bg-[#141413] text-white border border-white/12 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <p className="text-[12px] text-white/60">Walkthrough · 1:45</p>
            <h3 className="text-[15px] font-medium text-white">
              Inside Lento° — Working at a human pace
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
          <img
            src={chapter.image}
            alt={chapter.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-80 transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold"
              style={{ backgroundColor: chapter.accent, color: chapter.accentInk }}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {chapter.title}
            </span>
            <p className="mt-3 max-w-[520px] font-serif text-[22px] sm:text-[26px] leading-[1.25] text-white">
              {chapter.caption}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#141413] hover:bg-[#DDF38B] transition-colors"
              >
                {playing ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>

              <div className="flex-1">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(progress)}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  aria-label="Walkthrough progress"
                  className="w-full accent-[#DDF38B] cursor-pointer"
                />
              </div>
              <span className="font-mono text-[12px] text-white/75 tabular-nums whitespace-nowrap">
                {chapter.duration}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-[#1B1A18]">
          {CHAPTERS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setProgress(idx === 0 ? 4 : idx === 1 ? 38 : 72);
                setPlaying(true);
              }}
              className={`px-5 py-4 text-left transition-colors ${
                idx === chapterIndex ? 'bg-white/8 text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              <p className="text-[13px] font-medium">{item.title}</p>
              <p className="text-[11.5px] font-mono tabular-nums mt-0.5 opacity-75">
                {item.duration}
              </p>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#141413] border-t border-white/10">
          <span className="text-[13px] text-white/70">
            Ready to pace your own workday?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSignup('free');
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F9F8F6] px-5 py-2 text-[13px] font-medium text-[#141413] hover:bg-[#DDF38B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start free</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface InfoModalProps {
  activeKey: 'privacy' | 'terms' | 'research' | 'contact' | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ activeKey, onClose }) => {
  useEffect(() => {
    if (!activeKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeKey, onClose]);

  if (!activeKey) return null;
  const content = INFO_MODALS[activeKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[500px] rounded-[28px] bg-[#F9F8F6] p-7 sm:p-8 border border-[#141413]/10 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-[#7B7973] mb-1">
              {content.subtitle}
            </p>
            <h3
              id="info-modal-title"
              className="font-serif text-[26px] leading-[1.2] text-[#141413]"
            >
              {content.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141413]/10 bg-white text-[#141413] hover:bg-[#F2F0EC] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-[14.5px] leading-[1.68] text-[#5F5E58]">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 w-full rounded-full bg-[#141413] py-3 text-[14px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};
