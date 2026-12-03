import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  Headphones,
  Music,
  X,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { COPY, Lang } from '../i18n';

export interface Track {
  id: string;
  number: string;
  title: string;
  artist: string;
  src: string;
}

export const TRACKS: Track[] = [
  {
    id: 'caracas-en-el-2000',
    number: '01',
    title: 'Caracas en el 2000',
    artist: 'Elena Rose, Danny Ocean & Jerry Di',
    src: './audio/caracas-en-el-2000.m4a',
  },
  {
    id: 'white-horse',
    number: '02',
    title: 'White Horse',
    artist: 'Chris Stapleton',
    src: './audio/white-horse.m4a',
  },
  {
    id: 'se-vienen-cositas',
    number: '03',
    title: 'Se Vienen Cositas',
    artist: 'Featured Track',
    src: './audio/se-vienen-cositas.m4a',
  },
  {
    id: 'dont-stop-til-you-get-enough',
    number: '04',
    title: "Don't Stop 'Til You Get Enough",
    artist: 'Michael Jackson',
    src: './audio/dont-stop-til-you-get-enough.m4a',
  },
  {
    id: 'everybody-wants-to-rule-the-world',
    number: '05',
    title: 'Everybody Wants To Rule The World',
    artist: 'Tears For Fears',
    src: './audio/everybody-wants-to-rule-the-world.m4a',
  },
  {
    id: 'dame-un-break',
    number: '06',
    title: 'Dame Un Break',
    artist: 'Rawayana',
    src: './audio/dame-un-break.m4a',
  },
  {
    id: 'beat-it',
    number: '07',
    title: 'Beat It',
    artist: 'Michael Jackson',
    src: './audio/beat-it.m4a',
  },
  {
    id: 'bad',
    number: '08',
    title: 'Bad',
    artist: 'Michael Jackson',
    src: './audio/bad.m4a',
  },
];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

