import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Download, ExternalLink } from 'lucide-react';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import { DemoVideo } from './components/DemoVideo';
import { Fireflies } from './components/Fireflies';

function GithubIcon({ className = 'h-3.5 w-3.5 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const NOTES = [
  {
    index: '01',
    title: 'Work around costs first',
    body: 'I try to solve problems with free tools before paying for APIs or SaaS plugins: pasted JSON instead of vision-LLM billing, pg_cron on free Postgres, and blog comments instead of Shopify review apps.',
  },
  {
    index: '02',
    title: 'Chase the ugly bugs',
    body: 'Most real learning in these repos came from things breaking: outlier spikes skewing forecasts, WARP clashing with campus Wi-Fi portals, theme overwrites, and stale browser tabs.',
  },
  {
    index: '03',
    title: 'Say how it was made',
    body: 'AI tools wrote most of the code here. My part is picking the right scope, questioning bad shortcuts, testing the live flows myself, and actually getting things shipped.',
  },
];

export default function App() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [firefliesOn, setFirefliesOn] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const sections = PROJECTS.map((p) => document.getElementById(p.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    for (const section of sections) {
      io.observe(section);
    }
    return () => io.disconnect();
  }, []);

  return (
    <div id="top" className="relative min-h-screen text-[#ECEBE4]">
      <Fireflies enabled={firefliesOn} />

      <div className="mx-auto max-w-[1320px] lg:grid lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* Left Sticky Identity & Index Spine */}
        <aside className="relative z-10 border-b border-[#262520] px-5 py-8 sm:px-8 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:border-r lg:border-b-0 lg:px-8 lg:py-12">
          <div>
            <a href="#top" className="group inline-block">
              <div className="flex items-start gap-2.5">
                <h1 className="font-display text-[1.95rem] leading-[0.94] font-extrabold tracking-[-0.03em] text-[#ECEBE4] sm:text-[2.2rem]">
                  {PROFILE.firstName}
                  <br />
                  {PROFILE.lastName}
                </h1>
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 bg-[#F2C94C] transition-transform duration-150 group-hover:scale-110"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] text-[#8A887E]">
                {PROFILE.location}
              </p>
            </a>

            <p className="mt-6 max-w-[260px] text-[13px] leading-relaxed text-[#B6B3A8]">
              Five AI-assisted builds kept honest. Live demos run without login walls so you can click around and judge them yourself.
            </p>

            {/* Desktop vertical scroll-tracked index */}
            <nav aria-label="Projects" className="mt-10 hidden border-t border-[#262520] lg:block">
              {PROJECTS.map((project) => {
                const isActive = activeId === project.id;
                return (
                  <a
                    key={project.id}
                    href={`#${project.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setActiveId(project.id)}
                    className={`group flex items-center gap-3 border-b border-[#262520] border-l-2 py-3 pr-2 pl-3 transition-colors duration-150 ${
                      isActive
                        ? 'border-l-[#F2C94C] bg-[#F2C94C]/[0.06] text-[#ECEBE4]'
                        : 'border-l-transparent text-[#8A887E] hover:bg-white/[0.02] hover:text-[#ECEBE4]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[#F2C94C]' : 'text-[#6A685F] group-hover:text-[#F2C94C]'
                      }`}
                    >
                      {project.index}
                    </span>
                    <span className="flex-1 text-[13px] font-medium">
                      {project.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#6A685F]">
                      {project.category}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Mobile compact jump row */}
            <nav aria-label="Jump to project" className="mt-6 flex flex-wrap gap-1.5 lg:hidden">
              {PROJECTS.map((project) => {
                const isActive = activeId === project.id;
                return (
                  <a
                    key={project.id}
                    href={`#${project.id}`}
                    onClick={() => setActiveId(project.id)}
                    className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] tabular-nums transition-colors ${
                      isActive
                        ? 'border-[#F2C94C] bg-[#F2C94C] text-[#0B0B0A]'
                        : 'border-[#262520] text-[#B6B3A8] hover:border-[#8A887E] hover:text-[#ECEBE4]'
                    }`}
                  >
                    <span>{project.index}</span>
                    <span>{project.title}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Spine footer: status, links & fireflies toggle */}
          <div className="mt-8 space-y-4 border-t border-[#262520] pt-5 lg:mt-10">
            <p className="text-[12px] leading-relaxed text-[#8A887E]">
              {PROFILE.status}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[#ECEBE4] transition-colors hover:text-[#F2C94C]"
              >
                <GithubIcon />
                <span>@{PROFILE.handle}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} />
              </a>
              {PROFILE.email && (
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-[#8A887E] transition-colors hover:text-[#F2C94C]"
                >
                  Email
                </a>
              )}
              {PROFILE.xUrl && (
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 font-mono text-[#8A887E] transition-colors hover:text-[#F2C94C]"
                >
                  X
                  <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                </a>
              )}
              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 font-mono text-[#8A887E] transition-colors hover:text-[#F2C94C]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                </a>
              )}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setFirefliesOn((prev) => !prev)}
                aria-label={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#262520] px-2.5 py-1.5 font-mono text-[11px] text-[#B6B3A8] transition-colors hover:border-[#F2C94C]/70 hover:text-[#ECEBE4] active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className={
                    firefliesOn
                      ? 'h-1.5 w-1.5 rounded-full bg-[#F2C94C] shadow-[0_0_8px_rgba(242,201,76,0.9)]'
                      : 'h-1.5 w-1.5 rounded-full bg-[#5A5850]'
                  }
                />
                <span>{firefliesOn ? 'Fireflies: on' : 'Fireflies: off'}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right Exhibition Column (starts directly with DecorIn above the fold) */}
        <main className="relative z-10 px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <div>
            {PROJECTS.map((project, idx) => {
              const primaryLink = project.links.find((l) => l.primary) ?? project.links[0];
              const secondaryLink = project.links.find((l) => l !== primaryLink);
              const isDownload = primaryLink?.label.toLowerCase().includes('download');

              return (
                <article
                  key={project.id}
                  id={project.id}
                  className={idx === 0 ? 'pb-14' : 'border-t border-[#262520] py-14'}
                >
                  {/* Video frame first */}
                  <DemoVideo
                    src={project.videoSrc}
                    poster={project.posterSrc}
                    title={project.title}
                    hasAudio={project.hasAudio}
                  />

                  {/* Title + action bar */}
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#262520] pb-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#8A887E] tabular-nums">
                        <span className="text-[#F2C94C]">{project.index}</span>
                        {' / '}
                        {project.category}
                        {' / '}
                        {project.badge}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#ECEBE4] sm:text-[2rem]">
                        {project.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {primaryLink && (
                        <a
                          href={primaryLink.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#F2C94C] px-3.5 py-2 text-xs font-semibold text-[#0B0B0A] transition-colors hover:bg-[#F7D774] active:scale-[0.98]"
                        >
                          {isDownload ? (
                            <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                          ) : (
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                          )}
                          <span>{primaryLink.label}</span>
                        </a>
                      )}
                      {secondaryLink && (
                        <a
                          href={secondaryLink.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#262520] px-3 py-2 font-mono text-xs text-[#ECEBE4] transition-colors hover:border-[#F2C94C] hover:text-[#F2C94C] active:scale-[0.98]"
                        >
                          <GithubIcon />
                          <span>{secondaryLink.label}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Summary + metrics */}
                  <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-7">
                      <p className="max-w-prose text-[14px] leading-relaxed text-[#C9C6BB]">
                        {project.summary}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-[#7A786E]">
                        {project.stack.join(' / ')}
                      </p>
                    </div>

                    <dl className="grid grid-cols-3 divide-x divide-[#262520] md:col-span-5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="px-3 first:pl-0 last:pr-0">
                          <dt className="font-mono text-[10px] text-[#7A786E] uppercase">
                            {metric.label}
                          </dt>
                          <dd className="mt-1 font-mono text-base font-medium text-[#ECEBE4] tabular-nums sm:text-lg">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Progressive disclosure notes */}
                  <details className="tech-notes mt-6 border-t border-[#262520]/80 pt-3.5">
                    <summary className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] text-[#8A887E] select-none transition-colors hover:text-[#F2C94C]">
                      <span aria-hidden="true" className="notes-plus text-sm leading-none text-[#F2C94C]">
                        +
                      </span>
                      <span>Under the hood</span>
                    </summary>

                    <div className="grid gap-6 pt-5 pb-1 text-[13px] leading-relaxed sm:grid-cols-2">
                      <div className="space-y-4">
                        <div>
                          <p className="font-mono text-[10px] text-[#7A786E] uppercase">
                            Constraint
                          </p>
                          <p className="mt-1 text-[#C9C6BB]">{project.constraint}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] text-[#7A786E] uppercase">
                            How it works
                          </p>
                          <p className="mt-1 text-[#C9C6BB]">{project.engineering}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="font-mono text-[10px] text-[#7A786E] uppercase">
                            Status
                          </p>
                          <p className="mt-1 text-[#9D9B90]">{project.honestStatus}</p>
                        </div>
                        {project.formula && (
                          <div className="border-l-2 border-[#F2C94C] pl-3.5">
                            <p className="font-mono text-[10px] text-[#7A786E] uppercase">
                              {project.formula.label}
                            </p>
                            <code className="mt-1 block break-words font-mono text-xs text-[#ECEBE4] tabular-nums">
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

          {/* Closing notes strip */}
          <section aria-labelledby="how-i-build" className="border-t border-[#262520] pt-14 pb-10">
            <h2 id="how-i-build" className="font-mono text-[11px] text-[#F2C94C] uppercase">
              How I build
            </h2>

            <div className="mt-5 divide-y divide-[#262520] border-y border-[#262520]">
              {NOTES.map((item) => (
                <div key={item.index} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-[11px] text-[#F2C94C] tabular-nums sm:col-span-1">
                    {item.index}
                  </span>
                  <h3 className="text-sm font-semibold text-[#ECEBE4] sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="max-w-prose text-[13px] leading-relaxed text-[#9D9B90] sm:col-span-7">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <footer className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-6 font-mono text-[11px] text-[#7A786E]">
            <span>{PROFILE.name} / {PROFILE.location}</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[#B6B3A8] transition-colors hover:text-[#F2C94C]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3 shrink-0" strokeWidth={1.75} />
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}
