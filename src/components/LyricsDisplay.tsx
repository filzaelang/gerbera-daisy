import React from 'react';
import { LyricLine } from '../types';
import { Sparkles, Music } from 'lucide-react';

interface LyricsDisplayProps {
  lyrics: LyricLine[];
  currentTime: number;
  onSeekLyric: (time: number) => void;
}

export const LyricsDisplay: React.FC<LyricsDisplayProps> = ({
  lyrics,
  currentTime,
  onSeekLyric,
}) => {
  // Find current active lyric index based on audio currentTime
  const activeIndex = lyrics.reduce((acc, lyric, idx) => {
    if (currentTime >= lyric.time) {
      return idx;
    }
    return acc;
  }, 0);

  return (
    <div className="w-full max-w-3xl mx-auto my-4 p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl">
      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 text-rose-300">
          <Music className="w-4 h-4 animate-bounce" />
          <span className="text-xs font-semibold tracking-wider uppercase font-cinzel">
            Lirik Reff / Chorus (Love Me Not)
          </span>
        </div>
        <span className="text-xs text-slate-400">
          Klik lirik untuk melompat ke bagian lagu
        </span>
      </div>

      {/* Lyrics Line Stack */}
      <div className="space-y-3 py-2">
        {lyrics.map((line, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;

          return (
            <button
              key={line.id}
              onClick={() => onSeekLyric(line.time)}
              className={`w-full text-left p-3.5 rounded-2xl transition-all duration-300 flex items-start gap-3 border ${
                isActive
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-100 shadow-lg shadow-rose-950/40 scale-[1.01]'
                  : isPast
                  ? 'bg-slate-800/40 border-slate-800/60 text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  : 'bg-slate-900/40 border-slate-800/40 text-slate-300 hover:bg-slate-800/60'
              }`}
            >
              <div className="pt-0.5">
                {isActive ? (
                  <Sparkles className="w-4 h-4 text-rose-400 animate-spin" />
                ) : (
                  <span className="text-[11px] font-mono text-slate-500 w-8 inline-block">
                    {Math.floor(line.time / 60)}:
                    {Math.floor(line.time % 60).toString().padStart(2, '0')}
                  </span>
                )}
              </div>

              <p className={`text-sm sm:text-base font-medium leading-relaxed font-sans ${
                isActive ? 'font-semibold text-rose-100 drop-shadow' : ''
              }`}>
                {line.text}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
