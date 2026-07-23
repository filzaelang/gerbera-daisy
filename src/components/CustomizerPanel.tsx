import React from "react";
import { Palette, Wind, Sparkles, Sliders, Flower2 } from "lucide-react";
import { DaisyTheme, FlowerAnimationSettings } from "../types";
import { DAISY_THEMES } from "../config/flowerConfig";

interface CustomizerPanelProps {
  currentTheme: DaisyTheme;
  onSelectTheme: (theme: DaisyTheme) => void;
  settings: FlowerAnimationSettings;
  onUpdateSettings: (settings: FlowerAnimationSettings) => void;
}

export const CustomizerPanel: React.FC<CustomizerPanelProps> = ({
  currentTheme,
  onSelectTheme,
  settings,
  onUpdateSettings,
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto my-6 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl">
      {/* Theme Selection */}
      <div className="space-y-3 mb-6">
        <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
          <Palette className="w-4 h-4 text-amber-400" />
          <span>Warna & Tema Gerbera Daisy:</span>
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {DAISY_THEMES.map((theme) => {
            const isSelected = theme.id === currentTheme.id;
            return (
              <button
                key={theme.id}
                onClick={() => onSelectTheme(theme)}
                className={`p-3 rounded-2xl border text-left transition-all duration-200 flex items-center gap-2.5 ${
                  isSelected
                    ? "bg-rose-500/20 border-rose-500/60 shadow-lg ring-1 ring-rose-500/50"
                    : "bg-slate-800/60 border-slate-700/60 hover:bg-slate-800"
                }`}
              >
                <div
                  className="w-5 h-5 rounded-full border border-white/30 shrink-0 shadow"
                  style={{ backgroundColor: theme.primaryColor }}
                />
                <span className="text-xs font-medium text-slate-200 truncate">
                  {theme.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animation Tweaks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
        {/* Wind Sway Speed */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-300 font-medium">
            <span className="flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-cyan-400" />
              <span>Kecepatan Angin (Sway)</span>
            </span>
            <span className="text-slate-400 font-mono">
              {settings.swaySpeed.toFixed(1)}x
            </span>
          </div>
          <input
            type="range"
            min={0.2}
            max={2.5}
            step={0.1}
            value={settings.swaySpeed}
            onChange={(e) =>
              onUpdateSettings({
                ...settings,
                swaySpeed: parseFloat(e.target.value),
              })
            }
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
          />
        </div>

        {/* Petal Count */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-300 font-medium">
            <span className="flex items-center gap-1.5">
              <Flower2 className="w-3.5 h-3.5 text-rose-400" />
              <span>Kerapatan Kelopak (Petal Count)</span>
            </span>
            <span className="text-slate-400 font-mono">
              {settings.petalCount}
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={44}
            step={2}
            value={settings.petalCount}
            onChange={(e) =>
              onUpdateSettings({
                ...settings,
                petalCount: parseInt(e.target.value),
              })
            }
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
          />
        </div>

        {/* Show Pollen Particles */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/40 border border-slate-800 sm:col-span-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-slate-300 font-medium">
              Efek Partikel Kilau Serbuk Bunga
            </span>
          </div>
          <button
            onClick={() =>
              onUpdateSettings({
                ...settings,
                showParticles: !settings.showParticles,
              })
            }
            className={`w-11 h-6 rounded-full transition-colors p-1 ${
              settings.showParticles ? "bg-rose-500" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                settings.showParticles ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