interface MusicPlayerProps {
  lang?: Lang;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ lang = 'en' }) => {
  const prefersReducedMotion = useReducedMotion();
  const m = COPY[lang].music;
  const [isOpen, setIsOpen] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = TRACKS[trackIndex];
  const effectiveVolume = isMuted ? 0 : volume;
  const getArtistLabel = (t: Track) => (t.id === 'se-vienen-cositas' ? m.featuredTrack : t.artist);

  // Keep audio element volume synced
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = effectiveVolume;
    }
  }, [effectiveVolume]);

  // Close expanded playlist or minimize player on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isExpanded) {
          setIsExpanded(false);
        } else {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isExpanded]);

  const playTrackByIndex = useCallback(
    (index: number) => {
      const nextTrack = TRACKS[index];
      setTrackIndex(index);
      setCurrentTime(0);
      setDuration(0);

      const audio = audioRef.current;
      if (!audio) return;

      audio.src = nextTrack.src;
      audio.load();
      audio.volume = effectiveVolume;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    },
    [effectiveVolume]
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (!audio.src) {
        audio.src = track.src;
      }
      audio.volume = effectiveVolume;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [isPlaying, track.src, effectiveVolume]);

  const handlePrev = useCallback(() => {
    const prevIdx = (trackIndex - 1 + TRACKS.length) % TRACKS.length;
    playTrackByIndex(prevIdx);
  }, [trackIndex, playTrackByIndex]);

  const handleNext = useCallback(() => {
    const nextIdx = (trackIndex + 1) % TRACKS.length;
    playTrackByIndex(nextIdx);
  }, [trackIndex, playTrackByIndex]);

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      {/* Hidden Native HTML5 Audio Engine */}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={handleNext}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Subtle Corner Soundtrack Launcher & Optional Floating Dock */}
      <motion.aside
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.45,
          delay: prefersReducedMotion ? 0 : 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        aria-label={m.playerAria}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
      >
        <AnimatePresence mode="wait" initial={false}>
          {!isOpen ? (
            /* Unobtrusive Squared Corner Chip for Curious Visitors */
            <motion.button
              key="music-launcher"
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={m.launcherAria}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.18, ease: 'easeOut' }}
              className="group flex items-center gap-2.5 h-10 px-3.5 rounded-none border border-white/[0.12] hover:border-amber-400/50 bg-[#0b101d]/92 hover:bg-[#10182b] backdrop-blur-xl text-slate-300 hover:text-white shadow-[0_14px_36px_-10px_rgba(0,0,0,0.85)] transition-colors cursor-pointer touch-manipulation"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
            >
              {isPlaying ? (
                <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
                  {[0.55, 1, 0.72].map((scale, i) => (
                    <span
                      key={i}
                      className="w-[2px] bg-amber-400 animate-eq-bar"
                      style={{
                        height: `${Math.round(scale * 13)}px`,
                        animationDelay: `${i * 0.16}s`,
                      }}
                    />
                  ))}
                </span>
              ) : (
                <Headphones className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              )}
              <span className="text-[11px] font-editorial-mono font-semibold uppercase tracking-[0.14em] max-w-[140px] truncate">
                {isPlaying ? track.title : m.launcherLabel}
              </span>
              {!isPlaying && (
                <span className="text-[10px] font-editorial-mono text-slate-500 group-hover:text-amber-300 transition-colors">
                  08
                </span>
              )}
            </motion.button>
          ) : (
            /* Expanded Squared Music Player Dock */
            <motion.div
              key="music-dock"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-[calc(100vw-2rem)] sm:w-[350px] max-w-[370px] rounded-none border border-white/[0.12] border-t-2 border-t-amber-400 bg-[#0b101d]/95 backdrop-blur-xl shadow-[0_18px_50px_-12px_rgba(0,0,0,0.85)] overflow-hidden"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
            >
              {/* Expandable 8-Track Playlist & Volume Drawer */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.22, ease: 'easeOut' }}
                    className="overflow-hidden border-b border-white/[0.08]"
                  >
                    <div className="px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.06] flex items-center justify-between gap-2 text-[10px] font-editorial-mono uppercase tracking-[0.16em] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Music className="w-3 h-3 text-amber-400" />
                        <span>{m.soundtrack}</span>
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span>{m.trackCount}</span>
                        <button
                          type="button"
                          onClick={() => setIsOpen(false)}
                          aria-label={m.minimizeAria}
                          title={m.minimizeAria}
                          className="p-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="max-h-60 overflow-y-auto divide-y divide-white/[0.05]">
                      {TRACKS.map((t, idx) => {
                        const active = idx === trackIndex;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => playTrackByIndex(idx)}
                            className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-amber-400/[0.1] text-white'
                                : 'hover:bg-white/[0.04] text-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`text-[11px] font-editorial-mono font-bold ${
                                  active ? 'text-amber-400' : 'text-slate-500'
                                }`}
                              >
                                {t.number}
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold truncate">{t.title}</div>
                                <div className="text-[10px] font-editorial-mono text-slate-500 truncate">
                                  {getArtistLabel(t)}
                                </div>
                              </div>
                            </div>
                            {active && isPlaying && (
                              <span className="text-[9px] font-editorial-mono font-bold uppercase tracking-wider text-amber-400 shrink-0">
                                {m.playing}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Volume Control */}
                    <div className="px-4 py-2.5 bg-[#080c16] border-t border-white/[0.06] flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setIsMuted((prev) => !prev)}
                        aria-label={isMuted ? m.unmuteAria : m.muteAria}
                        className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        {isMuted || volume === 0 ? (
                          <VolumeX className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.02}
                        value={isMuted ? 0 : volume}
                        onChange={(e) => {
                          setIsMuted(false);
                          setVolume(Number(e.target.value));
                        }}
                        aria-label={m.volumeAria}
                        className="flex-1 h-1 accent-amber-400 cursor-pointer"
                      />
                      <span className="text-[10px] font-editorial-mono text-slate-500 tabular-nums w-8 text-right">
                        {Math.round((isMuted ? 0 : volume) * 100)}%
                      </span>
                    </div>

                    {/* Audio Attribution & Takedown Notice */}
                    <div className="px-4 py-2 bg-[#060911] border-t border-white/[0.05] text-[9.5px] leading-relaxed font-editorial-mono text-slate-500">
                      {m.drawerNoticePrefix}{' '}
                      <a
                        href="https://www.linkedin.com/in/gabriel-vasquez-herrera/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-amber-400 underline underline-offset-2 transition-colors"
                      >
                        {m.removalRequest}
                      </a>
                      .
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interactive Progress Bar */}
              <div
                role="progressbar"
                aria-valuenow={Math.round(progressPct)}
                aria-valuemin={0}
                aria-valuemax={100}
                onClick={(e) => {
                  const audio = audioRef.current;
                  if (!audio || !duration) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  audio.currentTime = ratio * duration;
                  setCurrentTime(audio.currentTime);
                }}
                className="h-1.5 w-full bg-white/[0.07] cursor-pointer relative group"
                title={m.seekTitle}
              >
                <div
                  className="h-full bg-amber-400 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* Compact Control Bar */}
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                {/* Track Info + Live Equalizer Bars */}
                <button
                  type="button"
                  onClick={() => setIsExpanded((e) => !e)}
                  className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer group"
                >
                  <div className="w-7 h-7 shrink-0 border border-white/[0.1] bg-white/[0.03] flex items-end justify-center gap-[2px] p-1.5">
                    {[0.55, 1, 0.72].map((scale, i) => (
                      <span
                        key={i}
                        className={`w-[2px] bg-amber-400 transition-all ${
                          isPlaying ? 'animate-eq-bar' : 'h-1 opacity-45'
                        }`}
                        style={
                          isPlaying
                            ? {
                                height: `${Math.round(scale * 14)}px`,
                                animationDelay: `${i * 0.16}s`,
                              }
                            : undefined
                        }
                      />
                    ))}
                  </div>

                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors truncate">
                      {track.title}
                    </div>
                    <div className="text-[10px] font-editorial-mono text-slate-400 tabular-nums truncate">
                      {getArtistLabel(track)} · {formatTime(currentTime)}
                      {duration > 0 ? ` / ${formatTime(duration)}` : ''}
                    </div>
                  </div>
                </button>

                {/* Transport Controls */}
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={m.prevAria}
                    className="w-7 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlayPause}
                    aria-label={isPlaying ? m.pauseAria : m.playAria}
                    className="w-8 h-8 flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={m.nextAria}
                    className="w-7 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsExpanded((e) => !e)}
                    aria-label={isExpanded ? m.collapseAria : m.expandAria}
                    className="w-7 h-8 flex items-center justify-center text-slate-400 hover:text-amber-400 transition-colors cursor-pointer border-l border-white/[0.08] ml-0.5 pl-0.5"
                  >
                    {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                  </button>

                  {!isExpanded && (
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label={m.minimizeAria}
                      title={m.minimizeAria}
                      className="w-7 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>
    </>
  );
};
