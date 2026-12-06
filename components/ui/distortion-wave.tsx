"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";

interface DistortionWaveProps {
  revealed: boolean;
  children: React.ReactNode;
  revealedContent: React.ReactNode;
  direction?: "vertical" | "horizontal";
  accentColor?: string;
  className?: string;
}

export function DistortionWave({
  revealed,
  children,
  revealedContent,
  direction = "vertical",
  accentColor = "rgba(212, 175, 55, 0.32)",
  className = "",
}: DistortionWaveProps) {
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(revealed ? 1 : 0);

  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const target = revealed ? 1 : 0;
    let rafId = 0;

    const render = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cw = rect.width;
      const ch = rect.height;

      const diff = target - progressRef.current;
      progressRef.current += diff * 0.11;

      ctx.clearRect(0, 0, cw, ch);

      // Draw fluid wave crest only while sweeping across
      if (Math.abs(diff) > 0.004) {
        const p = progressRef.current;
        const t = time * 0.008;
        ctx.beginPath();

        if (direction === "vertical") {
          const baseY = ch * (1 - p);
          ctx.moveTo(0, ch);
          ctx.lineTo(0, baseY);
          for (let x = 0; x <= cw; x += 12) {
            const wave =
              Math.sin(x * 0.022 + t) * 14 * Math.sin(p * Math.PI) +
              Math.cos(x * 0.045 - t * 1.3) * 6 * Math.sin(p * Math.PI);
            ctx.lineTo(x, baseY + wave);
          }
          ctx.lineTo(cw, ch);
        } else {
          const baseX = cw * p;
          ctx.moveTo(0, 0);
          ctx.lineTo(baseX, 0);
          for (let y = 0; y <= ch; y += 12) {
            const wave =
              Math.sin(y * 0.024 + t) * 16 * Math.sin(p * Math.PI) +
              Math.cos(y * 0.048 - t * 1.2) * 7 * Math.sin(p * Math.PI);
            ctx.lineTo(baseX + wave, y);
          }
          ctx.lineTo(0, ch);
        }

        ctx.closePath();
        const grad =
          direction === "vertical"
            ? ctx.createLinearGradient(0, 0, 0, ch)
            : ctx.createLinearGradient(0, 0, cw, 0);
        grad.addColorStop(0, accentColor);
        grad.addColorStop(0.5, "rgba(20, 20, 20, 0.12)");
        grad.addColorStop(1, "rgba(20, 20, 20, 0)");
        ctx.fillStyle = grad;
        ctx.fill();

        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [revealed, direction, accentColor]);

  const clipHidden =
    direction === "vertical"
      ? "inset(100% 0% 0% 0%)"
      : "inset(0% 100% 0% 0%)";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Base Content */}
      <div className="relative z-0">{children}</div>

      {/* Revealed Content Swept In by Distortion Wave */}
      <motion.div
        initial={false}
        animate={{
          clipPath: revealed ? "inset(0% 0% 0% 0%)" : clipHidden,
          opacity: revealed ? 1 : 0,
        }}
        transition={{
          clipPath: { duration: 0.65, ease: [0.23, 1, 0.32, 1] },
          opacity: { duration: 0.35 },
        }}
        className="absolute inset-0 z-10 bg-white"
      >
        {revealedContent}
      </motion.div>

      {/* Fluid Wave Crest Canvas */}
      <canvas
        ref={waveCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />
    </div>
  );
}
