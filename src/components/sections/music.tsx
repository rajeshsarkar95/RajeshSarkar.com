"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type Language = "Hindi" | "Punjabi" | "Bengali";
type Track = {
  id: string;
  title: string;
  genre: string;
  language: Language;
  videoId: string;
};

const TRACKS: Track[] = [
  { id: "3", title: "Tum Hi Aana", genre: "Romantic", language: "Hindi", videoId: "JYodEWUdIso" },
  // { id: "5", title: "Rihaee", genre: "Melody", language: "Hindi", videoId: "Fts6wEXO5vI" },
  // { id: "7", title: "Channa Ve (Sufna)", genre: "Romantic", language: "Punjabi", videoId: "pQCGfuvxvSE"},
  { id: "8", title: "Jab Tu Saath Nahi Hota", genre: "Romantic", language: "Hindi", videoId: "ock6lBxL65I" },

  { id: "9", title: "Best Of Yasser Desai", genre: "Hits Mix", language: "Hindi", videoId: "rhbYgQJI8Yw" },
  { id: "10", title: "Atif", genre: "Romantic", language: "Hindi", videoId: "B-J_PuEhyOM" },
  { id: "11", title: "Sunn Mere Dil", genre: "Romantic", language: "Punjabi", videoId: "AyLTRvvCjAo" },
  { id: "12", title: "Jaate Hue Lamhon", genre: "Romantic", language: "Hindi", videoId: "rFwmYM73pOI" },
];

const LANGUAGE_CONFIG = {
  Hindi: { emoji: "IN", accent: "from-orange-500 to-rose-500", ring: "ring-orange-400/30" },
  Punjabi: { emoji: "PB", accent: "from-amber-400 to-orange-500", ring: "ring-amber-400/30" },
  Bengali: { emoji: "BN", accent: "from-emerald-400 to-teal-500", ring: "ring-emerald-400/30" },
} as const;

const TABS = ["All", "Hindi", "Punjabi", "Bengali"] as const;
type Tab = (typeof TABS)[number];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function Equalizer({ active }: { active: boolean }) {
  return (
    <div className="flex h-5 items-end gap-1" aria-hidden="true">
      {[0, 1, 2, 3].map((bar) => (
        <span
          key={bar}
          className={`w-1 rounded-full bg-white ${active ? "animate-pulse" : "h-1"}`}
          style={active ? { height: `${8 + bar * 3}px`, animationDelay: `${bar * 120}ms` } : undefined}
        />
      ))}
    </div>
  );
}

