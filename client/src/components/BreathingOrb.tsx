/* ============================================================
   INNER WAKE — BreathingOrb
   Void Luminism: The orb IS the brand.
   Cursor proximity → warmth + expansion
   Scroll position → color temperature shift
   Canvas 2D with radial gradients for smooth, performant rendering
   ============================================================ */
import { useEffect, useRef, useState } from "react";

interface OrbProps {
  size?: number;
  className?: string;
  interactive?: boolean;
}

export default function BreathingOrb({ size = 320, className = "", interactive = true }: OrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const cursorInfluenceRef = useRef(0); // 0 = far, 1 = close
  const scrollInfluenceRef = useRef(0); // 0 = top, 1 = bottom
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    setIsReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const baseRadius = size * 0.28;

    // Cursor tracking
    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = size * 1.5;
      cursorInfluenceRef.current = Math.max(0, 1 - dist / maxDist);
    };

    // Scroll tracking
    const handleScroll = () => {
      const scrollFraction = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      scrollInfluenceRef.current = Math.min(1, Math.max(0, scrollFraction));
    };

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, size, size);

      timeRef.current += isReduced ? 0 : 0.008;
      const t = timeRef.current;

      const ci = cursorInfluenceRef.current;
      const si = scrollInfluenceRef.current;

      // Breathing: scale oscillates with cursor influence
      const breathAmp = 0.035 + ci * 0.025;
      const breathScale = 1 + Math.sin(t * 1.2) * breathAmp;
      const r = baseRadius * breathScale;

      // Color temperature: warm gold → cooler amber as scroll increases
      // Cursor proximity → warmer, brighter
      const warmth = 0.6 + ci * 0.4 - si * 0.15;
      const brightness = 0.85 + ci * 0.2;

      // Core color: warm white-gold
      const coreR = Math.round(255 * brightness);
      const coreG = Math.round((220 + warmth * 35) * brightness);
      const coreB = Math.round((120 + warmth * 40) * brightness);

      // Mid color: amber
      const midR = Math.round(232 * brightness);
      const midG = Math.round((136 + warmth * 20) * brightness);
      const midB = Math.round(58 * brightness);

      // Outer glow: deep orange
      const outerR = Math.round(196 - si * 30);
      const outerG = Math.round(98 - si * 20);
      const outerB = Math.round(45);

      // --- Outer glow rings (pulse) ---
      const pulseOpacity = 0.04 + Math.sin(t * 0.8) * 0.02;
      for (let ring = 3; ring >= 1; ring--) {
        const ringR = r * (1 + ring * 0.35);
        const ringGrad = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, ringR);
        ringGrad.addColorStop(0, `rgba(${outerR}, ${outerG}, ${outerB}, ${pulseOpacity / ring})`);
        ringGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.fillStyle = ringGrad;
        ctx.fill();
      }

      // --- Main orb body ---
      const orbGrad = ctx.createRadialGradient(
        cx - r * 0.2, cy - r * 0.2, r * 0.05,
        cx, cy, r * 1.1
      );
      orbGrad.addColorStop(0, `rgba(${coreR}, ${coreG}, ${coreB}, 0.95)`);
      orbGrad.addColorStop(0.3, `rgba(${coreR - 20}, ${coreG - 30}, ${coreB - 40}, 0.85)`);
      orbGrad.addColorStop(0.6, `rgba(${midR}, ${midG}, ${midB}, 0.75)`);
      orbGrad.addColorStop(0.85, `rgba(${outerR}, ${outerG}, ${outerB}, 0.5)`);
      orbGrad.addColorStop(1, "rgba(0,0,0,0)");

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = orbGrad;
      ctx.fill();

      // --- Inner light core ---
      const coreGrad = ctx.createRadialGradient(
        cx - r * 0.15, cy - r * 0.15, 0,
        cx, cy, r * 0.5
      );
      coreGrad.addColorStop(0, `rgba(255, 248, 220, ${0.6 + ci * 0.3})`);
      coreGrad.addColorStop(0.4, `rgba(255, 220, 120, ${0.3 + ci * 0.2})`);
      coreGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      // --- Subtle surface shimmer ---
      const shimmerT = t * 0.7;
      const shimmerX = cx + Math.cos(shimmerT) * r * 0.25;
      const shimmerY = cy + Math.sin(shimmerT * 1.3) * r * 0.2;
      const shimmerGrad = ctx.createRadialGradient(shimmerX, shimmerY, 0, shimmerX, shimmerY, r * 0.3);
      shimmerGrad.addColorStop(0, `rgba(255, 255, 200, ${0.08 + ci * 0.06})`);
      shimmerGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = shimmerGrad;
      ctx.fill();

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("scroll", handleScroll);
      }
    };
  }, [size, interactive, isReduced]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{
          borderRadius: "50%",
          filter: "blur(0.5px)",
        }}
      />
    </div>
  );
}
