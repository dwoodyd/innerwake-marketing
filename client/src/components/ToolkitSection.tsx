/* ============================================================
   INNER WAKE — ToolkitSection
   Void Luminism: Clean tool cards. No screenshots. Curiosity does the work.
   ============================================================ */
import { useEffect, useRef, useState } from "react";

const TOOLS = [
  {
    sigil: "◎",
    name: "Alignment Wheel",
    line: "12-step thought-shift ritual.",
    delay: 0,
  },
  {
    sigil: "○",
    name: "Relief Wheel",
    line: "Gentler version for low-capacity moments.",
    delay: 80,
  },
  {
    sigil: "◬",
    name: "Contrast Reset",
    line: "Interrupt the spiral. Return to ground.",
    delay: 160,
  },
  {
    sigil: "·",
    name: "Stillness Timer",
    line: "90 seconds. No fixing.",
    delay: 240,
  },
  {
    sigil: "◈",
    name: "Gather Flow",
    line: "Collect what's scattered. Find the thread.",
    delay: 320,
  },
  {
    sigil: "✦",
    name: "Future Self Pages",
    line: "Write from the version of you who made it through.",
    delay: 400,
  },
  {
    sigil: "◎",
    name: "Current Guide",
    line: "A reflective AI companion.",
    delay: 480,
  },
  {
    sigil: "✧",
    name: "Sigils",
    line: "Visual emblems that evolve with your practice.",
    delay: 560,
  },
];

export default function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="toolkit"
      style={{
        position: "relative",
        zIndex: 1,
        padding: "5rem 2rem",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "2.5rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 800ms ease, transform 800ms ease",
        }}
      >
        <p className="font-label" style={{ color: "rgba(212, 168, 67, 0.6)", marginBottom: "1rem" }}>
          What's Inside
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "#f0ece0",
            letterSpacing: "0.03em",
            lineHeight: 1.2,
          }}
        >
          Eight tools. One practice.
        </h2>
      </div>

      {/* Tool grid — 4×2 on desktop, 2×4 on tablet, 1×8 on mobile */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1px",
          maxWidth: 1100,
          margin: "0 auto",
          background: "rgba(212, 168, 67, 0.08)",
        }}
        className="toolkit-grid"
      >
        {TOOLS.map((tool, i) => (
          <div
            key={tool.name}
            style={{
              background: "var(--void)",
              padding: "2rem 1.75rem",
              display: "flex",
              gap: "1.25rem",
              alignItems: "flex-start",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: `opacity 600ms ${tool.delay}ms ease, transform 600ms ${tool.delay}ms ease`,
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(13, 11, 20, 0.8)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--void)";
            }}
          >
            {/* Sigil */}
            <span
              style={{
                fontSize: "1.4rem",
                color: "#d4a843",
                lineHeight: 1,
                flexShrink: 0,
                marginTop: "0.1rem",
                textShadow: "0 0 12px rgba(212, 168, 67, 0.4)",
              }}
            >
              {tool.sigil}
            </span>

            {/* Content */}
            <div>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: "#f0ece0",
                  letterSpacing: "0.03em",
                  marginBottom: "0.35rem",
                }}
              >
                {tool.name}
              </h3>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.9rem",
                  fontStyle: "italic",
                  color: "rgba(122, 112, 96, 0.9)",
                  lineHeight: 1.6,
                }}
              >
                {tool.line}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
