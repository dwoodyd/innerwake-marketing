/* ============================================================
   INNER WAKE — FiveCurrentsSection
   Void Luminism: Horizontal scroll through the five Currents.
   Each panel is immersive, full-height, with animated visual.
   ============================================================ */
import { useEffect, useRef, useState } from "react";

interface Current {
  emoji: string;
  sigil: string;
  name: string;
  comingSoon?: boolean;
  tagline: string;
  description: string;
  color: string;
  animation: string;
  bg: string;
}

const CURRENTS: Current[] = [
  {
    emoji: "💰",
    sigil: "◈",
    name: "Money",
    tagline: "Receive freely. Release resistance. Build flow.",
    description:
      "Your relationship with money is a current — not a fixed state. Inner Wake helps you name where you are, see what's blocking flow, and find the next believable thought.",
    color: "#c9933a",
    animation: "ripple",
    bg: "radial-gradient(ellipse at 50% 60%, rgba(201, 147, 58, 0.08) 0%, transparent 70%)",
  },
  {
    emoji: "🌱",
    sigil: "✦",
    name: "Self",
    comingSoon: true,
    tagline: "Know yourself. Trust yourself. Become yourself.",
    description:
      "The self-current is the one that runs beneath everything. When it's blocked, nothing else flows. When it's open, the rest follows.",
    color: "#7a9e7e",
    animation: "pulse",
    bg: "radial-gradient(ellipse at 50% 60%, rgba(122, 158, 126, 0.08) 0%, transparent 70%)",
  },
  {
    emoji: "⚡",
    sigil: "◉",
    name: "Energy",
    comingSoon: true,
    tagline: "Restore. Sustain. Ignite.",
    description:
      "Energy isn't just physical. It's the felt sense of aliveness — or its absence. The Energy current tracks what drains you and what restores you.",
    color: "#e8883a",
    animation: "flame",
    bg: "radial-gradient(ellipse at 50% 60%, rgba(232, 136, 58, 0.1) 0%, transparent 70%)",
  },
  {
    emoji: "🤝",
    sigil: "◎",
    name: "Relationship",
    comingSoon: true,
    tagline: "Connect. Repair. Deepen.",
    description:
      "Every relationship has a current. Inner Wake helps you feel where yours is — tight, flowing, blocked, or opening — and find language for what's underneath.",
    color: "#9b7eb8",
    animation: "wave",
    bg: "radial-gradient(ellipse at 50% 60%, rgba(155, 126, 184, 0.08) 0%, transparent 70%)",
  },
  {
    emoji: "🌿",
    sigil: "○",
    name: "Health",
    comingSoon: true,
    tagline: "Listen. Restore. Honor.",
    description:
      "The body has its own current. Health isn't a destination — it's a practice of listening to what's asking to be felt, and responding with care.",
    color: "#6b9e8a",
    animation: "breathe",
    bg: "radial-gradient(ellipse at 50% 60%, rgba(107, 158, 138, 0.08) 0%, transparent 70%)",
  },
];

