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
    tagline: 'Custom Shopify 2.0 storefront with Jaipur pincode locking and UPI checkout.',
    category: 'Shopify 2.0',
    badge: '175 commits',
    summary:
      'Live Shopify Online Store 2.0 storefront for a Jaipur home-decor brand. It runs a city pincode gate, moderated reviews with zero paid apps, and deterministic SHA-256 UPI QR checkout.',
    constraint:
      'Shopify Checkout Rules require Shopify Plus, and recurring review or UPI app subscriptions wipe out early margins.',
    engineering:
      'Tied deterministic SHA-256 payment references to cart contents, paired theme-side pincode locks (302001 to 302044) with local delivery zones plus a fallback lead form, and stored moderated reviews as tag-encoded blog comments.',
    honestStatus:
      'Live pre-launch Shopify storefront. The theme and checkout work are real, with no claims of verified customer sales or revenue.',
    formula: {
      label: 'UPI Payment Reference',
      code: 'DI + YYMMDD + "-" + sha256(cartToken + ":" + totalInPaise + ":" + itemCount)[:6].upper()',
    },
    metrics: [
      { label: 'Theme commits', value: '175' },
      { label: 'Catalogue', value: '25 items' },
      { label: 'Paid apps', value: '0' },
    ],
    stack: ['Shopify 2.0', 'Liquid', 'JavaScript', 'CSS', 'Private UPI QR App', 'Python CSV'],
    videoSrc: '/videos/decorin.mp4',
    posterSrc: '/videos/decorin-poster.jpg',
    hasAudio: true,
    links: [
      { label: 'Open Storefront', href: 'https://decorinofficial.myshopify.com/', primary: true },
      { label: 'Source', href: 'https://github.com/dibtracog/Decorin' },
    ],
  },
  {
    id: 'telemetry',
    index: '02',
    title: 'Telemetry',
    tagline: 'Browser WASM forecasting app tested on seeded synthetic histories.',
    category: 'WASM',
    badge: 'Benchmarked',
    summary:
      'Local-first app that turns daily clues and outcomes into calibrated predictions you try to beat. The entire SQLite engine runs inside the browser via WebAssembly (sql.js).',
    constraint:
      'Naive habit predictors break on outlier spikes, overfit early noise, and take weeks to adjust when a routine flips.',
    engineering:
      'Ran seeded synthetic histories (50 to 80 simulated users) to move from Engine 4 to 5 to 6 on Brier score, reversal recovery, and spike capping. Added preview-before-confirm JSON, SQLite, and CSV backup imports.',
    honestStatus:
      'Personal local-first app ported to browser WASM for instant testing. Synthetic benchmarks are logged directly beside known weak spots.',
    formula: {
      label: 'Engine 5 to 6 (50 users, reversal)',
      code: 'Brier: 0.2912 -> 0.2405 | Hit rate: 51.2% -> 63.7% | Spike drift: 1,250 -> 0 / 1,250',
    },
    metrics: [
      { label: 'Brier score', value: '0.2405' },
      { label: 'Spike drift', value: '0 / 1,250' },
      { label: 'Backend', value: 'WASM' },
    ],
    stack: ['Next.js', 'TypeScript', 'sql.js', 'SQLite', 'Seeded Benchmarks'],
    videoSrc: '/videos/telemetry.mp4',
    posterSrc: '/videos/telemetry-poster.jpg',
    hasAudio: true,
    links: [
      { label: 'Try Live', href: 'https://telemetry-puce-two.vercel.app', primary: true },
      { label: 'Source', href: 'https://github.com/dibtracog/telemetry' },
    ],
  },
  {
    id: 'wifikeeper',
    index: '03',
    title: 'WifiKeeper',
    tagline: 'Windows tray utility for BITS Pilani Wi-Fi auth and WARP coexistence.',
    category: 'Windows C#',
    badge: 'Win Release',
    summary:
      'Small C# / .NET Framework 4.8 tray app compiled with Windows built-in csc.exe. It logs into the FortiGate captive portal, sends keepalives, and reconnects cleanly after sleep.',
    constraint:
      'Campus FortiGate portals drop silently, sleep stalls authentication, and Cloudflare WARP intercepts captive-portal HTTP probes.',
    engineering:
      'Binds portal HTTP checks to the physical Wi-Fi adapter, detects WARP handshakes so it waits instead of bouncing Wi-Fi, encrypts saved passwords with Windows DPAPI, and stops retrying on bad credentials to prevent lockouts.',
    honestStatus:
      'Open-source utility running daily on my own laptop. No claim of wide campus adoption.',
    formula: {
      label: 'Zero-Dependency Build',
      code: 'csc.exe -> bin\\WifiKeeper.exe (135 KB, .NET 4.8, C# 5)',
    },
    metrics: [
      { label: 'Binary size', value: '135 KB' },
      { label: 'Installs', value: '0' },
      { label: 'Credentials', value: 'DPAPI' },
    ],
    stack: ['C# 5', '.NET 4.8', 'WinForms Tray', 'DPAPI', 'FortiGate HTTP'],
    videoSrc: '/videos/wifikeeper.mp4',
    posterSrc: '/videos/wifikeeper-poster.jpg',
    hasAudio: true,
    links: [
      { label: 'Download .zip', href: 'https://github.com/dibtracog/WifiKeeper/releases/latest', primary: true },
      { label: 'Source', href: 'https://github.com/dibtracog/WifiKeeper' },
    ],
  },
  {
    id: 'diet-tracker',
    index: '04',
    title: 'Diet-Tracker',
    tagline: 'Mobile nutrition PWA with zero-cost external JSON meal import.',
    category: 'PWA',
    badge: '$0 AI cost',
    summary:
      'Android-friendly log for meals, water, weight, and habits running in login-free local demo mode. Open Paste to try importing a structured meal JSON reply right away.',
    constraint:
      'Embedded vision-LLM APIs charge real money per meal photo, and Vercel Hobby cannot run frequent 5-minute reminder crons.',
    engineering:
      'Built a copy/paste JSON protocol for any free external AI with alias matching, schema checks, and edit-before-save preview ($0 runtime AI bill), plus Supabase pg_cron pushing Web Push reminders every 5 minutes.',
    honestStatus:
      'Single-user personal PWA deployed in an isolated browser-only demo mode so visitors can test every flow without touching my live database.',
    formula: {
      label: 'Zero-Cost Meal Flow',
      code: 'Photo -> Any Free AI -> Validated JSON Paste -> Preview & Save ($0/mo)',
    },
    metrics: [
      { label: 'AI cost', value: '$0/mo' },
      { label: 'Reminders', value: '5 min' },
      { label: 'Offline', value: 'SW queue' },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase pg_cron', 'Web Push', 'PWA'],
    videoSrc: '/videos/diet-tracker.mp4',
    posterSrc: '/videos/diet-tracker-poster.jpg',
    hasAudio: true,
    links: [
      { label: 'Try Demo', href: 'https://diet-tracker-demo.vercel.app', primary: true },
      { label: 'Source', href: 'https://github.com/dibtracog/Diet-Tracker' },
    ],
  },
  {
    id: 'manager',
    index: '05',
    title: 'Manager',
    tagline: 'Fast-capture task feed with deterministic local ranking.',
    category: 'Local-first',
    badge: '7 test suites',
    summary:
      'Feed-style task and notes tool built so capture never stalls. Drop text, voice notes, screenshots, or PDFs in under 3 seconds without picking a folder or category first.',
    constraint:
      'Typical to-do apps slow down during capture, while naive cloud sync risks corrupting stored media blobs or dropping edits across tabs.',
    engineering:
      'Wrote a sub-millisecond deterministic ranking formula (weight, momentum, votes, and time decay with zero AI calls), IndexedDB media storage, Google Drive OAuth backups with token refresh, and cross-tab sync guards.',
    honestStatus:
      'Personal tool with Vitest tests covering formula, backup, token, and sync modules. Works locally with no account required.',
    formula: {
      label: 'Local Relevance Formula (<1 ms)',
      code: 'R = (W + M + V) * T   where T = 1 / (1 + dt / 36)^0.8',
    },
    metrics: [
      { label: 'Rank speed', value: '< 1 ms' },
      { label: 'Test suites', value: '7 files' },
      { label: 'Storage', value: 'IndexedDB' },
    ],
    stack: ['React', 'Vite', 'IndexedDB', 'Supabase', 'Drive OAuth', 'Vitest'],
    videoSrc: '/videos/manager.mp4',
    posterSrc: '/videos/manager-poster.jpg',
    hasAudio: true,
    links: [
      { label: 'Open App', href: 'https://manager-598.vercel.app', primary: true },
      { label: 'Source', href: 'https://github.com/dibtracog/Manager' },
    ],
  },
];
