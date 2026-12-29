export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  badge: string;
  summary: string;
  constraint: string;
  engineering: string;
  honestStatus: string;
  formula?: {
    label: string;
    code: string;
  };
  metrics: ProjectMetric[];
  stack: string[];
  videoSrc: string;
  posterSrc: string;
  hasAudio?: boolean;
  links: ProjectLink[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'decorin',
    index: '01',
    title: 'DecorIn',
    tagline: 'Custom Shopify 2.0 storefront with zero-app UPI & pincode gating.',
    category: 'Commercial E-Commerce',
    badge: '175+ Commits',
    summary:
      'Built for a Jaipur home-decor store initiative. The live demo below reproduces the storefront, Jaipur city pincode gate, moderated reviews, and live SHA-256 UPI QR checkout without taking real business orders.',
    constraint:
      'Shopify Checkout Rules require Shopify Plus, and review/UPI apps charge recurring fees that kill early margins.',
    engineering:
      'Built deterministic SHA-256 payment references tied to cart contents, paired theme-side pincode locks (302001–302044) with local-delivery zones and a fallback lead form, and stored moderated reviews as tag-encoded blog comments.',
    honestStatus:
      'Real theme & interactive demo; pre-launch business initiative (do not claim verified sales or payment reconciliation).',
    formula: {
      label: 'UPI Payment Reference Formula',
      code: 'DI + YYMMDD + "-" + sha256(cartToken + ":" + totalInPaise + ":" + itemCount)[:6].upper()',
    },
    metrics: [
      { label: 'Theme commits', value: '175' },
      { label: 'Catalogue items', value: '25' },
      { label: 'Paid Shopify apps', value: '0' },
    ],
    stack: ['Shopify 2.0', 'Liquid', 'JavaScript', 'Web Crypto SHA-256', 'React + TS Demo'],
    videoSrc: '/videos/decorin.mp4',
    posterSrc: '/videos/decorin-poster.jpg',
    links: [
      { label: 'Try Live Demo', href: 'https://decorin-demo.vercel.app', primary: true },
      { label: 'Shopify Theme Repo', href: 'https://github.com/dibtracog/Decorin' },
      { label: 'Demo Repo', href: 'https://github.com/dibtracog/Decorin-Demo' },
    ],
  },
  {
    id: 'telemetry',
    index: '02',
    title: 'Telemetry',
    tagline: 'Personal prediction engine validated with seeded synthetic benchmarks.',
    category: 'Data & Forecasting App',
    badge: 'Benchmarked',
    summary:
      'An app that tracks daily clues and outcomes, makes bold calibrated predictions you try to beat, and keeps everything local. The web demo runs the full SQLite engine inside the browser via WebAssembly (sql.js).',
    constraint:
      'Naive habit predictors blow up on outlier spikes, overfit early noise, and take weeks to adapt when a routine reverses.',
    engineering:
      'Ran seeded synthetic histories (50–80 simulated users) to iterate Engine 4 → 5 → 6 on Brier score, reversal recovery, and spike capping—plus built preview-before-confirm JSON/SQLite/CSV backup & merge imports.',
    honestStatus:
      'Local-first personal app ported to browser WASM for instant testing; synthetic benchmarks documented honestly alongside remaining failure modes.',
    formula: {
      label: 'Engine 5 → 6 Benchmark (50 users, reversal)',
      code: 'Brier: 0.2912 → 0.2405 | Hit rate: 51.2% → 63.7% | Spike drift: 1,250 → 0 / 1,250',
    },
    metrics: [
      { label: 'Brier score', value: '0.2405' },
      { label: 'Outlier spike drift', value: '0 / 1,250' },
      { label: 'Backend required', value: 'None (WASM)' },
    ],
    stack: ['Next.js', 'TypeScript', 'sql.js (WASM)', 'SQLite', 'Seeded Benchmarks'],
    videoSrc: '/videos/telemetry.mp4',
    posterSrc: '/videos/telemetry-poster.jpg',
    links: [
      { label: 'Try Live in Browser', href: 'https://telemetry-puce-two.vercel.app', primary: true },
      { label: 'GitHub', href: 'https://github.com/dibtracog/telemetry' },
    ],
  },
  {
    id: 'wifikeeper',
    index: '03',
    title: 'WifiKeeper',
    tagline: 'Zero-install Windows tray utility for campus Wi-Fi & WARP coexistence.',
    category: 'Native Desktop Utility',
    badge: 'Windows Release',
    summary:
      'A tiny C# / .NET Framework 4.8 tray app built with Windows’ built-in csc.exe compiler. Auto-logs into the BITS Pilani FortiGate captive portal, sends keepalives, and recovers cleanly after sleep or drops.',
    constraint:
      'Campus FortiGate portals drop silently, wake-from-sleep stalls auth, and Cloudflare WARP tunnels hijack captive-portal HTTP probes.',
    engineering:
      'Binds portal traffic to the physical Wi-Fi adapter, detects WARP handshakes so it waits instead of cycling Wi-Fi, encrypts passwords with Windows DPAPI, and stops retries immediately on rejected credentials to avoid lockouts.',
    honestStatus:
      'Open-source personal campus utility running daily on my laptop. No claim of broad campus adoption.',
    formula: {
      label: 'Zero-Dependency Build',
      code: 'csc.exe → bin\\WifiKeeper.exe (135 KB, .NET Framework 4.8, C# 5 syntax)',
    },
    metrics: [
      { label: 'Binary size', value: '135 KB' },
      { label: 'Runtime installs', value: '0' },
      { label: 'Credential storage', value: 'DPAPI' },
    ],
    stack: ['C# 5', '.NET 4.8', 'WinForms Tray', 'DPAPI', 'FortiGate HTTP'],
    videoSrc: '/videos/wifikeeper.mp4',
    posterSrc: '/videos/wifikeeper-poster.jpg',
    hasAudio: true,
    links: [
      { label: 'Download Windows Release (.zip)', href: 'https://github.com/dibtracog/WifiKeeper/releases/latest', primary: true },
      { label: 'GitHub', href: 'https://github.com/dibtracog/WifiKeeper' },
    ],
  },
  {
    id: 'diet-tracker',
    index: '04',
    title: 'Diet-Tracker',
    tagline: 'Zero-runtime-AI nutrition PWA with deterministic JSON meal import.',
    category: 'Mobile-First PWA',
    badge: '$0 AI Cost',
    summary:
      'A fast Android-friendly tracker for meals, water, weight, and habits. This demo runs in login-free local browser mode—open Paste to try importing a structured meal JSON reply instantly.',
    constraint:
      'Embedded vision-LLM APIs cost real money per meal photo, and Vercel Hobby lacks frequent 5-minute cron jobs for reminders.',
    engineering:
      'Designed an external-AI copy/paste JSON protocol with fuzzy alias parsing, validation, and preview/edit before saving ($0 runtime AI cost), plus Supabase pg_cron driving Web Push reminders every 5 minutes.',
    honestStatus:
      'Single-user personal PWA deployed in separate local-only demo mode so visitors can test every flow without touching my personal database.',
    formula: {
      label: 'Cost-Free AI Pipeline',
      code: 'Meal Photo → Any Free External AI → Validated JSON Paste → Preview & Save ($0/mo)',
    },
    metrics: [
      { label: 'Runtime AI cost', value: '$0' },
      { label: 'Reminder interval', value: '5 min' },
      { label: 'Offline support', value: 'SW + Queue' },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase pg_cron', 'Web Push / VAPID', 'PWA'],
    videoSrc: '/videos/diet-tracker.mp4',
    posterSrc: '/videos/diet-tracker-poster.jpg',
    links: [
      { label: 'Try Live Demo (No Login)', href: 'https://diet-tracker-demo.vercel.app', primary: true },
      { label: 'GitHub', href: 'https://github.com/dibtracog/Diet-Tracker' },
    ],
  },
  {
    id: 'manager',
    index: '05',
    title: 'Manager',
    tagline: 'Zero-friction capture & deterministic local task-ranking PWA.',
    category: 'Productivity OS',
    badge: 'Local-First',
    summary:
      'A social-feed-style task and knowledge workstation designed to eliminate decision fatigue: dump text, voice notes, screenshots, or PDFs in under 3 seconds without picking categories, then upvote or check off.',
    constraint:
      'Traditional to-do apps stall at capture time, while cloud-only sync risks corrupting user media blobs or dropping edits across browser tabs.',
    engineering:
      'Built a sub-millisecond deterministic ranking formula (weight, Zeigarnik momentum, votes, time decay—no AI API), IndexedDB media storage, Google Drive OAuth backups with token refresh, and cross-tab sync conflict safeguards.',
    honestStatus:
      'Personal productivity tool with Vitest coverage on formula, backup, token, and sync modules; works locally with zero sign-in required.',
    formula: {
      label: 'Local Relevance Formula (<1 ms)',
      code: 'R = (W + M + V) × T   where T = 1 / (1 + Δt / 36)^0.8',
    },
    metrics: [
      { label: 'Ranking latency', value: '< 1 ms' },
      { label: 'Unit test suites', value: '7 files' },
      { label: 'Storage', value: 'IndexedDB + Sync' },
    ],
    stack: ['React', 'Vite', 'IndexedDB', 'Supabase', 'Google Drive OAuth', 'Vitest'],
    videoSrc: '/videos/manager.mp4',
    posterSrc: '/videos/manager-poster.jpg',
    links: [
      { label: 'Try Live App', href: 'https://manager-598.vercel.app', primary: true },
      { label: 'GitHub', href: 'https://github.com/dibtracog/Manager' },
    ],
  },
];
