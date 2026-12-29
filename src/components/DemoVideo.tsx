import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';

interface DemoVideoProps {
  src: string;
  poster: string;
  title: string;
  hasAudio?: boolean;
}

export function DemoVideo({ src, poster, title, hasAudio = false }: DemoVideoProps) {
  const inlineRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const el = inlineRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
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
      modalVideoRef.current?.play().catch(() => undefined);
    }, 50);
  };

  const closeModal = () => {
    modalVideoRef.current?.pause();
    dialogRef.current?.close();
    setModalOpen(false);
    inlineRef.current?.play().then(() => setPlaying(true)).catch(() => undefined);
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

        {/* Floating minimal controls */}
        <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-950/75 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause ${title} demo` : `Play ${title} demo`}
            className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-200 transition hover:bg-white/10 hover:text-white active:scale-95"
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
              className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-200 transition hover:bg-white/10 hover:text-white active:scale-95"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              ) : (
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-amber-400" strokeWidth={1.75} />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={openModal}
            aria-label={`Expand ${title} demo video`}
            className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-200 transition hover:bg-white/10 hover:text-white active:scale-95"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          </button>
        </div>

        <span className="pointer-events-none absolute top-3 left-3 rounded-md border border-white/10 bg-zinc-950/70 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-300 backdrop-blur-md">
          DEMO WALKTHROUGH
        </span>
      </div>

      {/* Native <dialog> theatre modal */}
      <dialog
        ref={dialogRef}
        className="video-dialog"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        onClose={() => setModalOpen(false)}
        aria-label={`${title} full demo video`}
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <p className="text-sm font-medium text-zinc-100">{title} — Full Walkthrough</p>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close video modal"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition hover:bg-white/10 hover:text-white active:scale-95"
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
