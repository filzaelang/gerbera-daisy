/// <reference types="react" />
import React, { useState, useRef } from "react";
import { GerberaDaisy } from "./components/GerberaDaisy";
import { DAISY_THEMES, MAIN_QUOTE } from "./config/flowerConfig";
import { DaisyTheme, FlowerAnimationSettings, Quote } from "./types";

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<DaisyTheme>(DAISY_THEMES[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusicOnInteraction = () => {
    if (audioRef.current && !isPlaying) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error: any) => {
          console.log(
            "Browser memblokir autoplay, menunggu klik berikutnya:",
            error,
          );
        });
    }
  };

  const [flowerSettings, setFlowerSettings] = useState<FlowerAnimationSettings>(
    {
      swaySpeed: 2.0,
      petalCount: 32,
      bloomScale: 1.0,
      showParticles: true,
      interactiveCursor: true,
    },
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePetalClick = () => {
    showToast("🌸 Kelopak Gerbera mekar dan bertebaran dengan indah!");
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-rose-500/30 selection:text-rose-200 relative pb-16"
      onClick={startMusicOnInteraction}
    >
      {/* Elemen Audio Tersembunyi */}
      <audio
        ref={audioRef}
        loop // Lagu akan otomatis terulang jika habis
        src="/music/love-me-not.mp3" // Taruh file lagu Anda di folder public/music/love-me-not.mp3
      />

      {/* Tombol Kontrol Musik Manual (Pojok Kanan Atas) */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // Mencegah klik menyebar ke background
          togglePlay();
        }}
        className="fixed top-4 right-4 z-50 bg-slate-900/80 backdrop-blur-md text-xs px-3 py-2 rounded-full border border-slate-800 flex items-center gap-2 hover:bg-slate-800 transition"
      >
        <span>{isPlaying ? "🎵" : "🔇"}</span>
        <span>
          {isPlaying ? "Ravyn Lenae - Love Me Not" : "Musik Dimatikan"}
        </span>
      </button>

      {/* Background Ambient Glow Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-rose-600/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 -left-20 w-[450px] h-[450px] bg-pink-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* App Title & Subtitle */}
        <header className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-3">
          {/* Quick Toolbar */}
          <div className="flex items-center justify-center gap-3 pt-2"></div>
        </header>

        {/* Main Section: Interactive Gerbera Daisy Canvas */}
        <section className="my-6">
          <GerberaDaisy
            theme={currentTheme}
            settings={flowerSettings}
            onPetalClick={handlePetalClick}
          />
        </section>
      </div>
    </div>
  );
}
