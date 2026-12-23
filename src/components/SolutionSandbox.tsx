import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Circle,
  Coffee,
  Flame,
  Plus,
  Trash2,
  Zap,
} from 'lucide-react';
import {
  INITIAL_ENERGY_BLOCKS,
  MEDIA_ASSETS,
  type EnergyBlock,
  type EnergyLoadType,
} from '../data/lentoData';

interface SolutionSandboxProps {
  onOpenSignup: (plan?: 'free' | 'pro') => void;
}

const STORAGE_KEY = 'lento_energy_blocks_v1';

const LOAD_META: Record<
  EnergyLoadType,
  {
    label: string;
    bg: string;
    ink: string;
    weight: number;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  high: { label: 'High focus', bg: '#CEC2FF', ink: '#3E2D80', weight: 1.0, icon: Zap },
  drain: { label: 'Heavy drain', bg: '#FFD4B2', ink: '#7A3D10', weight: 1.25, icon: Flame },
  recovery: { label: 'Recovery', bg: '#DDF38B', ink: '#47580C', weight: -1.1, icon: Coffee },
};

const QUICK_ADD_OPTIONS: Array<{ title: string; duration: number; type: EnergyLoadType }> = [
  { title: '15-min outdoor walk', duration: 15, type: 'recovery' },
  { title: 'Back-to-back client call', duration: 60, type: 'drain' },
  { title: 'Deep analytical sprint', duration: 75, type: 'high' },
];