function CurrentAnimation({ type, color }: { type: string; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const size = 120;
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2;
    const cy = size / 2;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      timeRef.current += 0.025;
      const t = timeRef.current;
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);

      if (type === "ripple") {
        for (let i = 0; i < 3; i++) {
          const phase = (t + i * 1.2) % 3.6;
          const radius = (phase / 3.6) * 50;
          const alpha = 1 - phase / 3.6;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.7})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else if (type === "flame") {
        const flameH = 40 + Math.sin(t * 3) * 8;
        const grad = ctx.createRadialGradient(cx, cy + 10, 2, cx, cy - flameH / 2, flameH);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.9)`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.5)`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.ellipse(cx, cy, 18 + Math.sin(t * 2) * 3, flameH / 2, 0, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      } else if (type === "pulse") {
        const scale = 1 + Math.sin(t * 1.5) * 0.15;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 35 * scale);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.8)`);
        grad.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, 0.3)`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(cx, cy, 35 * scale, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      } else if (type === "wave") {
        ctx.beginPath();
        for (let x = 0; x <= size; x++) {
          const y = cy + Math.sin((x / size) * Math.PI * 4 + t * 2) * 12;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.6)`;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (type === "breathe") {
        const breathR = 28 + Math.sin(t * 0.8) * 8;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, breathR);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.7)`);
        grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, 0.2)`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(cx, cy, breathR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [type, color]);

  return <canvas ref={canvasRef} style={{ width: 120, height: 120 }} />;
}

export default function FiveCurrentsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    const handleScroll = () => {
      const panelWidth = scrollEl.scrollWidth / CURRENTS.length;
      const idx = Math.round(scrollEl.scrollLeft / panelWidth);
      setActiveIndex(Math.min(idx, CURRENTS.length - 1));
    };
    scrollEl.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollEl.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPanel = (i: number) => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    const panelWidth = scrollEl.scrollWidth / CURRENTS.length;
    scrollEl.scrollTo({ left: i * panelWidth, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="currents"
      style={{
        position: "relative",
        zIndex: 1,
        padding: "6rem 0 4rem",
        overflow: "hidden",
      }}
    >
      {/* Section header */}
      <div
        style={{
          textAlign: "center",
          padding: "0 2rem 3rem",
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 800ms ease, transform 800ms ease",
        }}
      >
        <p className="font-label" style={{ color: "rgba(212, 168, 67, 0.85)", marginBottom: "1rem", textShadow: "0 1px 12px rgba(5,4,10,0.9)" }}>
          The Five Currents
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "#f0ece0",
            letterSpacing: "0.03em",
            lineHeight: 1.2,
            textShadow: "0 2px 30px rgba(5,4,10,0.9)",
          }}
        >
          Every area of life has a current.
        </h2>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
            color: "rgba(122, 112, 96, 0.9)",
            marginTop: "1rem",
            fontStyle: "italic",
          }}
        >
          Scroll to explore them.
        </p>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={scrollRef}
        className="currents-scroll"
        style={{ position: "relative" }}
        role="region"
        aria-label="Five Currents — scroll horizontally"
      >
        {CURRENTS.map((current, i) => (
          <div
            key={current.name}
            className="current-panel"
            style={{
              minHeight: "70vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "3rem 2.5rem",
              background: current.bg,
              borderRight: i < CURRENTS.length - 1 ? "1px solid rgba(240, 236, 224, 0.04)" : "none",
              position: "relative",
            }}
          >
            {/* Large sigil */}
            <div
              style={{
                fontSize: "3rem",
                color: current.color,
                textShadow: `0 0 30px ${current.color}60`,
                marginBottom: "1.5rem",
                lineHeight: 1,
              }}
            >
              {current.sigil}
            </div>

            {/* Animation */}
            <div style={{ marginBottom: "1.5rem" }}>
              <CurrentAnimation type={current.animation} color={current.color} />
            </div>

            {/* Current name */}
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 600,
                color: "#f0ece0",
                letterSpacing: "0.04em",
                marginBottom: "0.75rem",
                textAlign: "center",
                textShadow: "0 2px 20px rgba(5,4,10,0.8)",
              }}
            >
              {current.name}
            </h3>

            {/* Tagline */}
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1rem",
                fontStyle: "italic",
                color: current.color,
                letterSpacing: "0.04em",
                marginBottom: "1.5rem",
                textAlign: "center",
              }}
            >
              {current.tagline}
            </p>

            {/* Description */}
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1rem",
                color: "rgba(240, 236, 224, 0.85)",
                lineHeight: 1.8,
                textAlign: "center",
                maxWidth: 320,
              }}
            >
              {current.description}
            </p>

            {/* Coming Soon badge */}
            {current.comingSoon && (
              <div
                style={{
                  position: "absolute",
                  top: "1.5rem",
                  right: "1.5rem",
                  border: "1px solid rgba(240, 236, 224, 0.15)",
                  padding: "0.2rem 0.65rem",
                  borderRadius: "2px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(240, 236, 224, 0.3)",
                }}
              >
                Coming Soon
              </div>
            )}

            {/* Panel number */}
            <p
              className="font-label"
              style={{
                position: "absolute",
                bottom: "1.5rem",
                right: "1.5rem",
                color: "rgba(122, 112, 96, 0.4)",
                fontSize: "0.7rem",
              }}
            >
              {String(i + 1).padStart(2, "0")} / {String(CURRENTS.length).padStart(2, "0")}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation dots */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.75rem",
          marginTop: "2rem",
          padding: "0 2rem",
        }}
      >
        {CURRENTS.map((current, i) => (
          <button
            key={i}
            onClick={() => scrollToPanel(i)}
            aria-label={`Go to ${current.name} current`}
            style={{
              width: activeIndex === i ? 24 : 6,
              height: 6,
              borderRadius: 3,
              background: activeIndex === i ? current.color : "rgba(122, 112, 96, 0.4)",
              border: "none",
              cursor: "pointer",
              transition: "all 300ms ease",
              padding: 0,
            }}
          />
        ))}
      </div>
    </section>
  );
}
