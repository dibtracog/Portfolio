import { ArrowLeft, ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { ClockTower } from './ClockTower';

function GithubIcon({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const PRINCIPLES = [
  {
    index: '01',
    title: 'Free-tier constraints first',
    body: 'I try to solve problems without recurring API bills first: pasted JSON instead of paid vision APIs, pg_cron on free Postgres, and blog comments instead of paid Shopify review apps.',
  },
  {
    index: '02',
    title: 'Real failure modes over happy paths',
    body: 'Most real learning here came from ugly bugs: outlier spikes skewing predictions, Cloudflare WARP colliding with campus Wi-Fi portals, theme overwrites, and stale browser tabs.',
  },
  {
    index: '03',
    title: 'Honest about AI, accountable for the build',
    body: 'AI tools write most of the code. My part is scoping clearly, catching bad shortcuts, testing the live flows myself, and actually shipping things that work.',
  },
];

interface AboutPageProps {
  firefliesOn: boolean;
  onToggleFireflies: () => void;
  onBack: () => void;
  onSelectProject: (id: string) => void;
}

export function AboutPage({
  firefliesOn,
  onToggleFireflies,
  onBack,
  onSelectProject,
}: AboutPageProps) {
  return (
    <div className="relative z-10 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#060605]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs text-[#E4DFCE] transition-colors hover:text-[#F5D061]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span>Back</span>
          </button>

          <span className="font-mono text-[11px] tracking-widest text-[#F5D061] uppercase">
            About
          </span>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#F5D061]/35 bg-[#F5D061]/[0.08] px-3 py-1.5 font-mono text-xs font-medium text-[#F5D061] transition-colors hover:bg-[#F5D061] hover:text-[#060605] sm:text-sm"
            >
              <GithubIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={onToggleFireflies}
              aria-label={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
              title={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-white/[0.06]"
            >
              <span
                aria-hidden="true"
                className={
                  firefliesOn
                    ? 'h-1.5 w-1.5 rounded-full bg-[#F5D061] shadow-[0_0_8px_rgba(245,208,97,0.95)]'
                    : 'h-1.5 w-1.5 rounded-full bg-[#5A5850]'
                }
              />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero framed directly in front of the golden BITS Pilani Clock Tower silhouette */}
        <section className="relative overflow-hidden border-b border-white/[0.07]">
          <div className="relative mx-auto flex min-h-[540px] max-w-5xl items-center px-5 py-16 sm:min-h-[600px] sm:px-8 sm:py-24">
            {/* Golden Clock Tower silhouette layer */}
            <ClockTower className="absolute -bottom-2 left-1/2 h-[480px] w-[460px] -translate-x-1/2 opacity-90 sm:h-[580px] sm:w-[560px] md:left-auto md:right-[-16px] md:h-[620px] md:w-[590px] md:translate-x-0 md:opacity-100" />

            {/* Gentle readability fade only behind the text side, leaving the golden tower bright */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(56% 72% at 24% 52%, rgba(6,6,5,0.72) 0%, rgba(6,6,5,0.34) 55%, rgba(6,6,5,0.04) 100%)',
              }}
            />

            {/* Foreground text content */}
            <div className="relative z-10 max-w-xl">
              <p className="font-mono text-xs tracking-[0.1em] text-[#F5D061] uppercase">
                {PROFILE.campus}
              </p>

              <h1 className="mt-3 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F3EFE4] sm:text-6xl">
                {PROFILE.name}
              </h1>

              {/* Core BITS identity facts */}
              <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-white/[0.1] py-5 sm:grid-cols-3 sm:gap-5">
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-[#9A9587] uppercase">
                    Campus
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F3EFE4]">
                    Pilani Campus
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-[#9A9587] uppercase">
                    Branch
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F3EFE4]">
                    {PROFILE.branch}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-[#9A9587] uppercase">
                    Status
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5D061]">
                    {PROFILE.year}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#D8D3C6]">
                I am a {PROFILE.year.toLowerCase()} {PROFILE.branch} student at {PROFILE.campus}. I use AI tools to build fast, keep everything honest, and focus on real constraints, debugging, and live browser demos anyone can test without signing in.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F5D061] px-5 py-2.5 text-sm font-semibold text-[#060605] transition-colors hover:bg-[#F9DF8B] active:scale-[0.98]"
                >
                  <GithubIcon />
                  <span>GitHub (@{PROFILE.handle})</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} />
                </a>
                {PROFILE.email && (
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 font-mono text-xs text-[#E4DFCE] transition-colors hover:border-[#F5D061]/70 hover:text-[#F5D061]"
                  >
                    Email
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* How I build */}
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="font-mono text-[11px] tracking-wider text-[#F5D061] uppercase">
            How I build
          </p>

          <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PRINCIPLES.map((item) => (
              <div key={item.index} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <span className="font-mono text-xs text-[#F5D061] tabular-nums sm:col-span-1">
                  {item.index}
                </span>
                <h2 className="text-sm font-semibold text-[#F3EFE4] sm:col-span-4">
                  {item.title}
                </h2>
                <p className="max-w-prose text-sm leading-relaxed text-[#B6B1A2] sm:col-span-7">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Quick jump to projects + Back to top */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-[#D8D3C6] transition-colors hover:border-[#F5D061]/60 hover:text-[#F5D061]"
                >
                  <span className="text-[#F5D061] tabular-nums">{project.index}</span>
                  <span>{project.title}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/[0.06] px-3.5 py-2 font-mono text-xs text-[#F5D061] transition-colors hover:bg-[#F5D061] hover:text-[#060605]"
            >
              <ArrowUp className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span>Back to top</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
