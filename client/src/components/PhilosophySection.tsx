/* ============================================================
   INNER WAKE — PhilosophySection
   Void Luminism: Full-screen. A real moving orb video breathes
   beneath the text. Emotional anchor of the entire site.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ORB_VIDEOS } from "@/lib/states";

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
      {/* Moving orb video — clipped to circle, dim behind text */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "clamp(320px, 55vw, 600px)",
          height: "clamp(320px, 55vw, 600px)",
          borderRadius: "50%",
          overflow: "hidden",
          opacity: 0.22,
          pointerEvents: "none",
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: "-10%",
            width: "120%",
            height: "120%",
            objectFit: "cover",
          }}
        >
          {/* Use the breathe video — slow, meditative */}
          <source src={ORB_VIDEOS.breathe} type="video/mp4" />
          <source src={ORB_VIDEOS.hero} type="video/mp4" />
        </video>
      </div>

      {/* Ambient radial glow behind the orb */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212, 168, 67, 0.06) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
        aria-hidden="true"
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
