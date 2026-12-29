import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';

function GithubIcon({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

interface ContactPageProps {
  firefliesOn: boolean;
  onToggleFireflies: () => void;
  onBack: () => void;
  onOpenAbout: () => void;
}

export function ContactPage({
  firefliesOn,
  onToggleFireflies,
  onBack,
  onOpenAbout,
}: ContactPageProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!PROFILE.email) return;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative z-10 flex h-dvh flex-col overflow-hidden">
      {/* Mathematically centered 3-column header */}
      <header className="relative z-30 shrink-0 border-b border-white/[0.06] bg-[#060605]/75 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-5xl grid-cols-3 items-center px-5 sm:px-8">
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

          <span className="text-center font-mono text-[11px] tracking-[0.14em] text-[#F5D061] uppercase">
            Contact
          </span>

          <div className="flex items-center justify-end gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenAbout}
              className="hidden cursor-pointer font-mono text-xs text-[#E4DFCE] transition-colors hover:text-[#F5D061] sm:inline"
            >
              About
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5D061]/40 bg-[#F5D061]/[0.09] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5D061] transition-all hover:bg-[#F5D061] hover:text-[#060605] active:scale-[0.98] sm:px-4 sm:text-[13px]"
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

      <main className="relative flex min-h-0 flex-1 items-center justify-center px-5">
        <section className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
          <p className="font-mono text-xs tracking-[0.16em] text-[#F5D061] uppercase">
            Get in touch
          </p>
          <h1 className="mt-3 font-display text-4xl leading-none font-extrabold tracking-[-0.035em] text-[#F3EFE4] sm:text-6xl">
            Contact
          </h1>

          <div className="mt-9 w-full divide-y divide-white/[0.09] border-y border-white/[0.09] text-left">
            {/* Email */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8A7C] uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 block break-all font-mono text-sm text-[#F3EFE4] transition-colors hover:text-[#F5D061]"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-[#E4DFCE] transition-colors hover:border-[#F5D061]/70 hover:text-[#F5D061] active:scale-[0.97]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#F5D061]" strokeWidth={2} />
                    <span className="text-[#F5D061]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* X */}
            <a
              href={PROFILE.xUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#F5D061]"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8A7C] uppercase">
                  X
                </p>
                <p className="mt-1 font-mono text-sm text-[#F3EFE4] transition-colors group-hover:text-[#F5D061]">
                  @ChetanAgarwal__
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8A7C] transition-colors group-hover:text-[#F5D061]" strokeWidth={1.75} />
            </a>

            {/* GitHub */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#F5D061]"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8A7C] uppercase">
                  GitHub
                </p>
                <p className="mt-1 font-mono text-sm text-[#F3EFE4] transition-colors group-hover:text-[#F5D061]">
                  @{PROFILE.handle}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8A7C] transition-colors group-hover:text-[#F5D061]" strokeWidth={1.75} />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
