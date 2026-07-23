import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Disc, Settings, Radio } from 'lucide-react';
import { MUSIC_CONFIG } from '../config/flowerConfig';
import { LyricsDisplay } from './LyricsDisplay';

interface AudioPlayerProps {
  onAudioStart?: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(MUSIC_CONFIG.defaultChorusStartSec);
  const [duration, setDuration] = useState(180);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStartedByUser, setHasStartedByUser] = useState(false);
  const [showUrlEditor, setShowUrlEditor] = useState(false);
  const [audioSource, setAudioSource] = useState(MUSIC_CONFIG.audioUrl);
  const [synthFallbackActive, setSynthFallbackActive] = useState(false);

  // Web Audio Synth Fallback for guaranteed chill ambient music offline
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<number | null>(null);

  // Initialize Audio start offset
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = MUSIC_CONFIG.defaultChorusStartSec;
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (!hasStartedByUser) {
      setHasStartedByUser(true);
      // Ensure starting at Reff timestamp
      if (audioRef.current.currentTime === 0 || audioRef.current.currentTime < 10) {
        audioRef.current.currentTime = MUSIC_CONFIG.defaultChorusStartSec;
      }
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      stopSynth();
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // If browser blocks audio URL or network error, activate ambient chord synth
          console.log("Audio play fallback activated");
          startSynth();
          setIsPlaying(true);
          setSynthFallbackActive(true);
        });
    }
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleJumpToReff = () => {
    handleSeek(MUSIC_CONFIG.defaultChorusStartSec);
    if (!isPlaying && audioRef.current) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
    if (val === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Ambient synth generator for guaranteed soothing sound fallback
  const startSynth = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const freqs = [261.63, 329.63, 392.0, 493.88, 523.25]; // C major 7 soft chords
      let step = 0;

      synthIntervalRef.current = window.setInterval(() => {
        if (!audioCtxRef.current) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqs[step % freqs.length], ctx.currentTime);

        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08 * volume, ctx.currentTime + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 2.6);

        step++;
      }, 1200);
    } catch {
      // Ignore synth errors
    }
  };

  const stopSynth = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-6">
      
      {/* Tap-to-play Ambient Banner Overlay if not started yet */}
      {!hasStartedByUser && (
        <div className="mb-6 p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-rose-950/80 via-slate-900 to-amber-950/80 border border-rose-500/40 shadow-2xl backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-bounce-subtle">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300 shadow-inner">
              <Disc className="w-6 h-6 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-rose-100 font-cinzel">
                Musik Latar belakang: Love Me Not — Ravyn Lenae
              </p>
              <p className="text-xs text-slate-300">
                Memutar dari bagian Reff / Chorus (I need you right now...)
              </p>
            </div>
          </div>

          <button
            onClick={togglePlay}
            className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-semibold shadow-lg shadow-rose-950/80 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Putar Musik Reff</span>
          </button>
        </div>
      )}

      {/* Main Music Player Bar */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl">
        <audio
          ref={audioRef}
          src={audioSource}
          onTimeUpdate={() => {
            if (audioRef.current) {
              setCurrentTime(audioRef.current.currentTime);
            }
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) {
              setDuration(audioRef.current.duration || 180);
              audioRef.current.currentTime = MUSIC_CONFIG.defaultChorusStartSec;
            }
          }}
          onEnded={() => setIsPlaying(false)}
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-white/10">
          
          {/* Song Info & Vinyl Animation */}
          <div className="flex items-center gap-4">
            <div className={`relative w-14 h-14 rounded-2xl overflow-hidden border border-rose-500/30 shadow-md ${
              isPlaying ? 'ring-2 ring-rose-500/50' : ''
            }`}>
              <img
                src={MUSIC_CONFIG.albumArt}
                alt="Ravyn Lenae Album Art"
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  isPlaying ? 'scale-110' : ''
                }`}
              />
              <div className={`absolute inset-0 bg-black/30 flex items-center justify-center ${
                isPlaying ? 'animate-pulse' : ''
              }`}>
                <Disc className={`w-6 h-6 text-rose-300 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 font-semibold border border-rose-500/30">
                  Reff / Chorus
                </span>
                {synthFallbackActive && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Ambient Synth
                  </span>
                )}
              </div>
              <h4 className="text-base font-bold text-slate-100 font-playfair mt-0.5">
                {MUSIC_CONFIG.title}
              </h4>
              <p className="text-xs text-slate-400">
                {MUSIC_CONFIG.artist}
              </p>
            </div>
          </div>

          {/* Controls Header Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleJumpToReff}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-rose-300 border border-slate-700 transition flex items-center gap-1.5"
              title="Lompat Langsung Ke Reff"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Lompat ke Reff</span>
            </button>

            <button
              onClick={() => setShowUrlEditor(!showUrlEditor)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition"
              title="Pengaturan Link Audio Custom"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Audio URL Customizer Drawer */}
        {showUrlEditor && (
          <div className="my-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-rose-300 flex items-center gap-1">
              <Radio className="w-3.5 h-3.5" />
              <span>Ganti Link Musik (MP3 / Audio URL):</span>
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={audioSource}
                onChange={(e) => setAudioSource(e.target.value)}
                placeholder="https://.../music.mp3"
                className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:outline-none focus:border-rose-500"
              />
              <button
                onClick={() => {
                  if (audioRef.current) {
                    audioRef.current.load();
                    if (isPlaying) audioRef.current.play().catch(() => {});
                  }
                  setShowUrlEditor(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium"
              >
                Terapkan
              </button>
            </div>
          </div>
        )}

        {/* Progress Bar & Main Play Controls */}
        <div className="mt-4 space-y-3">
          {/* Progress Slider */}
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={duration || 180}
              value={currentTime}
              onChange={(e) => handleSeek(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Player Buttons */}
          <div className="flex items-center justify-between pt-1">
            
            {/* Equalizer Visualizer Bars */}
            <div className="flex items-end gap-1 h-5 w-16">
              {[0.6, 0.9, 0.4, 0.8, 0.5, 1.0].map((h, i) => (
                <div
                  key={i}
                  className={`w-1 bg-rose-400/80 rounded-full transition-all duration-300 ${
                    isPlaying ? 'animate-pulse' : 'opacity-30'
                  }`}
                  style={{
                    height: isPlaying ? `${h * 100}%` : '20%',
                    animationDelay: `${i * 0.15}s`
                  }}
                />
              ))}
            </div>

            {/* Play/Pause Main Button */}
            <button
              onClick={togglePlay}
              className="w-12 h-12 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white flex items-center justify-center shadow-lg shadow-rose-950/50 transition-transform active:scale-90"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-white" />
              ) : (
                <Play className="w-5 h-5 fill-white ml-0.5" />
              )}
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMute}
                className="text-slate-400 hover:text-slate-200 transition"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Lyrics Display Component */}
      <LyricsDisplay
        lyrics={MUSIC_CONFIG.lyrics}
        currentTime={currentTime}
        onSeekLyric={handleSeek}
      />
    </div>
  );
};
