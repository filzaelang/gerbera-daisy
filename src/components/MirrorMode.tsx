import React, { useRef, useState, useEffect } from 'react';
import { X, Camera, Sparkles, RefreshCw, Heart, Download } from 'lucide-react';
import { Quote } from '../types';

interface MirrorModeProps {
  quote: Quote;
  onClose: () => void;
}

export const MirrorMode: React.FC<MirrorModeProps> = ({ quote, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<'glow' | 'rose' | 'golden' | 'sepia'>('rose');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  // Start webcam
  useEffect(() => {
    let currentStream: MediaStream | null = null;

    async function enableCamera() {
      try {
        const userStream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
          audio: false,
        });
        currentStream = userStream;
        setStream(userStream);
        if (videoRef.current) {
          videoRef.current.srcObject = userStream;
        }
      } catch (err) {
        console.warn('Camera access error or not available:', err);
        setCameraError('Kamera tidak tersedia atau akses ditolak. Menampilkan cermin digital reflektif.');
      }
    }

    enableCamera();

    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Capture snapshot framed with quote
  const handleCaptureSnapshot = () => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw video frame horizontally mirrored
    ctx.save();
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.restore();

    // Apply filter overlay
    if (activeFilter === 'rose') {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (activeFilter === 'golden') {
      ctx.fillStyle = 'rgba(234, 179, 8, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Draw Quote Banner at bottom
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.fillRect(0, canvas.height - 100, canvas.width, 100);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'italic 16px serif';
    ctx.textAlign = 'center';
    ctx.fillText(`"${quote.quote}"`, canvas.width / 2, canvas.height - 45);

    ctx.fillStyle = '#f43f5e';
    ctx.font = '12px sans-serif';
    ctx.fillText('Gerbera Daisy & Strengths', canvas.width / 2, canvas.height - 20);

    const dataUrl = canvas.toDataURL('image/png');
    setCapturedImage(dataUrl);
  };

  const getFilterClass = () => {
    switch (activeFilter) {
      case 'rose':
        return 'contrast-105 brightness-105 saturate-125 sepia-[0.15] hue-rotate-[-10deg]';
      case 'golden':
        return 'contrast-110 brightness-110 saturate-150 sepia-[0.35]';
      case 'glow':
        return 'contrast-100 brightness-115 saturate-110 blur-[0.3px]';
      case 'sepia':
        return 'contrast-120 brightness-95 sepia-[0.6]';
      default:
        return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-2xl animate-fade-in">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 font-playfair">
                Refleksi Cermin (Mirror View)
              </h3>
              <p className="text-xs text-slate-400">
                Temukan kembali keindahan dan kekuatan dalam dirimu
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Frame Body */}
        <div className="relative w-full aspect-[4/3] bg-black overflow-hidden flex items-center justify-center">
          
          {capturedImage ? (
            /* Show Captured Snapshot */
            <div className="relative w-full h-full">
              <img src={capturedImage} alt="Refleksi Diri" className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 flex gap-2">
                <a
                  href={capturedImage}
                  download="gerbera-strength-mirror.png"
                  className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-semibold shadow-lg flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh Foto</span>
                </a>
                <button
                  onClick={() => setCapturedImage(null)}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : cameraError ? (
            /* Digital Reflection Fallback when camera is disabled or unavailable */
            <div className="relative w-full h-full p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-slate-950 via-rose-950/40 to-slate-900">
              <div className="w-24 h-24 rounded-full bg-rose-500/20 border-2 border-rose-400/40 flex items-center justify-center mb-4 shadow-2xl animate-pulse">
                <Heart className="w-10 h-10 text-rose-300 fill-rose-500/30" />
              </div>
              <h4 className="text-lg font-bold text-rose-100 font-playfair mb-2">
                Cermin Jiwa Reflektif
              </h4>
              <p className="text-xs text-slate-300 max-w-md leading-relaxed mb-4">
                {cameraError}
              </p>
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-rose-500/30 backdrop-blur-md max-w-md">
                <p className="text-sm font-playfair italic text-rose-200">
                  "{quote.quote}"
                </p>
              </div>
            </div>
          ) : (
            /* Live Mirrored Video Stream */
            <div className="relative w-full h-full overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover transform -scale-x-100 transition-all duration-300 ${getFilterClass()}`}
              />

              {/* Decorative Flower Petal Frame Border */}
              <div className="absolute inset-0 border-[12px] border-rose-500/15 pointer-events-none rounded-2xl" />

              {/* Floating Quote Overlay Banner */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-950/75 border border-white/15 backdrop-blur-md text-center">
                <p className="text-sm sm:text-base font-playfair italic text-rose-100 drop-shadow">
                  "{quote.quote}"
                </p>
              </div>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Footer Filter Controls */}
        {!capturedImage && !cameraError && (
          <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-4">
            
            {/* Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {[
                { id: 'rose', label: '🌸 Rose Glow' },
                { id: 'golden', label: '✨ Golden Hour' },
                { id: 'glow', label: '💡 Soft Light' },
                { id: 'sepia', label: '🍂 Warm Vintage' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap border ${
                    activeFilter === f.id
                      ? 'bg-rose-500/30 border-rose-500 text-rose-200'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Snapshot Trigger */}
            <button
              onClick={handleCaptureSnapshot}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-semibold text-xs shadow-lg flex items-center gap-2 active:scale-95 shrink-0"
            >
              <Camera className="w-4 h-4" />
              <span>Ambil Foto</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
