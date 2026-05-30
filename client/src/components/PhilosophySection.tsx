/* ============================================================
   INNER WAKE — PhilosophySection
   Void Luminism: Full-screen. The orb breathes beneath the text.
   Emotional anchor of the entire site.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import BreathingOrb from "./BreathingOrb";

const LINES = [
  "You are not broken.",
  "",
  "You are not behind.",
  "",
  "You are simply a human being,",
  "being human.",
  "",
  "Sometimes the next clear thought",
  "is only one breath away.",
];

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 1,
        padding: "8rem 2rem",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Background orb — large, dim, centered */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.25,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <BreathingOrb size={500} interactive={false} />
      </div>

      {/* Sacred geometry background */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(600px, 80vw)",
          height: "min(600px, 80vw)",
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663270045694/m6ucoStMfK5yAUfDvgGRW7/innerwake-sacred-geometry-CfGsj4QwkE2x2Y26sBtfXm.webp)`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          opacity: 0.04,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Text content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 600 }}>
        {LINES.map((line, i) => {
          if (line === "") {
            return <div key={i} style={{ height: "1.5rem" }} />;
          }

          const isStrong = line === "You are not broken." || line === "You are not behind.";
          const delay = i * 120;

          return (
            <p
              key={i}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isStrong
                  ? "clamp(1.8rem, 5vw, 3rem)"
                  : "clamp(1.1rem, 3vw, 1.6rem)",
                fontWeight: isStrong ? 600 : 300,
                fontStyle: isStrong ? "normal" : "italic",
                color: isStrong ? "#f0ece0" : "rgba(240, 236, 224, 0.75)",
                letterSpacing: isStrong ? "0.04em" : "0.02em",
                lineHeight: 1.4,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 900ms ${delay}ms cubic-bezier(0.23, 1, 0.32, 1), transform 900ms ${delay}ms cubic-bezier(0.23, 1, 0.32, 1)`,
              }}
            >
              {line}
            </p>
          );
        })}
      </div>
    </section>
  );
}
