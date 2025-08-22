"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

type Track = {
  title: string;
  artist?: string;
  src: string;
};

// Serve audio through API to ensure correct headers and path handling
const DEFAULT_TRACKS: Track[] = [
  { title: "Sailor Song", artist: "Gigi Perez", src: `/api/songs?file=${encodeURIComponent("Gigi Perez - Sailor Song (Lyrics).mp3")}` },
  { title: "Sarah", artist: "Kute", src: `/api/songs?file=${encodeURIComponent("Sarah.mp3")}` },
  { title: "Here With Me", artist: "d4vd", src: `/api/songs?file=${encodeURIComponent("d4vd - Here With Me [Official Music Video].mp3")}` },
  { title: "Kids", artist: "Current Joys", src: `/api/songs?file=${encodeURIComponent("Current Joys - Kids.mp3")}` },
  { title: "Roi", artist: "VIDEOCLUB", src: `/api/songs?file=${encodeURIComponent("VIDEOCLUB  Roi (Clip officiel).mp3")}` },
  { title: "Knee Socks", artist: "Arctic Monkeys", src: `/api/songs?file=${encodeURIComponent("Knee Socks.mp3")}` },
  { title: "Kilby Girl", artist: "The Backseat Lovers", src: `/api/songs?file=${encodeURIComponent("Kilby Girl.mp3")}` },
];

interface SpotifyLikePlayerProps {
  tracks?: Track[];
  autoPlayOnAppLoaded?: boolean;
}

