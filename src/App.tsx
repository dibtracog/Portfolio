import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from './data/profile';
import { PROJECTS, type ProjectItem } from './data/projects';
import { Fireflies } from './components/Fireflies';
import { ProjectDetail } from './components/ProjectDetail';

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

function getIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw) return null;
  return PROJECTS.some((p) => p.id === raw) ? raw : null;
}

export default function App() {
  const [activeId, setActiveId] = useState<string | null>(() => getIdFromHash());
  const [zoom, setZoom] = useState<ZoomState | null>(null);
  const [firefliesOn, setFirefliesOn] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const zoomTimerRef = useRef<number | null>(null);

  const activeIndex = useMemo(
    () => (activeId ? PROJECTS.findIndex((p) => p.id === activeId) : -1),
    [activeId]
  );
  const activeProject = activeIndex >= 0 ? PROJECTS[activeIndex] : null;

  // Lock viewport scrollbars strictly on the main Firefly Liquid homepage
  useEffect(() => {
    const locked = !activeProject;
    document.documentElement.classList.toggle('home-locked', locked);
    document.body.classList.toggle('home-locked', locked);
    return () => {
      document.documentElement.classList.remove('home-locked');
      document.body.classList.remove('home-locked');
    };
  }, [activeProject]);

  // Keep state synced with browser Back / Forward buttons
  useEffect(() => {
    const onHashChange = () => {
      const id = getIdFromHash();
      setActiveId(id);
      if (id) window.scrollTo({ top: 0, behavior: 'auto' });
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
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackHome = () => {
    if (window.location.hash) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    setActiveId(null);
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
      <Fireflies enabled={firefliesOn} mode={activeProject ? 'ambient' : 'stream'} />

      {/* Ultra-light film grain */}
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-[3] opacity-[0.03]" />

      {!activeProject ? (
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
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.09em] text-[#E6E0CE]/80 uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F5D061] shadow-[0_0_10px_rgba(245,208,97,0.95)]"
              />
              <span>{PROFILE.name}</span>
              <span className="hidden text-[#8E8A7C] sm:inline">{PROFILE.location}</span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.08em] text-[#F5D061] uppercase transition-opacity hover:opacity-80"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              </a>
              <button
                type="button"
                onClick={toggleFireflies}
                aria-label={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
                title={firefliesOn ? 'Pause fireflies' : 'Show fireflies'}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-white/[0.06]"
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
          <div className="flex h-[calc(100dvh-64px)] flex-col justify-center px-5 pb-6 lg:hidden">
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
      ) : (
        <ProjectDetail
          project={activeProject}
          prevProject={PROJECTS[(activeIndex - 1 + PROJECTS.length) % PROJECTS.length]}
          nextProject={PROJECTS[(activeIndex + 1) % PROJECTS.length]}
          firefliesOn={firefliesOn}
          onToggleFireflies={toggleFireflies}
          onBack={handleBackHome}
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
