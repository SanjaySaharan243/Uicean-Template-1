export const MEDIA_ASSETS = {
  heroProvidedArt: '/assets/aistudio/image_0759904e.png',
  solutionWorkspace: '/src/assets/images/solution_workspace_1797962483185.jpg',
  featureDeepWork: '/src/assets/images/feature_deep_work_1797962484114.jpg',
  howItWorksMobile: '/src/assets/images/how_it_works_mobile_1797962483884.jpg',
} as const;

export const NAV_LINKS = [
  { id: 'features', label: 'Practices', href: '#features' },
  { id: 'how-it-works', label: 'Method', href: '#how-it-works' },
  { id: 'reviews', label: 'Stories', href: '#reviews' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
] as const;

export const HERO_AVATARS = [
  { initials: 'NL', bg: '#E5E2D9', fg: '#32312D', name: 'Nadia Lind' },
  { initials: 'TR', bg: '#DCE2DE', fg: '#28382F', name: 'Tomasz Kowalski' },
  { initials: 'AP', bg: '#E6DFDC', fg: '#44322B', name: 'Amina Patel' },
  { initials: 'EG', bg: '#DDDCE6', fg: '#2F2C45', name: 'Ethan Grant' },
] as const;

export const COMPANIES = [
  { name: 'Fast Company', style: 'font-serif italic text-lg font-medium' },
  { name: 'MONOCLE', style: 'tracking-[0.22em] font-semibold text-sm' },
  { name: 'HBR', style: 'tracking-[0.24em] font-bold text-sm' },
  { name: 'Kinfolk', style: 'font-serif text-xl font-medium tracking-tight' },
  { name: 'The Atlantic', style: 'font-serif text-lg font-semibold tracking-tight' },
  { name: 'WIRED', style: 'tracking-[0.2em] font-semibold text-xs' },
] as const;

export interface PainPoint {
  id: string;
  index: string;
  title: string;
  summary: string;
  stat: string;
  statLabel: string;
  withoutLento: string;
  withLento: string;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'fatigue',
    index: '01',
    title: 'Afternoon brain fog steals half your day',
    summary:
      'Stacking video calls straight through lunch leaves your attention depleted by 2 PM — forcing simple decisions to take twice as long.',
    stat: '4.2 hrs',
    statLabel: 'drained weekly by meeting overload',
    withoutLento: 'Five back-to-back calls with zero breathing room between topics.',
    withLento: 'Automatic 15-minute recovery buffers placed after high-drain blocks.',
  },
  {
    id: 'boundaries',
    index: '02',
    title: 'Work never truly ends when evening starts',
    summary:
      'Without a deliberate closing signal, unread chats and lingering half-tasks follow you straight into dinner, reading, and sleep.',
    stat: '68%',
    statLabel: 'of workers check screens past 9 PM',
    withoutLento: 'Answering “one quick ping” at 10:30 PM that disrupts deep sleep.',
    withLento: 'A two-minute closing ritual that parks tomorrow calmly until morning.',
  },
  {
    id: 'burnout',
    index: '03',
    title: 'Your calendar ignores human stamina',
    summary:
      'Traditional schedulers assume your fifth hour of complex output feels identical to your first — accelerating chronic exhaustion over months.',
    stat: '3.1×',
    statLabel: 'higher burnout risk without rest gaps',
    withoutLento: 'Scheduling analytical work during your lowest afternoon energy dip.',
    withLento: 'Energy-aware pacing that matches demanding tasks to peak clarity.',
  },
];

export type EnergyLoadType = 'high' | 'drain' | 'recovery';

export interface EnergyBlock {
  id: string;
  title: string;
  duration: number;
  type: EnergyLoadType;
  timeSlot: string;
  completed: boolean;
}