export function SpotifyLikePlayer({ tracks = DEFAULT_TRACKS, autoPlayOnAppLoaded = true }: SpotifyLikePlayerProps) {
  const pathname = usePathname();
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [blocked, setBlocked] = React.useState(false);
  const [volume] = React.useState(0.7);
  const barRef = React.useRef<HTMLDivElement | null>(null);
  const autoPlayNextRef = React.useRef(false);
  const wasPlayingRef = React.useRef(false);

  const pickRandom = React.useCallback(() => {
    setIndex(Math.floor(Math.random() * tracks.length));
  }, [tracks.length]);

  React.useEffect(() => {
    const audio = (audioRef.current ??= new Audio());
    audio.src = tracks[index]?.src;
    audio.volume = volume; // fixed at 70% of browser volume
    audio.onloadedmetadata = () => {
      setDuration(audio.duration || 0);
      if (autoPlayNextRef.current || playing) {
        audio.play().then(() => { setPlaying(true); setBlocked(false); }).catch(()=> setBlocked(true));
        autoPlayNextRef.current = false;
      }
    };
    audio.ontimeupdate = () => setProgress(audio.currentTime || 0);
    audio.onended = () => setPlaying(false);
  }, [index, tracks, volume, playing]);

  const play = React.useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setPlaying(true);
      setBlocked(false);
    } catch {
      setBlocked(true);
    }
  }, []);

  const pause = React.useCallback(() => {
    const audio = audioRef.current; if (!audio) return; audio.pause(); setPlaying(false);
  }, []);

  const toggle = React.useCallback(() => { (playing ? pause : play)(); }, [playing, play, pause]);
  const seek = (t: number) => { const a = audioRef.current; if (!a) return; const clamped = Math.max(0, Math.min(t, duration || 0)); a.currentTime = clamped; setProgress(clamped); };
  const next = () => { autoPlayNextRef.current = true; setIndex((i) => (i + 1) % tracks.length); };
  const prev = () => { autoPlayNextRef.current = true; setIndex((i) => (i - 1 + tracks.length) % tracks.length); };

  // Listen for app load complete to auto-play a random track
  React.useEffect(() => {
    if (!autoPlayOnAppLoaded) return;
    const onLoaded = () => { pickRandom(); setTimeout(() => { play(); }, 50); };
    window.addEventListener("app:load-complete", onLoaded);
    return () => window.removeEventListener("app:load-complete", onLoaded);
  }, [pickRandom, play, autoPlayOnAppLoaded]);

  // Handle route changes - pause audio when leaving home page, reset when returning
  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // If we're not on the home page, pause and remember playing state
    if (pathname !== '/') {
      if (playing) {
        wasPlayingRef.current = true;
        pause();
      }
      // Reset audio position when leaving home
      audio.currentTime = 0;
      setProgress(0);
    } else {
      // When returning to home page, reset the audio but don't auto-play
      // Let user decide if they want to play again
      if (wasPlayingRef.current) {
        wasPlayingRef.current = false;
      }
      // Reset to beginning when returning to home
      audio.currentTime = 0;
      setProgress(0);
    }
  }, [pathname, playing, pause]);

  // Cleanup audio when component unmounts
  React.useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  const cur = tracks[index];
  // Derive artwork path from corresponding audio filename placed in src/app/Songs
  const fileParam = (() => {
    try {
      const u = new URL(cur?.src ?? "", globalThis.location?.origin || "http://localhost");
      return u.searchParams.get("file") || "";
    } catch { return ""; }
  })();
  const baseName = fileParam.replace(/\.[^/.]+$/, "");
  const artCandidates = ["jpg","jpeg","png","webp","gif"].map(ext => `/api/song-art?file=${encodeURIComponent(baseName + "." + ext)}`);
  const [artIdx, setArtIdx] = React.useState(0);
  React.useEffect(() => { setArtIdx(0); }, [baseName]);
  const pct = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div className="flex h-16 sm:h-20 w-full items-center gap-2 sm:gap-3 px-2 sm:px-3 text-xs sm:text-sm bg-background/70 no-drag"
      onPointerEnter={(e) => {
        try { window.dispatchEvent(new CustomEvent("player:hover", { detail: true })); } catch {}
      }}
      onPointerLeave={(e) => {
        try { window.dispatchEvent(new CustomEvent("player:hover", { detail: false })); } catch {}
      }}
    >
      {/* Artwork from /src/app/Songs (served via /api/song-art) */}
      <div className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-md overflow-hidden bg-foreground/10 shrink-0" aria-hidden>
        {artIdx < artCandidates.length ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={artCandidates[artIdx]} alt={`${cur?.title ?? "Track"} artwork`} className="h-full w-full object-cover" onError={() => setArtIdx((i)=> i+1)} />
        ) : null}
      </div>

      {/* Track info */}
      <div className="min-w-0 flex-1">
        <div className="truncate font-medium">{cur?.title ?? "Unknown"}</div>
        <div className="truncate text-xs text-foreground/70 hidden sm:block">{cur?.artist ?? "Artist"}</div>
        {/* Progress */}
        <div className="mt-2 flex items-center gap-2">
          <div className="text-[9px] sm:text-[10px] tabular-nums text-foreground/60">{format(progress)}</div>
          <div
            ref={barRef}
            className="relative h-2 flex-1 rounded bg-foreground/10 cursor-pointer"
            onPointerDown={(e)=>{
              e.stopPropagation();
              const el = barRef.current; if (!el) return;
              const rect = el.getBoundingClientRect();
              const ratio = rect.width>0 ? (e.clientX - rect.left)/rect.width : 0;
              seek((duration||0) * Math.max(0, Math.min(1, ratio)));
            }}
          >
            <div className="absolute inset-y-0 left-0 rounded bg-[var(--accent-green)]" style={{ width: `${pct}%` }} />
            <input
              type="range"
              min={0}
              max={Math.max(duration, 0.0001)}
              step={0.01}
              value={progress}
              onChange={(e) => seek(Number(e.target.value))}
              onInput={(e) => seek(Number((e.target as HTMLInputElement).value))}
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
              aria-label="Seek"
            />
          </div>
          <div className="text-[9px] sm:text-[10px] tabular-nums text-foreground/60">{format(duration)}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-1 sm:gap-2 pr-1">
        <button aria-label="Previous" onClick={(e)=>{ e.stopPropagation(); prev(); }} className="p-0.5 sm:p-1 rounded hover:bg-foreground/10">
          <SkipBack className="h-3 w-3 sm:h-4 sm:w-4" />
        </button>
        <button aria-label={playing ? "Pause" : "Play"} onClick={(e)=>{ e.stopPropagation(); toggle(); }} className="p-1.5 sm:p-2 rounded-full bg-foreground/10 hover:bg-foreground/20">
          {playing ? <Pause className="h-3 w-3 sm:h-4 sm:w-4" /> : <Play className="h-3 w-3 sm:h-4 sm:w-4" />}
        </button>
        <button aria-label="Next" onClick={(e)=>{ e.stopPropagation(); next(); }} className="p-0.5 sm:p-1 rounded hover:bg-foreground/10">
          <SkipForward className="h-3 w-3 sm:h-4 sm:w-4" />
        </button>
        {/* Volume fixed at 70%; slider removed per requirements */}
      </div>

      {/* Autoplay blocker hint */}
      {blocked ? (
        <button onClick={play} className="absolute right-3 bottom-2 text-xs px-2 py-1 rounded border border-border bg-background/80">Tap to play</button>
      ) : null}
    </div>
  );
}

function format(t: number) {
  if (!isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function scheduleHide(this: any) {}


