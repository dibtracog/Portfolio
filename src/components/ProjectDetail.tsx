import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { ProjectItem } from '../data/projects';
import { DemoVideo } from './DemoVideo';

function GithubIcon({ className = 'h-3.5 w-3.5 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

interface ProjectDetailProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
  firefliesOn: boolean;
  onToggleFireflies: () => void;
  onBack: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onSelectProject: (id: string) => void;
}

export function ProjectDetail({
  project,
  prevProject,
  nextProject,
  firefliesOn,
  onToggleFireflies,
  onBack,
  onOpenAbout,
  onOpenContact,
  onSelectProject,
}: ProjectDetailProps) {
  const primaryLink = project.links.find((l) => l.primary) ?? project.links[0];
  const secondaryLink = project.links.find((l) => l !== primaryLink);
  const isDownload = primaryLink?.label.toLowerCase().includes('download');

  return (
    <div className="relative z-10 min-h-screen">
      {/* Clean minimal header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#060605]/80 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-4xl grid-cols-3 items-center px-5">
          <div className="flex justify-start">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full px-2 py-1 font-mono text-xs text-[#E4DFCE] transition-colors hover:text-[#F5D061]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              <span>Back</span>
            </button>
          </div>

          <span className="text-center font-mono text-[11px] tracking-widest text-[#9A9587] tabular-nums">
            <span className="text-[#F5D061]">{project.index}</span> / 05
          </span>

          <div className="flex items-center justify-end gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenAbout}
              className="hidden cursor-pointer font-mono text-xs text-[#E4DFCE] transition-colors hover:text-[#F5D061] sm:inline"
            >
              About
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden cursor-pointer font-mono text-xs text-[#E4DFCE] transition-colors hover:text-[#F5D061] md:inline"
            >
              Contact
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D061]/40 bg-[#F5D061]/[0.09] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5D061] transition-all hover:bg-[#F5D061] hover:text-[#060605] active:scale-[0.98] sm:px-4 sm:text-[13px]"
            >
              <GithubIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={onToggleFireflies}
              aria-label={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
              title={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/[0.06]"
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

      <main className="mx-auto max-w-4xl px-5 pt-6 pb-16 sm:pt-8 sm:pb-24">
        {/* Video stage matching the zoom-in target rect */}
        <DemoVideo
          key={project.id}
          src={project.videoSrc}
          poster={project.posterSrc}
          title={project.title}
          hasAudio={project.hasAudio}
          autoPlayOnMount
        />

        {/* Title + actions */}
        <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-b border-white/[0.08] pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#9A9587] uppercase tabular-nums">
              <span className="text-[#F5D061]">{project.index}</span> · {project.category} · {project.badge}
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F3EFE4] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#B6B1A2] sm:text-base">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {primaryLink && (
              <a
                href={primaryLink.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F5D061] px-4 py-2.5 text-xs font-semibold text-[#060605] transition-colors hover:bg-[#F9DF8B] active:scale-[0.98]"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 font-mono text-xs text-[#E4DFCE] transition-colors hover:border-[#F5D061]/70 hover:text-[#F5D061] active:scale-[0.98]"
              >
                <GithubIcon />
                <span>{secondaryLink.label}</span>
              </a>
            )}
          </div>
        </div>

        {/* Summary + metrics */}
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <p className="max-w-prose text-[15px] leading-relaxed text-[#D8D3C6]">
              {project.summary}
            </p>
            <p className="mt-4 font-mono text-[11px] text-[#8E8A7C]">
              {project.stack.join(' · ')}
            </p>
          </div>

          <dl className="grid grid-cols-3 divide-x divide-white/[0.08] md:col-span-5">
            {project.metrics.map((m) => (
              <div key={m.label} className="min-w-0 px-2.5 first:pl-0 last:pr-0 sm:px-3">
                <dt className="truncate font-mono text-[10px] text-[#8E8A7C] uppercase">
                  {m.label}
                </dt>
                <dd className="mt-1 whitespace-nowrap font-mono text-sm font-medium text-[#F3EFE4] tabular-nums sm:text-base md:text-[17px]">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Honest engineering notes */}
        <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-8 text-sm leading-relaxed sm:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h2 className="font-mono text-[11px] tracking-wider text-[#F5D061] uppercase">
                Constraint
              </h2>
              <p className="mt-2 text-[#CFCAC0]">{project.constraint}</p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] tracking-wider text-[#F5D061] uppercase">
                How it works
              </h2>
              <p className="mt-2 text-[#CFCAC0]">{project.engineering}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="font-mono text-[11px] tracking-wider text-[#F5D061] uppercase">
                Status
              </h2>
              <p className="mt-2 text-[#A6A192]">{project.honestStatus}</p>
            </div>
            {project.formula && (
              <div className="border-l-2 border-[#F5D061] pl-4">
                <p className="font-mono text-[10px] tracking-wider text-[#8E8A7C] uppercase">
                  {project.formula.label}
                </p>
                <code className="mt-1.5 block break-words font-mono text-xs text-[#F3EFE4] tabular-nums">
                  {project.formula.code}
                </code>
              </div>
            )}
          </div>
        </div>

        {/* Bottom navigation with explicit Back to top button */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 font-mono text-xs text-[#D8D3C6] transition-colors hover:border-[#F5D061]/60 hover:text-[#F5D061]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              <span>{prevProject.title}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 font-mono text-xs text-[#D8D3C6] transition-colors hover:border-[#F5D061]/60 hover:text-[#F5D061]"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            </button>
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
      </main>
    </div>
  );
}
