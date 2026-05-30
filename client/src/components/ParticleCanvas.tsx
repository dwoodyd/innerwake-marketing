/* ============================================================
   INNER WAKE — ParticleCanvas
   Void Luminism: drifting particle starfield on deep void background
   Uses requestAnimationFrame + simple Perlin-like noise for organic drift
   ============================================================ */
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  baseOpacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  warm: boolean;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize particles
    const count = Math.min(280, Math.floor((window.innerWidth * window.innerHeight) / 6000));
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.06,
      size: Math.random() < 0.08 ? Math.random() * 1.8 + 0.8 : Math.random() * 0.9 + 0.2,
      opacity: Math.random() * 0.4 + 0.05,
      baseOpacity: Math.random() * 0.35 + 0.05,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.15,
    }));

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      timeRef.current += 0.003;
      const t = timeRef.current;

      for (const p of particlesRef.current) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          // Wrap around edges
          if (p.x < -2) p.x = canvas.width + 2;
          if (p.x > canvas.width + 2) p.x = -2;
          if (p.y < -2) p.y = canvas.height + 2;
          if (p.y > canvas.height + 2) p.y = -2;
        }

        const twinkle = Math.sin(t * p.twinkleSpeed * 60 + p.twinkleOffset) * 0.15 + 0.85;
        const alpha = p.baseOpacity * twinkle;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (p.warm) {
          ctx.fillStyle = `rgba(212, 168, 67, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(240, 236, 224, ${alpha})`;
        }
        ctx.fill();

        // Larger stars get a soft glow
        if (p.size > 1.2) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
          if (p.warm) {
            grad.addColorStop(0, `rgba(212, 168, 67, ${alpha * 0.4})`);
          } else {
            grad.addColorStop(0, `rgba(240, 236, 224, ${alpha * 0.3})`);
          }
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.7,
      }}
    />
  );
}
