import { useEffect, useId, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';

interface DemoVideoProps {
  src: string;
  poster: string;
  title: string;
  hasAudio?: boolean;
}

export function DemoVideo({ src, poster, title, hasAudio = false }: DemoVideoProps) {
  const titleId = useId();
  const inlineRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const el = inlineRef.current;
    if (!el) return;

    const prefersReducedMotion = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          if (prefersReducedMotion()) return;
          el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          el.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const togglePlay = () => {
    const el = inlineRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setPlaying(true)).catch(() => undefined);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = inlineRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const openModal = () => {
    inlineRef.current?.pause();
    setPlaying(false);
    setModalOpen(true);
    dialogRef.current?.showModal();
    setTimeout(() => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        modalVideoRef.current?.play().catch(() => undefined);
      }
    }, 60);
  };

  const handleDialogClose = () => {
    modalVideoRef.current?.pause();
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    setModalOpen(false);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      inlineRef.current?.play().then(() => setPlaying(true)).catch(() => undefined);
    }
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <div className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900">
        <div className="aspect-video w-full overflow-hidden bg-zinc-900">
          <video
            ref={inlineRef}
            src={src}
            poster={poster}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover"
            aria-label={`${title} demo video`}
          />
        </div>

        {/* Compact floating control dock */}
        <div className="absolute right-3 bottom-3 flex items-center gap-0.5 rounded-lg border border-white/10 bg-zinc-950/75 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause ${title} demo` : `Play ${title} demo`}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-zinc-200 transition-colors hover:bg-white/10 hover:text-white active:scale-[0.98]"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            ) : (
              <Play className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            )}
          </button>

          {hasAudio && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? `Unmute ${title} demo` : `Mute ${title} demo`}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-zinc-200 transition-colors hover:bg-white/10 hover:text-white active:scale-[0.98]"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              ) : (
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-amber-200" strokeWidth={1.75} />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={openModal}
            aria-label={`Expand ${title} demo video`}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-zinc-200 transition-colors hover:bg-white/10 hover:text-white active:scale-[0.98]"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Native <dialog> theatre modal */}
      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-labelledby={titleId}
        onClose={handleDialogClose}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
            <h1 id={titleId} className="text-sm font-medium tracking-tight text-zinc-100">
              {title}
            </h1>
            <button
              type="button"
              onClick={closeModal}
              autoFocus
              aria-label="Close video modal"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white active:scale-[0.98]"
            >
              <X className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            </button>
          </div>
          {modalOpen && (
            <video
              ref={modalVideoRef}
              src={src}
              poster={poster}
              controls
              playsInline
              className="aspect-video w-full bg-zinc-950"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
