"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Copy, Star } from "lucide-react";
import { NoiseTexture } from "./magicui/NoiseTexture";

interface PixelDot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

const CONCIERGE_EMAIL = "concierge@horizonestate.com";

export function Footer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONCIERGE_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONCIERGE_EMAIL}`;
    }
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dots: PixelDot[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isInView = true;

    const pointer = { x: -9999, y: -9999, active: false };

    function sampleTextPixels() {
      if (!canvas || !container || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = Math.max(130, Math.min(210, Math.round(width * 0.2)));

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      const label = width < 520 ? "HORIZON" : "HORIZON ESTATE";
      const fontSize = Math.min(height * 0.66, width / (label.length * 0.6));
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.font = `700 ${Math.round(fontSize)}px sans-serif`;
      octx.fillText(label, width / 2, height * 0.54);

      const img = octx.getImageData(0, 0, width, height).data;
      const gap = width < 640 ? 5 : 6;
      const nextDots: PixelDot[] = [];

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const alpha = img[(y * width + x) * 4 + 3];
          if (alpha > 105) {
            nextDots.push({
              baseX: x,
              baseY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              phase: (x / Math.max(width, 1)) * Math.PI * 3 + Math.random() * 0.8,
            });
          }
        }
      }

      dots = nextDots;
    }

    sampleTextPixels();
    if (document.fonts?.ready) {
      void document.fonts.ready.then(sampleTextPixels);
    }

    const resizeObserver = new ResizeObserver(sampleTextPixels);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    function onPointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    function render(time: number) {
      if (!ctx) return;
      if (isInView) {
        ctx.clearRect(0, 0, width, height);
        const t = time * 0.0022;
        const size = width < 640 ? 2.6 : 3.1;
        const interactRadius = 96;

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          let heat = 0;

          if (!reducedMotion.matches && pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < interactRadius && dist > 0.01) {
              const force = (1 - dist / interactRadius) * 3.4;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
              heat = 1 - dist / interactRadius;
            }
          }

          d.vx += (d.baseX - d.x) * 0.095;
          d.vy += (d.baseY - d.y) * 0.095;
          d.vx *= 0.82;
          d.vy *= 0.82;
          d.x += d.vx;
          d.y += d.vy;

          const wave = reducedMotion.matches
            ? 0.3
            : 0.22 + 0.2 * Math.pow((Math.sin(d.phase - t) + 1) * 0.5, 2);

          if (heat > 0.04) {
            const alpha = Math.min(1, wave + heat * 0.78);
            ctx.fillStyle = `rgba(212, 175, 55, ${alpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${wave.toFixed(3)})`;
          }

          ctx.fillRect(d.x, d.y, size, size);
        }
      }

      if (!reducedMotion.matches) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/[0.08] bg-[#080808] text-white">
      <NoiseTexture opacity={0.22} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(212,175,55,0.07),transparent)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-6 pt-14 lg:px-10 lg:pt-16">
        {/* Top Row: Advisory CTA + Navigation + Trustpilot */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-neutral-300">
              <span className="size-1.5 rounded-full bg-[#00B67A]" />
              <span>Private architectural brokerage · Global</span>
            </div>

            <h2 className="text-[26px] sm:text-[32px] font-normal leading-[1.15] tracking-[-0.03em] text-white">
              We help you discover and own the world&apos;s finest real estate.
            </h2>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-press inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-medium text-black transition-colors hover:bg-[#E7D394]"
              >
                <span>{copied ? "Email copied" : CONCIERGE_EMAIL}</span>
                {copied ? (
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                ) : (
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                )}
              </button>

              <a
                href={`mailto:${CONCIERGE_EMAIL}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-[12px] text-neutral-300 hover:border-white/40 hover:text-white"
              >
                <span>Mail app</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-[13px]">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                Portfolio
              </span>
              <Link href="/properties" className="text-neutral-300 hover:text-white">
                Assets &amp; Residences
              </Link>
              <Link href="/investments" className="text-neutral-300 hover:text-white">
                Investments
              </Link>
              <Link href="/services" className="text-neutral-300 hover:text-white">
                Services
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                Company
              </span>
              <Link href="/about" className="text-neutral-300 hover:text-white">
                Who we are
              </Link>
              <Link href="/partners" className="text-neutral-300 hover:text-white">
                Partners
              </Link>
              <span className="text-neutral-400 text-[12px]">+1 (415) 555-0198</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            {/* Trustpilot Verified */}
            <div className="rounded-[8px] bg-white/[0.04] p-4 border border-white/[0.08]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold">
                  <Star className="h-3.5 w-3.5 fill-[#00B67A] text-[#00B67A]" />
                  Trustpilot
                </span>
                <span className="text-[11px] text-neutral-400">4.9 / 5</span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#00B67A]"
                  >
                    <Star className="h-2.5 w-2.5 fill-white text-white" />
                  </span>
                ))}
                <span className="ml-1.5 text-[11px] text-neutral-400">
                  1,564 reviews
                </span>
              </div>
            </div>

            {/* Off-market Brief */}
            {subscribed ? (
              <div className="inline-flex w-full items-center gap-2 rounded-[6px] bg-white/[0.06] px-3 py-2 text-[12px] text-white border border-white/10">
                <Check className="h-3.5 w-3.5 text-[#00B67A]" />
                Subscribed to off-market brief.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-1.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Off-market brief email"
                  aria-label="Email for off-market brief"
                  className="h-9 flex-1 rounded-[4px] border border-white/15 bg-white/[0.04] px-3 text-[12px] text-white placeholder:text-neutral-500 outline-none focus:border-white/40"
                />
                <button
                  type="submit"
                  aria-label="Join off-market brief"
                  className="btn-press inline-flex h-9 items-center justify-center rounded-[4px] bg-white px-3 text-[12px] font-medium text-black hover:bg-[#E7D394]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Interactive Pixel-Matrix HORIZON ESTATE Backdrop */}
        <div
          ref={containerRef}
          className="relative -mx-2 cursor-crosshair select-none overflow-hidden"
        >
          <canvas ref={canvasRef} aria-hidden="true" className="block w-full" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#080808] to-transparent" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pb-8 pt-4 text-[11px] text-neutral-500">
          <span>© 2026 HORIZON ESTATE · 6391 Elgin St. Celina, Delaware 10299</span>
          <span className="font-mono text-[11px] text-neutral-500">
            Hover the pixels above · Private Advisory
          </span>
        </div>
      </div>
    </footer>
  );
}