export const INITIAL_ENERGY_BLOCKS: EnergyBlock[] = [
  {
    id: 'eb-1',
    title: 'Strategic roadmap writing',
    duration: 90,
    type: 'high',
    timeSlot: '08:30',
    completed: true,
  },
  {
    id: 'eb-2',
    title: 'Design critique & stakeholder call',
    duration: 60,
    type: 'drain',
    timeSlot: '10:30',
    completed: false,
  },
  {
    id: 'eb-3',
    title: 'Screen-free walk & lunch away from desk',
    duration: 30,
    type: 'recovery',
    timeSlot: '12:30',
    completed: false,
  },
  {
    id: 'eb-4',
    title: 'Weekly team sync & Q&A video call',
    duration: 45,
    type: 'drain',
    timeSlot: '14:00',
    completed: false,
  },
];

export interface Testimonial {
  id: string;
  roleGroup: 'Engineers' | 'Leaders' | 'Educators';
  name: string;
  initials: string;
  avatarBg: string;
  avatarFg: string;
  role: string;
  company: string;
  quote: string;
  metric: string;
  source: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    roleGroup: 'Engineers',
    name: 'Henrik Solberg',
    initials: 'HS',
    avatarBg: '#E4E2D8',
    avatarFg: '#2F2E28',
    role: 'Staff Backend Engineer',
    company: 'Nordic Cloud',
    quote:
      'I used to push code until 7 PM running purely on caffeine and still feel behind. Moving architecture work into my morning window and protecting two screen breaks changed my entire week.',
    metric: '+2.1 hrs clear focus before noon',
    source: 'Trustpilot',
    rating: 5,
  },
  {
    id: 'rev-2',
    roleGroup: 'Leaders',
    name: 'Rachel Okafor',
    initials: 'RO',
    avatarBg: '#DDE2DF',
    avatarFg: '#24352E',
    role: 'VP of Product',
    company: 'Kestrel Labs',
    quote:
      'Seeing our daily cognitive load visually helped me realize why my team felt drained every Thursday. We added quiet recovery gaps between calls and cut meeting fatigue almost overnight.',
    metric: '-62% late-night laptop checks',
    source: 'App Store',
    rating: 5,
  },
  {
    id: 'rev-3',
    roleGroup: 'Educators',
    name: 'Dr. Martin Delgado',
    initials: 'MD',
    avatarBg: '#E1DFEA',
    avatarFg: '#322D4A',
    role: 'Associate Professor',
    company: 'Midwest State',
    quote:
      'Balancing lectures, advising hours, and research writing used to spill into every Sunday. Lento’s evening shutdown ritual finally gave me my weekends back without dropping deadlines.',
    metric: 'Zero weekend catch-up sprints',
    source: 'Trustpilot',
    rating: 5,
  },
  {
    id: 'rev-4',
    roleGroup: 'Engineers',
    name: 'Mei-Ling Zhou',
    initials: 'MZ',
    avatarBg: '#E7E0DA',
    avatarFg: '#3E2E24',
    role: 'Frontend Lead',
    company: 'Harbor Studio',
    quote:
      'The built-in five-minute breathing reset genuinely lowers my heart rate before big incident reviews. It is the first wellness tool that feels practical instead of preachy.',
    metric: '19 consecutive rested workdays',
    source: 'App Store',
    rating: 5,
  },
  {
    id: 'rev-5',
    roleGroup: 'Leaders',
    name: 'Samuel Bennett',
    initials: 'SB',
    avatarBg: '#E6E3DC',
    avatarFg: '#33302A',
    role: 'Managing Partner',
    company: 'Alder Advisory',
    quote:
      'Client days are unpredictable, yet one simple rule — never stack three high-drain meetings without a pause — kept me sharp through our busiest quarter on record.',
    metric: '-41% self-reported evening stress',
    source: 'Trustpilot',
    rating: 5,
  },
  {
    id: 'rev-6',
    roleGroup: 'Educators',
    name: 'Freja Nystrom',
    initials: 'FN',
    avatarBg: '#DCE1E6',
    avatarFg: '#27323D',
    role: 'Curriculum Director',
    company: 'Open Path Learning',
    quote:
      'Short screen-free pauses sound almost too simple until you track how steady your mood feels at 5 PM. Our whole instructional design group runs on Lento now.',
    metric: '+18% faster weekly lesson completion',
    source: 'App Store',
    rating: 5,
  },
];

