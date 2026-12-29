import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from './data/profile';
import { PROJECTS, type ProjectItem } from './data/projects';
import { Fireflies } from './components/Fireflies';
import { ProjectDetail } from './components/ProjectDetail';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';

function GithubIcon({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

interface PortalPosition {
  left: string;
  top: string;
}

const DESKTOP_POSITIONS: Record<string, PortalPosition> = {
  decorin: { left: '4.5%', top: '56%' },
  telemetry: { left: '23.5%', top: '63%' },
  wifikeeper: { left: '41.5%', top: '39%' },
  'diet-tracker': { left: '60.5%', top: '21%' },
  manager: { left: '79.5%', top: '12%' },
};

interface ZoomState {
  project: ProjectItem;
  from: DOMRect;
  expanded: boolean;
}

type RouteView = 'home' | 'about' | 'contact' | string;

function getRouteFromHash(): RouteView {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw) return 'home';
  if (raw === 'about') return 'about';
  if (raw === 'contact') return 'contact';
  return PROJECTS.some((p) => p.id === raw) ? raw : 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteView>(() => getRouteFromHash());
  const [zoom, setZoom] = useState<ZoomState | null>(null);
  const [firefliesOn, setFirefliesOn] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const zoomTimerRef = useRef<number | null>(null);

  const isAbout = route === 'about';
  const isContact = route === 'contact';
  const activeIndex = useMemo(
    () =>
      route !== 'home' && route !== 'about' && route !== 'contact'
        ? PROJECTS.findIndex((p) => p.id === route)
        : -1,
    [route]
  );
  const activeProject = activeIndex >= 0 ? PROJECTS[activeIndex] : null;
  const isHome = !isAbout && !isContact && !activeProject;

  // Lock viewport scrollbars strictly on the main Firefly Liquid homepage
  useEffect(() => {
    document.documentElement.classList.toggle('home-locked', isHome);
    document.body.classList.toggle('home-locked', isHome);
    return () => {
      document.documentElement.classList.remove('home-locked');
      document.body.classList.remove('home-locked');
    };
  }, [isHome]);

  // Keep state synced with browser Back / Forward buttons
  useEffect(() => {
    const onHashChange = () => {
      const next = getRouteFromHash();
      setRoute(next);
      if (next !== 'home') window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (zoomTimerRef.current !== null) window.clearTimeout(zoomTimerRef.current);
    };
  }, []);

  const navigateToProject = (id: string) => {
    window.location.hash = id;
    setRoute(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToAbout = () => {
    window.location.hash = 'about';
    setRoute('about');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToContact = () => {
    window.location.hash = 'contact';
    setRoute('contact');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackHome = () => {
    if (window.location.hash) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    setRoute('home');
  };

  const handleOpenWithZoom = (project: ProjectItem, el: HTMLElement) => {
    if (zoom) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frame = el.querySelector('.portal-frame');
    const fromRect = frame?.getBoundingClientRect();

    if (prefersReduced || !fromRect) {
      navigateToProject(project.id);
      return;
    }

    setZoom({ project, from: fromRect, expanded: false });
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setZoom((prev) => (prev ? { ...prev, expanded: true } : null));
      });
    });

    zoomTimerRef.current = window.setTimeout(() => {
      navigateToProject(project.id);
      setZoom(null);
      zoomTimerRef.current = null;
    }, 430);
  };

  const targetZoomRect = useMemo(() => {
    if (typeof window === 'undefined') {
      return { left: 200, top: 88, width: 896, height: 504 };
    }
    const maxW = Math.min(896 - 40, window.innerWidth - 40);
    const width = Math.max(280, maxW);
    const height = (width * 9) / 16;
    const left = (window.innerWidth - width) / 2;
    const top = window.innerWidth >= 640 ? 96 : 88;
    return { left, top, width, height };
  }, [zoom]);

  const toggleFireflies = () => setFirefliesOn((prev) => !prev);

  return (
    <div id="top" className="relative min-h-dvh text-[#F3EFE4]">
      <Fireflies enabled={firefliesOn} mode={isHome ? 'stream' : 'ambient'} />

      {/* Ultra-light film grain */}
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-[3] opacity-[0.03]" />

      {isHome && (
        <div
          className={`relative z-10 h-dvh w-full overflow-hidden transition-opacity duration-300 ${
            zoom?.expanded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(52% 46% at 24% 72%, rgba(242,201,76,0.055), transparent 72%), radial-gradient(48% 44% at 78% 28%, rgba(242,201,76,0.06), transparent 70%)',
          }}
        >
          {/* Minimal top bar (zero bottom filler text) */}
          <header className="relative z-30 flex items-center justify-between px-5 pt-5 sm:px-9 sm:pt-7">
            <button
              type="button"
              onClick={navigateToAbout}
              className="inline-flex cursor-pointer items-center gap-2.5 font-mono text-[11px] tracking-[0.09em] text-[#E6E0CE]/85 uppercase transition-colors hover:text-[#F5D061]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F5D061] shadow-[0_0_10px_rgba(245,208,97,0.95)]"
              />
              <span>{PROFILE.name}</span>
              <span className="hidden text-[#8E8A7C] sm:inline">{PROFILE.location}</span>
            </button>

            <div className="flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={navigateToAbout}
                className="cursor-pointer font-mono text-xs tracking-[0.06em] text-[#E4DFCE] uppercase transition-colors hover:text-[#F5D061] sm:text-[13px]"
              >
                About
              </button>
              <button
                type="button"
                onClick={navigateToContact}
                className="cursor-pointer font-mono text-xs tracking-[0.06em] text-[#E4DFCE] uppercase transition-colors hover:text-[#F5D061] sm:text-[13px]"
              >
                Contact
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5D061]/40 bg-[#F5D061]/[0.09] px-4 py-1.5 font-mono text-xs font-medium tracking-[0.04em] text-[#F5D061] transition-all hover:bg-[#F5D061] hover:text-[#060605] active:scale-[0.98] sm:px-5 sm:py-2 sm:text-sm"
              >
                <GithubIcon className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} />
              </a>

              <button
                type="button"
                onClick={toggleFireflies}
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
          </header>

          {/* Desktop Firefly Liquid canvas layout (100% fits in viewport, zero scrollbars) */}
          <div className="hidden h-full w-full lg:block">
            <h1
              aria-hidden="true"
              className="pointer-events-none absolute font-display font-extrabold leading-[0.86] tracking-[-0.04em] text-[#F3EFE4] select-none"
              style={{
                left: '3.6vw',
                top: '11.5vh',
                fontSize: 'clamp(64px, 8.8vw, 168px)',
                textShadow: '0 22px 64px rgba(0,0,0,0.75)',
              }}
            >
              {PROFILE.firstName}
            </h1>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute font-display font-extrabold leading-[0.86] tracking-[-0.04em] text-[#F3EFE4] select-none"
              style={{
                right: '3.6vw',
                bottom: '5.5vh',
                fontSize: 'clamp(64px, 8.8vw, 168px)',
                textShadow: '0 22px 64px rgba(0,0,0,0.75)',
              }}
            >
              {PROFILE.lastName}
            </div>

            {PROJECTS.map((project) => {
              const pos = DESKTOP_POSITIONS[project.id] ?? { left: '40%', top: '40%' };
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={(e) => handleOpenWithZoom(project, e.currentTarget)}
                  className="portal-trigger group absolute z-20 flex cursor-pointer flex-col gap-2 text-left transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] focus-visible:outline-none"
                  style={{
                    left: pos.left,
                    top: pos.top,
                    width: 'clamp(192px, 16.5vw, 316px)',
                  }}
                >
                  <div className="portal-frame portal-card-shadow relative aspect-video w-full overflow-hidden rounded-xl bg-[#0E0E0C] transition-shadow duration-300">
                    <img
                      src={project.posterSrc}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2 px-0.5 [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                    <span className="text-[13px] font-semibold tracking-tight text-[#F3EFE4] transition-colors group-hover:text-[#F5D061]">
                      {project.title}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-[#F5D061]/85 uppercase tabular-nums">
                      {project.index} · {project.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile / Tablet compact zero-scrollbar layout */}
          <div className="flex h-[calc(100dvh-72px)] flex-col justify-center px-5 pb-6 lg:hidden">
            <h1 className="font-display text-[clamp(2.4rem,10vw,4rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-[#F3EFE4]">
              {PROFILE.firstName}
              <br />
              {PROFILE.lastName}
            </h1>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={(e) => handleOpenWithZoom(project, e.currentTarget)}
                  className={`portal-trigger group flex cursor-pointer flex-col gap-1.5 text-left ${
                    idx === 4 ? 'col-span-2 mx-auto w-[62%] sm:w-[48%]' : ''
                  }`}
                >
                  <div className="portal-frame portal-card-shadow aspect-video w-full overflow-hidden rounded-lg bg-[#0E0E0C]">
                    <img
                      src={project.posterSrc}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-1 px-0.5 [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                    <span className="truncate text-xs font-semibold text-[#F3EFE4]">
                      {project.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[#F5D061]/85 tabular-nums">
                      {project.index}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {isAbout && (
        <AboutPage
          firefliesOn={firefliesOn}
          onToggleFireflies={toggleFireflies}
          onBack={handleBackHome}
          onOpenContact={navigateToContact}
        />
      )}

      {isContact && (
        <ContactPage
          firefliesOn={firefliesOn}
          onToggleFireflies={toggleFireflies}
          onBack={handleBackHome}
          onOpenAbout={navigateToAbout}
        />
      )}

      {activeProject && (
        <ProjectDetail
          project={activeProject}
          prevProject={PROJECTS[(activeIndex - 1 + PROJECTS.length) % PROJECTS.length]}
          nextProject={PROJECTS[(activeIndex + 1) % PROJECTS.length]}
          firefliesOn={firefliesOn}
          onToggleFireflies={toggleFireflies}
          onBack={handleBackHome}
          onOpenAbout={navigateToAbout}
          onOpenContact={navigateToContact}
          onSelectProject={navigateToProject}
        />
      )}

      {/* Shared-element zoom-in transition layer */}
      {zoom && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 transition-colors duration-400"
          style={{
            backgroundColor: zoom.expanded ? 'rgba(6, 6, 5, 0.96)' : 'rgba(6, 6, 5, 0)',
          }}
        >
          <div
            className="portal-card-shadow absolute overflow-hidden rounded-xl bg-[#0E0E0C]"
            style={{
              left: zoom.expanded ? targetZoomRect.left : zoom.from.left,
              top: zoom.expanded ? targetZoomRect.top : zoom.from.top,
              width: zoom.expanded ? targetZoomRect.width : zoom.from.width,
              height: zoom.expanded ? targetZoomRect.height : zoom.from.height,
              transition:
                'left 420ms cubic-bezier(0.22, 1, 0.36, 1), top 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1), height 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <img
              src={zoom.project.posterSrc}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
