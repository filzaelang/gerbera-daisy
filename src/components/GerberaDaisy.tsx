import React, { useEffect, useRef, useState } from "react";
import { DaisyTheme, FlowerAnimationSettings } from "../types";

interface GerberaDaisyProps {
  theme: DaisyTheme;
  settings: FlowerAnimationSettings;
  onPetalClick?: () => void;
}

interface FloatingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vRot: number;
  scale: number;
  opacity: number;
  color: string;
  lifetime: number;
  maxLifetime: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

export const GerberaDaisy: React.FC<GerberaDaisyProps> = ({
  theme,
  settings,
  onPetalClick,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePosRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    isHovering: false,
  });
  const [bloomFactor, setBloomFactor] = useState(0); // 0 to 1 smooth entrance
  const floatingPetalsRef = useRef<FloatingPetal[]>([]);
  const backgroundParticlesRef = useRef<Particle[]>([]);

  // Initialize background particles
  useEffect(() => {
    const particles: Particle[] = [];
    const count = 35;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 800,
        y: Math.random() * 800,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.5,
        size: 1 + Math.random() * 2.5,
        opacity: 0.2 + Math.random() * 0.6,
        color: Math.random() > 0.5 ? theme.accentColor : "#fbbf24",
      });
    }
    backgroundParticlesRef.current = particles;
  }, [theme]);

  // Handle click on flower to spawn floating petals burst
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const flowerX = canvas.width / 2;
    const flowerY = canvas.height * 0.42;

    const dist = Math.hypot(clickX - flowerX, clickY - flowerY);

    // If clicked near flower head
    if (dist < 180) {
      // Spawn floating petals
      const newPetals: FloatingPetal[] = [];
      for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 2.5;
        newPetals.push({
          x: flowerX + Math.cos(angle) * 40,
          y: flowerY + Math.sin(angle) * 40,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5),
          vy: Math.sin(angle) * speed - 1,
          rotation: angle,
          vRot: (Math.random() - 0.5) * 0.08,
          scale: 0.6 + Math.random() * 0.5,
          opacity: 1,
          color:
            Math.random() > 0.4 ? theme.primaryColor : theme.secondaryColor,
          lifetime: 0,
          maxLifetime: 180 + Math.random() * 100,
        });
      }
      floatingPetalsRef.current.push(...newPetals);

      if (onPetalClick) {
        onPetalClick();
      }
    }
  };

  // Main Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    // Handle canvas resize & high DPI sharpness
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const width = parent.clientWidth;
      const height = parent.clientHeight || 550;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse movement listener for smooth tilt physics
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height * 0.42;
      mousePosRef.current.targetX = x * 0.08;
      mousePosRef.current.targetY = y * 0.08;
      mousePosRef.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mousePosRef.current.targetX = 0;
      mousePosRef.current.targetY = 0;
      mousePosRef.current.isHovering = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Smooth bloom entrance
    let currentBloom = 0;

    const render = () => {
      time += 0.025;

      const displayWidth = canvas.width / (window.devicePixelRatio || 1);
      const displayHeight = canvas.height / (window.devicePixelRatio || 1);

      // Clear canvas
      ctx.clearRect(0, 0, displayWidth, displayHeight);

      // Ease bloom factor
      if (currentBloom < 1) {
        currentBloom += 0.02;
        if (currentBloom > 1) currentBloom = 1;
        setBloomFactor(currentBloom);
      }

      // Smooth mouse follow interpolation
      mousePosRef.current.x +=
        (mousePosRef.current.targetX - mousePosRef.current.x) * 0.05;
      mousePosRef.current.y +=
        (mousePosRef.current.targetY - mousePosRef.current.y) * 0.05;

      // Base Stem & Flower Center
      const baseStemX = displayWidth / 2;
      const stemBottomY = displayHeight;
      const flowerCenterY = displayHeight * 0.42;

      // Wind sway calculation
      const windSway = Math.sin(time * settings.swaySpeed) * 12;
      const interactiveX = mousePosRef.current.x + windSway;
      const interactiveY = mousePosRef.current.y + Math.cos(time * 0.8) * 3;

      const flowerHeadX = baseStemX + interactiveX;
      const flowerHeadY = flowerCenterY + interactiveY;

      // --- 1. RENDER BACKGROUND PARTICLES / POLLEN GLOW ---
      if (settings.showParticles) {
        backgroundParticlesRef.current.forEach((p) => {
          p.x += p.vx + Math.sin(time + p.y * 0.01) * 0.2;
          p.y += p.vy;

          if (p.y < 0) {
            p.y = displayHeight;
            p.x = Math.random() * displayWidth;
          }

          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity * (0.4 + Math.sin(time * 2 + p.x) * 0.3);
          ctx.fill();
          ctx.restore();
        });
      }

      // --- 2. RENDER STEM WITH NATURAL CURVE ---
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(baseStemX, stemBottomY);

      const cp1x = baseStemX + interactiveX * 0.3;
      const cp1y = stemBottomY - (stemBottomY - flowerHeadY) * 0.4;
      const cp2x = baseStemX + interactiveX * 0.8;
      const cp2y = stemBottomY - (stemBottomY - flowerHeadY) * 0.8;

      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, flowerHeadX, flowerHeadY);

      // Stem gradient
      const stemGrad = ctx.createLinearGradient(
        baseStemX,
        stemBottomY,
        flowerHeadX,
        flowerHeadY,
      );
      stemGrad.addColorStop(0, "#14532d");
      stemGrad.addColorStop(0.5, "#16a34a");
      stemGrad.addColorStop(1, "#15803d");

      ctx.strokeStyle = stemGrad;
      ctx.lineWidth = 10 * settings.bloomScale;
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(0,0,0,0.4)";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.restore();

      // Stem Leaves (2 natural leaves branching off)
      const leaf1X = baseStemX + (cp1x - baseStemX) * 0.5;
      const leaf1Y = stemBottomY - (stemBottomY - flowerHeadY) * 0.25;

      ctx.save();
      ctx.translate(leaf1X, leaf1Y);
      ctx.rotate(-0.5 + Math.sin(time * 0.8) * 0.05);
      ctx.beginPath();
      ctx.ellipse(35, -10, 35, 12, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#15803d";
      ctx.fill();
      ctx.restore();

      // --- 3. RENDER GERBERA DAISY FLOWER HEAD ---
      ctx.save();
      ctx.translate(flowerHeadX, flowerHeadY);

      // Subtle tilt towards cursor or wind
      const tiltAngle = (interactiveX / displayWidth) * 0.3;
      ctx.rotate(tiltAngle);

      // Flower Base Ambient Glow
      const ambientGlow = ctx.createRadialGradient(
        0,
        0,
        10,
        0,
        0,
        160 * settings.bloomScale,
      );
      ambientGlow.addColorStop(0, theme.glowColor);
      ambientGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = ambientGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 160 * settings.bloomScale, 0, Math.PI * 2);
      ctx.fill();

      // Calyx / Sepal base behind petals
      ctx.save();
      for (let s = 0; s < 12; s++) {
        const angle = (s / 12) * Math.PI * 2;
        ctx.save();
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 30, 6, 20, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#166534";
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // --- RENDER CONCENTRIC GERBERA PETAL LAYERS ---
      // Gerbera Daisies have multiple overlapping dense rings of ray petals
      const numPetals = settings.petalCount;
      const basePetalScale = currentBloom * settings.bloomScale;

      const renderPetalLayer = (
        layerPetalCount: number,
        petalLength: number,
        petalWidth: number,
        colorBase: string,
        colorMid: string,
        colorTip: string,
        layerRadiusOffset: number,
        windPhase: number,
      ) => {
        for (let i = 0; i < layerPetalCount; i++) {
          const angle =
            (i / layerPetalCount) * Math.PI * 2 + layerRadiusOffset * 0.1;
          // Flutter effect
          const flutter = Math.sin(time * 2 + i * 1.5 + windPhase) * 0.04;

          ctx.save();
          ctx.rotate(angle + flutter);

          // Individual Petal Path (Slightly curved Gerbera ray floret)
          const len = petalLength * basePetalScale;
          const w = petalWidth * basePetalScale;

          ctx.beginPath();
          ctx.moveTo(0, 12 * basePetalScale);

          // Left curve
          ctx.bezierCurveTo(
            -w * 0.6,
            len * 0.3,
            -w * 0.9,
            len * 0.75,
            -w * 0.15,
            len,
          );

          // Petal Tip (Gerbera petals have a slightly notched / rounded tip)
          ctx.quadraticCurveTo(0, len + 4 * basePetalScale, w * 0.15, len);

          // Right curve
          ctx.bezierCurveTo(
            w * 0.9,
            len * 0.75,
            w * 0.6,
            len * 0.3,
            0,
            12 * basePetalScale,
          );

          // Petal Gradient
          const petalGrad = ctx.createLinearGradient(0, 0, 0, len);
          petalGrad.addColorStop(0, colorBase);
          petalGrad.addColorStop(0.45, colorMid);
          petalGrad.addColorStop(0.85, colorTip);
          petalGrad.addColorStop(1, theme.accentColor);

          ctx.fillStyle = petalGrad;
          ctx.shadowColor = "rgba(0,0,0,0.18)";
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 2;
          ctx.fill();

          // Petal Vein Textures (Fine longitudinal lines)
          ctx.beginPath();
          ctx.moveTo(0, 20 * basePetalScale);
          ctx.lineTo(0, len * 0.88);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.restore();
        }
      };

      // Layer 1: Outer long petals (Deepest ring)
      renderPetalLayer(
        numPetals,
        135,
        14,
        theme.primaryColor,
        theme.secondaryColor,
        theme.primaryColor,
        0,
        0,
      );

      // Layer 2: Middle overlapping ring (Slightly rotated offset for dense floral look)
      renderPetalLayer(
        numPetals + 4,
        115,
        13,
        theme.primaryColor,
        theme.secondaryColor,
        theme.accentColor,
        0.5,
        1.2,
      );

      // Layer 3: Inner ring near disk
      renderPetalLayer(
        numPetals,
        85,
        11,
        theme.secondaryColor,
        theme.accentColor,
        theme.accentColor,
        0.25,
        2.4,
      );

      // Layer 4: Tight mini florets surrounding central disk
      renderPetalLayer(
        24,
        45,
        8,
        theme.centerColor,
        theme.secondaryColor,
        theme.centerColor,
        0.1,
        3.0,
      );

      // --- 4. RENDER CENTRAL DISC FLORETS (GERBERA CORE) ---
      // Dense Fibonacci spiral golden disc florets
      const discRadius = 38 * basePetalScale;

      // Outer Golden Disk Ring
      const discGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, discRadius);
      discGrad.addColorStop(0, theme.coreColor);
      discGrad.addColorStop(0.65, theme.coreColor);
      discGrad.addColorStop(0.88, theme.centerColor);
      discGrad.addColorStop(1, "#fef08a");

      ctx.beginPath();
      ctx.arc(0, 0, discRadius, 0, Math.PI * 2);
      ctx.fillStyle = discGrad;
      ctx.shadowColor = "rgba(0,0,0,0.4)";
      ctx.shadowBlur = 10;
      ctx.fill();

      // Golden Stamen Dots in spiral pattern
      const numFlorets = 75;
      const goldenRatio = (1 + Math.sqrt(5)) / 2;

      for (let f = 0; f < numFlorets; f++) {
        const r = Math.sqrt(f / numFlorets) * (discRadius - 4);
        const theta = f * Math.PI * 2 * goldenRatio;

        const fx = Math.cos(theta) * r;
        const fy = Math.sin(theta) * r;

        ctx.beginPath();
        ctx.arc(fx, fy, 1.8 * basePetalScale, 0, Math.PI * 2);

        // Outer florets are golden yellow, center is dark velvety
        if (r > discRadius * 0.5) {
          ctx.fillStyle = f % 2 === 0 ? "#fef08a" : theme.centerColor;
        } else {
          ctx.fillStyle = f % 3 === 0 ? "#d97706" : "#292524";
        }
        ctx.fill();
      }

      // Central Velvet Core Highlight
      ctx.beginPath();
      ctx.arc(0, 0, discRadius * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = theme.coreColor;
      ctx.fill();

      ctx.restore(); // Restore from flowerHead transform

      // --- 5. RENDER INTERACTIVE FLOATING PETALS (CLIICKED BURST) ---
      floatingPetalsRef.current = floatingPetalsRef.current.filter((p) => {
        p.lifetime++;
        p.x += p.vx + Math.sin(time * 1.5 + p.y * 0.02) * 0.8;
        p.y += p.vy + 0.3; // gentle gravity
        p.rotation += p.vRot;
        p.opacity = 1 - p.lifetime / p.maxLifetime;

        if (p.opacity <= 0 || p.y > displayHeight + 50) return false;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(p.scale, p.scale);

        ctx.beginPath();
        ctx.ellipse(0, 0, 6, 22, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.shadowColor = "rgba(0,0,0,0.2)";
        ctx.shadowBlur = 4;
        ctx.fill();

        ctx.restore();
        return true;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [theme, settings]);

  return (
    <div
      className="relative w-full h-[480px] sm:h-[540px] flex items-center justify-center overflow-hidden rounded-3xl border border-white/10 shadow-2xl backdrop-blur-md"
      style={{ background: theme.bgGradient }}
    >
      {/* Background Subtle Shimmer Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-black/40 pointer-events-none" />

      {/* Floating Canvas */}
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-pointer touch-none z-10 transition-transform duration-300 hover:scale-[1.01]"
        title="Klik bunga Gerbera Daisy untuk menebarkan kelopak mengapung!"
      />

      {/* Interactive Helper Hint Badge */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-slate-900/80 border border-white/15 text-xs text-slate-300 backdrop-blur-md shadow-lg pointer-events-none flex items-center gap-2 transition-opacity opacity-80 hover:opacity-100">
        <span>
          Look in the mirror when you feel down, and let your own beauty remind
          you of your strength
        </span>
      </div>
    </div>
  );
};
