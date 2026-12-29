import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Mail,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import { DemoVideo } from './components/DemoVideo';

function Github({ className = 'h-4 w-4 shrink-0' }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const PROOF_STATS = [
  { label: 'Shipped builds', value: '5' },
  { label: 'Live browser demos', value: '4' },
  { label: 'Native Windows release', value: '1' },
  { label: 'Commits on top build', value: '175+' },
];

const PRINCIPLES = [
  {
    icon: Cpu,
    title: 'Zero-cost architectures first',
    body: 'Instead of reaching for paid APIs or SaaS apps, I design around constraints: external AI JSON paste protocols ($0/mo), Supabase pg_cron on free hosting, and native blog comments instead of paid review plugins.',
  },
  {
    icon: Wrench,
    title: 'Test failure modes, not happy paths',
    body: 'Every serious build here came from debugging something ugly—outlier spikes in predictions, captive portals colliding with WARP VPNs, Shopify theme overwrites, and cross-tab sync conflicts.',
  },
  {
    icon: CheckCircle2,
    title: 'Honest about AI, accountable for the product',
    body: 'AI writes most of my code. I don’t pretend to be a staff algorithms engineer. My value is specifying cleanly, catching broken edge cases, verifying live demos, and shipping fast.',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Subtle sticky header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-50">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-amber-400/30 bg-amber-400/10 font-mono text-[11px] font-semibold text-amber-300">
              CA
            </span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="flex items-center gap-5 text-xs font-medium text-zinc-400">
            <a href="#work" className="transition hover:text-zinc-100">
              Work
            </a>
            <a href="#approach" className="hidden transition hover:text-zinc-100 sm:inline">
              Approach
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-zinc-200 transition hover:border-white/20 hover:text-white active:scale-[0.98]"
            >
              <Github className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              <span>@{PROFILE.handle}</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          <div className="pointer-events-none absolute -top-32 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-amber-500/[0.05] blur-3xl" />
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {PROFILE.status}
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
              I build &amp; ship working products fast — with AI, constraints, and real debugging.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
              Everything here is AI-assisted. I don&apos;t pretend otherwise. What I bring is product judgment,
              zero-cost architectures around messy platform limits, and stubborn edge-case testing — backed by
              live demos you can break yourself.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-amber-200 active:scale-[0.98]"
              >
                Explore the 5 Builds
                <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:text-white active:scale-[0.98]"
              >
                <Github className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                GitHub (@{PROFILE.handle})
              </a>
            </div>

            {/* Proof metrics bar */}
            <dl className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PROOF_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.08] bg-zinc-900/50 px-4 py-3.5"
                >
                  <dt className="text-xs font-medium text-zinc-500">{stat.label}</dt>
                  <dd className="mt-1 font-mono text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 5 Flagship Project Showcases */}
        <section id="work" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-amber-400">
                Selected Proof of Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Five builds — live links, source code &amp; walkthroughs
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-500">
              Click any video to expand. Every web demo opens with zero login wall so you can test the mechanics directly.
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                id={project.id}
                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-5 sm:p-7"
              >
                <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
                  {/* Video Column */}
                  <div className="lg:col-span-6">
                    <DemoVideo
                      src={project.videoSrc}
                      poster={project.posterSrc}
                      title={project.title}
                      hasAudio={project.hasAudio}
                    />

                    {/* Key Metrics under Video */}
                    <dl className="mt-3 grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-white/[0.06] bg-zinc-950/60 px-3 py-2"
                        >
                          <dt className="truncate text-[11px] text-zinc-500">{m.label}</dt>
                          <dd className="mt-0.5 font-mono text-sm font-semibold text-zinc-100 tabular-nums">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Narrative Column */}
                  <div className="flex flex-col lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">{project.index}</span>
                      <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                        {project.category}
                      </span>
                      <span className="rounded-md border border-amber-400/20 bg-amber-400/10 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-zinc-300">{project.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400 max-w-prose">
                      {project.summary}
                    </p>

                    {/* Honest Case Study Breakdown */}
                    <div className="mt-5 grid gap-2.5 text-xs">
                      <div className="rounded-xl border border-white/[0.06] bg-zinc-950/50 p-3.5">
                        <p className="font-medium uppercase tracking-wider text-zinc-500">Real Constraint</p>
                        <p className="mt-1 leading-relaxed text-zinc-300">{project.constraint}</p>
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-zinc-950/50 p-3.5">
                        <p className="font-medium uppercase tracking-wider text-zinc-500">What Shows Skill (Even AI-Assisted)</p>
                        <p className="mt-1 leading-relaxed text-zinc-300">{project.engineering}</p>
                      </div>
                      <div className="flex items-start gap-2 rounded-xl border border-amber-500/15 bg-amber-500/[0.05] px-3.5 py-2.5 text-zinc-300">
                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" strokeWidth={1.75} />
                        <p className="leading-relaxed">
                          <span className="font-medium text-amber-200">Honest status:</span> {project.honestStatus}
                        </p>
                      </div>
                    </div>

                    {project.formula && (
                      <div className="mt-3 rounded-lg border border-white/[0.06] bg-zinc-950 px-3.5 py-2.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          {project.formula.label}
                        </p>
                        <code className="mt-1 block break-words font-mono text-xs text-amber-300 tabular-nums">
                          {project.formula.code}
                        </code>
                      </div>
                    )}

                    {/* Stack Chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.07] bg-zinc-800/40 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-1">
                      {project.links.map((link) => {
                        const isDownload = link.label.toLowerCase().includes('download');
                        return (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className={
                              link.primary
                                ? 'inline-flex items-center gap-1.5 rounded-lg bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-200 active:scale-[0.98]'
                                : 'inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white active:scale-[0.98]'
                            }
                          >
                            {isDownload ? (
                              <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                            ) : link.primary ? (
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                            ) : (
                              <Github className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                            )}
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How I Work */}
        <section id="approach" className="border-t border-white/[0.06] bg-zinc-900/25">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-amber-400">
              <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              How I Work
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Why hire a transparent AI-native builder?
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/[0.08] bg-zinc-900/50 p-6"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10 text-amber-300">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 text-base font-semibold tracking-tight text-zinc-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer CTA */}
      <footer className="border-t border-white/[0.08] bg-zinc-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-50">
              Need someone who can ship a working v1 this week?
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-zinc-400">
              {PROFILE.location} · Every repo above is public and auto-deploys from <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-xs text-zinc-300">main</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-amber-200 active:scale-[0.98]"
            >
              <Github className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              View GitHub Profile
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            </a>
            {PROFILE.email && (
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                Email
              </a>
            )}
            {PROFILE.xUrl && (
              <a
                href={PROFILE.xUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:text-white"
              >
                X <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              </a>
            )}
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:text-white"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