export interface PlaybookTip {
  id: string;
  title: string;
  snippet: string;
  category: 'Meetings' | 'Sleep' | 'Afternoon';
  readTime: string;
}

export const PLAYBOOK_TIPS: PlaybookTip[] = [
  {
    id: 'p-1',
    title: 'Break the back-to-back meeting spiral',
    snippet: 'Shorten 60-minute calls to 45 and step away from glass before opening the next tab.',
    category: 'Meetings',
    readTime: '2 min guide',
  },
  {
    id: 'p-2',
    title: 'Beat the 2:30 PM energy slump naturally',
    snippet: 'Pair a 10-minute natural daylight walk with hydration before reaching for a third espresso.',
    category: 'Afternoon',
    readTime: '3 min guide',
  },
  {
    id: 'p-3',
    title: 'A five-minute evening shutdown script',
    snippet: 'Write tomorrow’s single morning priority, mute work badges, and close the lid cleanly.',
    category: 'Sleep',
    readTime: '2 min guide',
  },
  {
    id: 'p-4',
    title: 'Batch notifications into calm windows',
    snippet: 'Checking messages three times daily cuts cortisol spikes without slowing genuine replies.',
    category: 'Meetings',
    readTime: '3 min guide',
  },
  {
    id: 'p-5',
    title: 'Protect the first 90 minutes awake',
    snippet: 'Keep news and inbox triage out of the morning so analytical clarity stays undisturbed.',
    category: 'Sleep',
    readTime: '2 min guide',
  },
];

export interface HowItWorksStep {
  step: string;
  title: string;
  headline: string;
  description: string;
  detail: string;
  previewTag: string;
  previewTitle: string;
  previewLines: string[];
  accentBg: string;
  accentInk: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Spot your energy rhythm',
    headline: 'Notice when your mind feels sharpest.',
    description:
      'Log quick 3-second energy check-ins morning, midday, and evening. Within one week Lento reveals your real focus peaks and hidden drain triggers.',
    detail: 'Zero wearables required · Private on-device insights',
    previewTag: 'Pattern Found',
    previewTitle: 'Peak clarity: 08:30 — 11:30 AM',
    previewLines: [
      'Your energy stays 34% steadier on days with a screen-free pause before 1 PM.',
      'Lowest stamina window: 14:30 — 15:30',
    ],
    accentBg: '#CEC2FF',
    accentInk: '#3E2D80',
  },
  {
    step: '02',
    title: 'Balance heavy blocks automatically',
    headline: 'Space meetings before burnout builds.',
    description:
      'Connect your existing schedule or sketch today’s blocks manually. Lento flags overloaded streaks and suggests calm 10-to-20-minute recovery pauses.',
    detail: 'Works alongside Google & Apple Calendar',
    previewTag: 'Pacing Suggestion',
    previewTitle: '20 min reset recommended at 12:15',
    previewLines: [
      'Detected: 165 min of consecutive video calls before lunch.',
      'Action: Add outdoor walk buffer to prevent afternoon fog',
    ],
    accentBg: '#FFD4B2',
    accentInk: '#7A3D10',
  },
  {
    step: '03',
    title: 'Close the day peacefully',
    headline: 'Leave work inside working hours.',
    description:
      'When your workday ends, one calm checklist parks loose threads for tomorrow, summarizes what actually moved forward, and silences non-urgent pings.',
    detail: '2-minute evening ritual · Healthier sleep onset',
    previewTag: 'Day Closed',
    previewTitle: 'Workday wrapped at 17:45',
    previewLines: [
      'Tomorrow’s single morning focus is saved and waiting calmly.',
      'Notifications paused until 08:15 AM · Rest well tonight.',
    ],
    accentBg: '#DDF38B',
    accentInk: '#47580C',
  },
];