export const SolutionSandbox: React.FC<SolutionSandboxProps> = ({ onOpenSignup }) => {
  const [blocks, setBlocks] = useState<EnergyBlock[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as EnergyBlock[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_ENERGY_BLOCKS;
  });

  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState<number>(45);
  const [loadType, setLoadType] = useState<EnergyLoadType>('drain');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blocks));
    } catch {
      // ignore storage errors
    }
  }, [blocks]);

  const metrics = useMemo(() => {
    const rawScore = blocks.reduce((acc, b) => acc + b.duration * LOAD_META[b.type].weight, 0);
    const loadPct = Math.max(0, Math.min(100, Math.round((rawScore / 260) * 100)));
    const drainMins = blocks
      .filter((b) => b.type === 'drain')
      .reduce((acc, b) => acc + b.duration, 0);
    const recoveryMins = blocks
      .filter((b) => b.type === 'recovery')
      .reduce((acc, b) => acc + b.duration, 0);
    const highMins = blocks
      .filter((b) => b.type === 'high')
      .reduce((acc, b) => acc + b.duration, 0);

    let statusLabel = 'Steady & balanced';
    let recommendation = 'Your day leaves healthy headroom for clear thinking.';
    let statusBg = '#F3F8E0';
    let statusInk = '#47580C';

    if (loadPct >= 75) {
      statusLabel = 'Overload warning';
      recommendation = `You have ${drainMins}m of high-drain work vs ${recoveryMins}m of rest. Add a 20m recovery pause.`;
      statusBg = '#FFEDE0';
      statusInk = '#7A3D10';
    } else if (loadPct >= 48) {
      statusLabel = 'Moderate strain';
      recommendation = 'One short screen-free reset before late afternoon will preserve your focus.';
      statusBg = '#EFEAFF';
      statusInk = '#3E2D80';
    }

    return { loadPct, drainMins, recoveryMins, highMins, statusLabel, recommendation, statusBg, statusInk };
  }, [blocks]);

  const addBlock = (item: { title: string; duration: number; type: EnergyLoadType }) => {
    const nextHour = 8 + Math.min(10, blocks.length * 1);
    const timeSlot = `${String(nextHour).padStart(2, '0')}:30`;
    const newBlock: EnergyBlock = {
      id: `eb-${Date.now()}`,
      title: item.title,
      duration: item.duration,
      type: item.type,
      timeSlot,
      completed: false,
    };
    setBlocks((prev) => [...prev, newBlock].slice(-7));
    setNotice(`Added to ${LOAD_META[item.type].label}`);
    window.setTimeout(() => setNotice(''), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addBlock({ title: title.trim(), duration, type: loadType });
    setTitle('');
  };

  const toggleDone = (id: string) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, completed: !b.completed } : b))
    );
  };

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <section
      id="solution"
      className="bg-white py-20 sm:py-28 border-y border-[#141413]/8"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Narrative + Daylight Studio Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[13px] font-medium text-[#6E6C66] mb-3">
                The Lento framework
              </p>
              <h2
                className="font-serif text-[#141413] leading-[1.1] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
              >
                Measure energy load, <span className="italic">not just hours.</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#5F5E58]">
                A 60-minute strategy call doesn’t cost the same stamina as a quiet
                hour reading. Lento weighs every block on your day so you spot
                overload early and add recovery before exhaustion hits.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenSignup('free')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-[14px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Build your daily pace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-[12.5px] text-[#7B7973]">
                  Free for individuals
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-[#141413]/8 bg-[#F2F0EC]">
              <img
                src={MEDIA_ASSETS.solutionWorkspace}
                alt="Sunlit minimalist oak studio desk representing calm sustainable pacing"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Live Interactive Daily Cognitive Load Planner */}
          <div className="lg:col-span-7 flex flex-col rounded-[28px] bg-[#F9F8F6] p-6 sm:p-8 border border-[#141413]/8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#141413]/8">
              <div>
                <h3 className="text-[17px] font-medium text-[#141413]">
                  Interactive daily energy planner
                </h3>
                <p className="text-[13px] text-[#6E6C66]">
                  Add meetings, focus blocks, or breaks to see your cognitive load update.
                </p>
              </div>
              {notice && (
                <span className="text-[12.5px] font-medium text-[#47580C]">{notice}</span>
              )}
            </div>

            {/* Live Cognitive Load Summary Meter */}
            <div className="mt-5 rounded-[22px] bg-white p-5 border border-[#141413]/8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <BatteryCharging className="h-4.5 w-4.5 text-[#141413]" aria-hidden="true" />
                  <span className="text-[13.5px] font-medium text-[#141413]">
                    Cognitive load today
                  </span>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-[12px] font-semibold"
                  style={{ backgroundColor: metrics.statusBg, color: metrics.statusInk }}
                >
                  {metrics.statusLabel} · <span className="tabular-nums">{metrics.loadPct}%</span>
                </span>
              </div>

              <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EEEDE6]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(4, metrics.loadPct)}%`,
                    backgroundColor:
                      metrics.loadPct >= 75
                        ? '#D97736'
                        : metrics.loadPct >= 48
                        ? '#6E56CF'
                        : '#7C971A',
                  }}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#6E6C66]">
                <p>{metrics.recommendation}</p>
                <span className="font-mono tabular-nums whitespace-nowrap text-[#5F5E58]">
                  {metrics.highMins}m focus · {metrics.drainMins}m drain · {metrics.recoveryMins}m rest
                </span>
              </div>
            </div>

            {/* Quick-Add Preset Row + Custom Block Form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {QUICK_ADD_OPTIONS.map((preset) => (
                  <button
                    key={preset.title}
                    type="button"
                    onClick={() => addBlock(preset)}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#141413] border border-[#141413]/10 hover:bg-[#F2F0EC] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {preset.title} ({preset.duration}m)
                    </span>
                  </button>
                ))}
              </div>

              <div className="rounded-[20px] bg-white p-3.5 border border-[#141413]/10 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="energy-block-title" className="sr-only">
                    Activity name
                  </label>
                  <input
                    id="energy-block-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Add a custom block (e.g., Budget review call, Tea break)"
                    className="flex-1 bg-transparent px-1 text-[14px] text-[#141413] placeholder:text-[#8E8C85] focus:outline-none"
                  />
                  <select
                    aria-label="Duration in minutes"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="rounded-full bg-[#F2F0EC] px-3 py-1.5 text-[12.5px] font-medium text-[#141413] focus:outline-none"
                  >
                    <option value={15}>15 min</option>
                    <option value={30}>30 min</option>
                    <option value={45}>45 min</option>
                    <option value={60}>60 min</option>
                    <option value={90}>90 min</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#141413]/7">
                  <div className="flex items-center gap-1.5">
                    {(['high', 'drain', 'recovery'] as EnergyLoadType[]).map((key) => {
                      const meta = LOAD_META[key];
                      const active = loadType === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setLoadType(key)}
                          className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                            active ? 'ring-1 ring-[#141413]/25' : 'opacity-70 hover:opacity-100'
                          }`}
                          style={{
                            backgroundColor: active ? meta.bg : '#F2F0EC',
                            color: active ? meta.ink : '#5F5E58',
                          }}
                        >
                          {meta.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="submit"
                    disabled={!title.trim()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-1.5 text-[12.5px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Add block</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>

            {/* Daily Schedule List */}
            <div className="mt-5 flex-1 space-y-2.5">
              {blocks.map((block) => {
                const meta = LOAD_META[block.type];
                const Icon = meta.icon;
                return (
                  <div
                    key={block.id}
                    className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 border border-[#141413]/7 hover:border-[#141413]/15 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleDone(block.id)}
                      aria-label={block.completed ? 'Mark block incomplete' : 'Mark block complete'}
                      className="text-[#5F5E58] hover:text-[#141413] transition-colors shrink-0"
                    >
                      {block.completed ? (
                        <CheckCircle2 className="h-4.5 w-4.5 text-[#47580C]" />
                      ) : (
                        <Circle className="h-4.5 w-4.5" />
                      )}
                    </button>

                    <span className="font-mono text-[12px] text-[#7B7973] tabular-nums shrink-0">
                      {block.timeSlot}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-[14px] truncate ${
                          block.completed ? 'line-through text-[#85837C]' : 'text-[#141413]'
                        }`}
                      >
                        {block.title}
                      </p>
                      <div className="flex items-center gap-2 text-[11.5px] text-[#7B7973] mt-0.5">
                        <span
                          className="inline-flex items-center gap-1 font-medium"
                          style={{ color: meta.ink }}
                        >
                          <Icon className="h-3 w-3" aria-hidden="true" />
                          {meta.label}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{block.duration} min</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeBlock(block.id)}
                      aria-label={`Remove ${block.title}`}
                      className="p-1 text-[#8E8C85] hover:text-[#141413] transition-colors shrink-0"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
