import React, { useState } from 'react';
import { Copy, Check, Sparkles, Camera, Globe2, RefreshCw, Heart } from 'lucide-react';
import { Quote } from '../types';
import { REFLECTION_QUOTES } from '../config/flowerConfig';

interface QuoteCardProps {
  currentQuote: Quote;
  onSelectQuote: (quote: Quote) => void;
  onOpenMirror: () => void;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  currentQuote,
  onSelectQuote,
  onOpenMirror,
}) => {
  const [copied, setCopied] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleCopy = () => {
    const textToCopy = showTranslation && currentQuote.translationId 
      ? currentQuote.translationId 
      : currentQuote.quote;
      
    navigator.clipboard.writeText(`"${textToCopy}"`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNextQuote = () => {
    const currentIndex = REFLECTION_QUOTES.findIndex(q => q.id === currentQuote.id);
    const nextIndex = (currentIndex + 1) % REFLECTION_QUOTES.length;
    onSelectQuote(REFLECTION_QUOTES[nextIndex]);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto my-6 p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-700/60 shadow-2xl backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-rose-500/30">
      
      {/* Decorative Background Lighting */}
      <div className="absolute -top-24 -left-24 w-60 h-60 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Quote Card Header */}
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-rose-300/80 font-cinzel">
              Kutipan Inspiratif
            </span>
            <h3 className="text-sm font-medium text-slate-300">
              Pengingat Kekuatan Diri
            </h3>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {currentQuote.translationId && (
            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700 transition flex items-center gap-1.5"
              title="Terjemahkan Bahasa Indonesia"
            >
              <Globe2 className="w-3.5 h-3.5 text-rose-400" />
              <span>{showTranslation ? 'English' : 'Indonesia'}</span>
            </button>
          )}

          <button
            onClick={handleNextQuote}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            title="Kutipan Lainnya"
          >
            <RefreshCw className="w-4 h-4 text-slate-400 hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      </div>

      {/* Quote Main Display */}
      <div className="relative my-4 py-2 px-2 sm:px-6">
        {/* Large Decorative Quote Icon */}
        <span className="absolute -top-6 -left-2 text-6xl text-rose-500/20 font-playfair select-none">
          “
        </span>

        <p className="relative text-xl sm:text-2xl md:text-3xl font-playfair font-normal leading-relaxed text-slate-100 tracking-wide text-center drop-shadow-md">
          {showTranslation && currentQuote.translationId ? (
            <span className="text-rose-100 italic">
              "{currentQuote.translationId}"
            </span>
          ) : (
            <span className="text-amber-100/95 italic">
              "{currentQuote.quote}"
            </span>
          )}
        </p>

        <span className="absolute -bottom-10 -right-2 text-6xl text-rose-500/20 font-playfair select-none">
          ”
        </span>
      </div>

      {/* Quote Action Footer Bar */}
      <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        
        {/* Mirror Mode Trigger Button */}
        <button
          onClick={onOpenMirror}
          className="group px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-medium text-sm shadow-lg shadow-rose-950/50 hover:shadow-rose-500/20 transition-all duration-300 flex items-center gap-2.5 active:scale-95"
        >
          <Camera className="w-4 h-4 text-rose-100 group-hover:rotate-12 transition-transform" />
          <span>Lihat di Cermin (Look in the Mirror)</span>
        </button>

        <div className="flex items-center gap-2">
          {/* Like Button */}
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2.5 rounded-xl border transition-all ${
              isLiked 
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-400' 
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Simpan Ke Favorit"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-400' : ''}`} />
          </button>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-medium transition flex items-center gap-2 active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-400" />
                <span>Salin Kutipan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
