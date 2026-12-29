import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Download,
  ExternalLink,
} from 'lucide-react';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import { DemoVideo } from './components/DemoVideo';
import { Fireflies } from './components/Fireflies';

function Github({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const APPROACH = [
  {
    index: '01',
    title: 'Zero-cost architectures first',
    body: 'Instead of defaulting to paid APIs or SaaS plugins, I design around platform constraints: external AI JSON paste protocols ($0/mo), Supabase pg_cron on free hosting, and tag-encoded blog comments instead of paid review apps.',
  },
  {
    index: '02',
    title: 'Test failure modes, not happy paths',
    body: 'The interesting engineering happens in ugly edge cases—outlier spikes in forecasting, captive portals fighting Cloudflare WARP, Shopify theme overwrites, and cross-tab sync conflicts.',
  },
  {
    index: '03',
    title: 'Honest about AI, accountable for the build',
    body: 'AI writes most of my code. I don’t pretend otherwise. My value is specifying cleanly, catching broken edge cases, verifying live demos, and shipping a working v1 fast.',
  },
];

export default function App() {
  const headerRef = useRef<HTMLElement | null>(null);
  const [firefliesOn, setFirefliesOn] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Fallback for browsers without CSS container scroll-state queries
  useEffect(() => {
    if (CSS.supports('container-type', 'scroll-state')) return;
    const bar = headerRef.current;
    if (!bar) return;

    let lastY = window.scrollY;
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxScroll));
      if (y === lastY) return;
      bar.classList.toggle('is-hidden', y > lastY && y > bar.offsetHeight);
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div id="top" className="relative min-h-screen text-zinc-100">
      <Fireflies enabled={firefliesOn} />

      {/* Compact single-row sticky header (auto-hides on scroll down) */}
      <header
        ref={headerRef}
        className="site-header border-b border-white/[0.06] bg-zinc-950/85 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-zinc-50 transition-colors hover:text-white"
          >
            {PROFILE.name}
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-5 text-xs font-medium text-zinc-400 sm:gap-6">
            <a href="#work" className="transition-colors hover:text-zinc-100">
              Work
            </a>
            <a href="#approach" className="hidden transition-colors hover:text-zinc-100 sm:inline">
              Approach
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-zinc-200 transition-colors hover:text-white"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={() => setFirefliesOn((prev) => !prev)}
              aria-label={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
              title={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-white/[0.06] active:scale-[0.96]"
            >
              <span
                className={
                  firefliesOn
                    ? 'h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_rgba(253,230,138,0.85)] transition-all duration-200'
                    : 'h-1.5 w-1.5 rounded-full bg-zinc-600 transition-all duration-200'
                }
              />
            </button>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        {/* Editorial Hero + 5-Project Quick-Jump Index */}
        <section className="mx-auto max-w-5xl px-5 pt-16 pb-14 md:px-8 md:pt-24 md:pb-20">
          <p className="font-mono text-xs text-zinc-400">
            {PROFILE.location.replace(', India', '')} · Open to Product &amp; Frontend Internships
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl leading-[1.06] font-semibold tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-[4rem]">
            Building &amp; shipping real products{' '}
            <span className="font-serif-accent text-[1.12em] font-normal italic tracking-normal text-amber-200/95">
              fast
            </span>{' '}
            — under tight constraints.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
            AI-assisted builds focused on zero-cost architecture, real debugging, and live browser
            demos you can test without signing in.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-all duration-150 ease-out hover:bg-white active:scale-[0.98]"
            >
              Explore work
              <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <Github className="h-3.5 w-3.5 shrink-0" />
              github.com/{PROFILE.handle}
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            </a>
          </div>

          {/* Minimal 5-project jump index */}
          <nav
            aria-label="Project index"
            className="mt-14 divide-y divide-white/[0.06] border-y border-white/[0.08]"
          >
            {PROJECTS.map((project) => (
              <a
                key={project.id}
                href={`#${project.id}`}
                className="group flex items-center gap-4 px-2 py-3.5 transition-colors duration-150 hover:bg-white/[0.025] sm:gap-6 sm:px-3"
              >
                <span className="w-6 shrink-0 font-mono text-xs text-zinc-500 tabular-nums">
                  {project.index}
                </span>
                <span className="w-28 shrink-0 text-sm font-medium text-zinc-100 sm:w-36">
                  {project.title}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs text-zinc-400 group-hover:text-zinc-300">
                  {project.tagline}
                </span>
                <span className="hidden shrink-0 font-mono text-[11px] text-zinc-500 md:inline">
                  {project.category}
                </span>
                <ArrowDownRight
                  className="h-3.5 w-3.5 shrink-0 text-zinc-600 transition-colors group-hover:text-zinc-200"
                  strokeWidth={1.75}
                />
              </a>
            ))}
          </nav>
        </section>

        {/* Full-width Video Gallery */}
        <section id="work" className="mx-auto max-w-5xl px-5 py-8 md:px-8 md:py-12">
          <div className="space-y-24 sm:space-y-28">
            {PROJECTS.map((project) => {
              const primaryLink = project.links.find((l) => l.primary) ?? project.links[0];
              const secondaryLink = project.links.find((l) => l !== primaryLink);
              const isDownload = primaryLink?.label.toLowerCase().includes('download');

              return (
                <article
                  key={project.id}
                  id={project.id}
                  className="border-t border-white/[0.08] pt-10 first:border-t-0 first:pt-0"
                >
                  {/* Top Bar */}
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                        {project.index} · {project.category} · {project.badge}
                      </p>
                      <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {primaryLink && (
                        <a
                          href={primaryLink.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-medium text-zinc-950 transition-all duration-150 ease-out hover:bg-white active:scale-[0.98]"
                        >
                          {isDownload ? (
                            <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                          ) : (
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                          )}
                          {primaryLink.label}
                        </a>
                      )}
                      {secondaryLink && (
                        <a
                          href={secondaryLink.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.10] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white active:scale-[0.98]"
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" />
                          Source
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Dominant Full-Width 16:9 Video Stage */}
                  <DemoVideo
                    src={project.videoSrc}
                    poster={project.posterSrc}
                    title={project.title}
                    hasAudio={project.hasAudio}
                  />

                  {/* Caption & Metrics Strip */}
                  <div className="grid gap-8 pt-6 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-7">
                      <p className="max-w-prose text-sm leading-relaxed text-zinc-300/90">
                        {project.summary}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-zinc-500">
                        {project.stack.join(' · ')}
                      </p>
                    </div>

                    <dl className="grid grid-cols-3 divide-x divide-white/[0.08] lg:col-span-5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="px-3 first:pl-0 last:pr-0">
                          <dt className="text-[11px] text-zinc-500">{metric.label}</dt>
                          <dd className="mt-1 font-mono text-lg font-medium text-zinc-100 tabular-nums sm:text-xl">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* On-Demand Engineering Breakdown */}
                  <details className="tech-notes mt-6 border-t border-white/[0.06] pt-4">
                    <summary className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-400 select-none transition-colors hover:text-zinc-100">
                      <ChevronRight className="notes-chevron h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                      <span>Engineering notes &amp; honest status</span>
                    </summary>

                    <div className="grid gap-6 pt-5 pb-2 text-[13px] leading-relaxed sm:grid-cols-2">
                      <div className="space-y-4">
                        <div>
                          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                            Constraint
                          </p>
                          <p className="mt-1.5 text-zinc-300">{project.constraint}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                            Architecture
                          </p>
                          <p className="mt-1.5 text-zinc-300">{project.engineering}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                            Current status
                          </p>
                          <p className="mt-1.5 text-zinc-400">{project.honestStatus}</p>
                        </div>
                        {project.formula && (
                          <div className="border-l-2 border-amber-300/50 pl-3.5">
                            <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                              {project.formula.label}
                            </p>
                            <code className="mt-1.5 block break-words font-mono text-xs text-zinc-200 tabular-nums">
                              {project.formula.code}
                            </code>
                          </div>
                        )}
                      </div>
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        </section>

        {/* Editorial Approach Section */}
        <section id="approach" className="mx-auto mt-16 max-w-5xl border-t border-white/[0.08] px-5 py-20 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Approach
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-zinc-50">
                Transparent about AI. Accountable for what ships.
              </h2>
            </div>

            <div className="divide-y divide-white/[0.06] border-t border-white/[0.06] lg:col-span-8 lg:border-t-0">
              {APPROACH.map((item) => (
                <div
                  key={item.index}
                  className="grid gap-2 py-6 first:pt-6 sm:grid-cols-12 sm:gap-6 lg:first:pt-0"
                >
                  <span className="font-mono text-xs text-zinc-500 tabular-nums sm:col-span-2">
                    {item.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-sm font-medium text-zinc-100">{item.title}</h3>
                    <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-zinc-400">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>
            <span className="font-medium text-zinc-200">{PROFILE.name}</span> · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            </a>
            {PROFILE.email && (
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors hover:text-zinc-100"
              >
                Email
              </a>
            )}
            {PROFILE.xUrl && (
              <a
                href={PROFILE.xUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
              >
                X
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              </a>
            )}
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              </a>
            )}
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
