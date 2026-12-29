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
      <div className="group relative overflow-hidden rounded-[2px] border border-[#262520] bg-[#141412]">
        <div className="aspect-video w-full overflow-hidden bg-[#141412]">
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

        {/* Sharp compact control dock */}
        <div className="absolute right-2.5 bottom-2.5 flex items-center gap-px border border-[#262520] bg-[#0B0B0A]/85 p-0.5 backdrop-blur-sm">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause ${title} demo` : `Play ${title} demo`}
            className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#ECEBE4] transition-colors hover:bg-[#1E1D19] hover:text-[#F2C94C] active:scale-[0.96]"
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
              className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#ECEBE4] transition-colors hover:bg-[#1E1D19] active:scale-[0.96]"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 shrink-0 text-[#8A887E]" strokeWidth={1.75} />
              ) : (
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#F2C94C]" strokeWidth={1.75} />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={openModal}
            aria-label={`Expand ${title} demo video`}
            className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#ECEBE4] transition-colors hover:bg-[#1E1D19] hover:text-[#F2C94C] active:scale-[0.96]"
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
        <div className="overflow-hidden rounded-[3px] border border-[#262520] bg-[#0B0B0A] shadow-2xl shadow-black/60">
          <div className="flex items-center justify-between border-b border-[#262520] px-4 py-3">
            <h1 id={titleId} className="font-display text-sm font-bold tracking-wide text-[#ECEBE4] uppercase">
              {title}
            </h1>
            <button
              type="button"
              onClick={closeModal}
              autoFocus
              aria-label="Close video modal"
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#262520] text-[#ECEBE4] transition-colors hover:border-[#F2C94C] hover:text-[#F2C94C] active:scale-[0.96]"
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
              className="aspect-video w-full bg-[#0B0B0A]"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