export const OBJECTIONS = [
  {
    title: '“Won’t slowing down hurt my output?”',
    answer:
      'The opposite. Teams that insert brief recovery pauses between intense blocks finish complex work faster and make significantly fewer late-day mistakes.',
    proof: 'Grounded in ultradian rhythm research',
  },
  {
    title: '“I don’t have an hour for wellness routines.”',
    answer:
      'Lento is built for busy schedules. Every daily check-in takes three seconds, breathing resets run two to five minutes, and evening wrap-up takes two minutes flat.',
    proof: 'Under 10 minutes total per day',
  },
  {
    title: '“Is my schedule and wellbeing data private?”',
    answer:
      'Completely. Your energy logs and daily boundaries stay encrypted locally on your device — never sold to insurers, advertisers, or shared with your employer.',
    proof: 'Personal-only privacy · Export anytime',
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: 'How is Lento different from a regular calendar or to-do app?',
    a: 'Calendars pack every open gap tightly and treat human attention like an infinite battery. Lento tracks cognitive load alongside time — showing when consecutive calls or deep sprints are quietly wearing you down and suggesting short resets before fatigue takes over.',
  },
  {
    q: 'Do I need a smartwatch or fitness tracker to use it?',
    a: 'No hardware is required. Lightweight three-second self check-ins and schedule pacing patterns give you practical daily guidance right from your laptop or phone.',
  },
  {
    q: 'Can I share my boundaries with teammates without sharing private health notes?',
    a: 'Yes. Teammates only ever see simple busy/focus/reset availability on your calendar if you choose to sync it — your personal energy reflections always remain private.',
  },
  {
    q: 'Does Lento work well for students, freelancers, and shift workers?',
    a: 'Absolutely. You can customize your active day window, focus sprint durations, and quiet shutdown time to match study blocks, client hours, or rotating schedules.',
  },
  {
    q: 'Can I try Rhythm Pro free before paying?',
    a: 'Yes. Essential is free indefinitely for personal daily pacing, breathing resets, and evening shutdowns. Rhythm Pro includes a 14-day free trial with no card required.',
  },
] as const;

export interface InfoModalContent {
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export const INFO_MODALS: Record<string, InfoModalContent> = {
  privacy: {
    title: 'Wellbeing Privacy Commitment',
    subtitle: 'Private by architecture · Updated March 2026',
    paragraphs: [
      'Your stress logs, sleep reflections, and daily energy ratings are deeply personal. Lento stores them encrypted on your device and never shares individual patterns with employers, advertisers, or data brokers.',
      'You can export your complete history as readable CSV or JSON, or delete your account permanently in one step from settings.',
    ],
  },
  terms: {
    title: 'Simple Terms of Service',
    subtitle: 'Clear, transparent policies',
    paragraphs: [
      'Lento is designed as a daily pacing and cognitive recovery companion, not a substitute for clinical medical care or emergency mental health services.',
      'Paid plans renew on your chosen monthly or annual cycle and can be paused or cancelled anytime with zero cancellation fees.',
    ],
  },
  research: {
    title: 'Research & Field Notes',
    subtitle: 'Evidence-informed pacing principles',
    paragraphs: [
      'Ultradian cycles — Human focus naturally rises and dips in roughly 90-minute waves, making brief screen-free pauses far more restorative than pushing straight through four hours.',
      'Transition rituals — A deliberate two-minute closing checklist measurably reduces lingering work rumination after hours and supports faster wind-down before sleep.',
      'Meeting spacing — Leaving 10 to 15 minutes between video calls noticeably reduces cumulative cognitive fatigue across a five-day week.',
    ],
  },
  contact: {
    title: 'Talk to the Lento Team',
    subtitle: 'Real human replies within 1 business day',
    paragraphs: [
      'Questions about team licensing, university workshops, or press inquiries? Email us directly at hello@lento.health and our team will reply personally.',
      'Support hours: Monday through Friday, 09:00–17:00 CET · Stockholm & Remote.',
    ],
  },
};