export default function MusicGrid(){
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const [query, setQuery] = useState("");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const playerRef = useRef<any>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const activeTrack = TRACKS.find((track) => track.id === activeId) ?? null;
  const filteredTracks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    
    return TRACKS.filter((track) => {
      const matchesTab = activeTab === "All" || track.language === activeTab;
      const matchesQuery =
        !normalizedQuery ||
        track.title.toLowerCase().includes(normalizedQuery) ||
        track.genre.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, query]);
  const featuredTrack = activeTrack ?? filteredTracks[0] ?? TRACKS[0];

  useEffect(() => {
    if (!activeTrack) {
      setCurrentTime(0);
      setDuration(0);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
      return;
    }
    const containerId = `premium-yt-player-${activeTrack.id}`;
    const createPlayer = () => {
      // @ts-ignore YouTube IFrame API is loaded dynamically.
      playerRef.current = new window.YT.Player(containerId, {
        height: "1",
        width: "1",
        videoId: activeTrack.videoId,
        playerVars: { autoplay: 1, controls: 0, playsinline: 1 },
        events: {
          onReady: (event: any) => {
            event.target.playVideo();
            setDuration(event.target.getDuration() || 0);
          },
          onStateChange: (event: any) => {
            if (intervalRef.current) clearInterval(intervalRef.current);
            if (event.data === 1) {
              intervalRef.current = setInterval(() => {
                if (playerRef.current?.getCurrentTime) {
                  setCurrentTime(playerRef.current.getCurrentTime() || 0);
                  setDuration(playerRef.current.getDuration() || 0);
                }
              }, 500);
            }
            if (event.data === 0) setActiveId(null);
          },
        },
      });
    };

    // @ts-ignore
    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>('script[src="https://www.youtube.com/iframe_api"]');
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      // @ts-ignore
      window.onYouTubeIframeAPIReady = createPlayer;
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [activeTrack]);

  const seek = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!duration || !playerRef.current?.seekTo) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const nextTime = position * duration;
    playerRef.current.seekTo(nextTime, true);
    setCurrentTime(nextTime);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090b] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute bottom-[-16rem] right-[-10rem] h-[38rem] w-[38rem] rounded-full bg-fuchsia-600/15 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-36 pt-24 sm:px-6 lg:px-8">
        <header className="mb-10 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 text-sm text-zinc-400 transition hover:text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition group-hover:border-white/20">←</span>
            Portfolio
          </Link>
          <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-400">
            Rajesh Radio
          </div>
        </header>

        <section className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-violet-400">Curated for you</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Your sound,<br /><span className="text-zinc-500">beautifully played.</span></h1>
          </div>
          <label className="flex h-12 w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-5 backdrop-blur lg:w-72">
            <span className="text-zinc-500">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tracks"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-600"
            />
          </label>
        </section>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === tab ? "bg-white text-zinc-950" : "border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {filteredTracks.length ? (
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,.75fr)]">
            <section className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/30 sm:p-8">
              <div className={`absolute inset-0 bg-gradient-to-br ${LANGUAGE_CONFIG[featuredTrack.language].accent} opacity-[0.16]`} />
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[55px] border-white/[0.035]" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70 backdrop-blur">
                    {activeTrack ? "Now spinning" : "Featured selection"}
                  </span>
                  {activeTrack && <Equalizer active />}
                </div>
                <div>
                  <div className={`mb-8 grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br ${LANGUAGE_CONFIG[featuredTrack.language].accent} shadow-2xl ${activeTrack ? "animate-[spin_18s_linear_infinite]" : ""}`}>
                    <div className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-zinc-950 text-xs">♪</div>
                  </div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/55">{featuredTrack.genre}</p>
                  <h2 className="max-w-xl text-4xl font-bold leading-none tracking-tight sm:text-6xl">{featuredTrack.title}</h2>
                  <div className="mt-7 flex items-center gap-3">
                    <button
                      onClick={() => setActiveId(activeId === featuredTrack.id ? null : featuredTrack.id)}
                      className="grid h-14 w-14 place-items-center rounded-full bg-white text-lg text-zinc-950 shadow-xl transition hover:scale-105"
                      aria-label={`${activeId === featuredTrack.id ? "Stop" : "Play"} ${featuredTrack.title}`}
                    >
                      {activeId === featuredTrack.id ? "■" : "▶"}
                    </button>
                    <div>
                      <p className="text-sm font-semibold">{featuredTrack.language} collection</p>
                      <p className="mt-1 text-xs text-white/50">Premium stream · YouTube</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/[0.08] bg-white/[0.035] p-3 backdrop-blur">
              <div className="flex items-center justify-between px-3 pb-3 pt-2">
                <h3 className="text-sm font-semibold">Track list</h3>
                <span className="text-xs text-zinc-500">{filteredTracks.length} tracks</span>
              </div>
              <div className="max-h-[560px] space-y-1 overflow-y-auto pr-1">
                {filteredTracks.map((track, index) => {
                  const active = activeId === track.id;
                  const config = LANGUAGE_CONFIG[track.language];
                  return (
                    <article
                      key={track.id}
                      className={`group flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition ${
                        active ? "border-violet-400/30 bg-violet-500/10" : "border-transparent hover:border-white/[0.08] hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className="w-5 text-center font-mono text-[10px] text-zinc-600">{(index + 1).toString().padStart(2, "0")}</span>
                      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${config.accent} text-sm`}>
                        {active ? <Equalizer active /> : "♪"}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{track.title}</p>
                        <p className="mt-1 truncate text-[11px] text-zinc-500">{track.genre} · {track.language}</p>
                      </div>
                      <button
                        onClick={() => setActiveId(active ? null : track.id)}
                        aria-label={`${active ? "Stop" : "Play"} ${track.title}`}
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs transition ${
                          active ? "bg-violet-500 text-white" : "bg-white/10 text-white opacity-70 group-hover:opacity-100"
                        }`}
                      >
                        {active ? "■" : "▶"}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          <div className="rounded-3xl border border-white/[0.07] py-20 text-center text-zinc-500">No tracks found.</div>
        )}
      </div>

      {activeTrack && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-zinc-950/95 px-4 py-4 backdrop-blur-xl sm:px-6">
          <div id={`premium-yt-player-${activeTrack.id}`} className="fixed left-[-100px] top-[-100px] h-px w-px opacity-0" />
          <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-[1fr_minmax(280px,1.4fr)_1fr] sm:items-center">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{activeTrack.title}</p>
              <p className="text-xs text-zinc-500">{activeTrack.language} · {activeTrack.genre}</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setActiveId(null)} className="text-zinc-400 hover:text-white" aria-label="Stop playback">■</button>
              <span className="w-9 text-right font-mono text-[10px] text-zinc-500">{formatTime(currentTime)}</span>
              <div onClick={seek} className="h-1.5 flex-1 cursor-pointer rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400" style={{ width: `${progress}%` }} />
              </div>
              <span className="w-9 font-mono text-[10px] text-zinc-500">{formatTime(duration)}</span>
            </div>
            <div className="hidden justify-end text-xs text-zinc-600 sm:flex">Now playing</div>
          </div>
        </div>
      )}
    </main>
  );
}
