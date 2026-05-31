/* ============================================================
   INNER WAKE — PhilosophySection
   Void Luminism: Full-bleed orb video fills the entire section.
   The video is the background. Text floats over it.
   No circle crop. No contained element.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ORB_VIDEOS, ORB_POSTER } from "@/lib/states";

const LINES = [
  "No one figures this out once",
  "and stays figured out.",
  "",
  "The work isn't",
  "getting somewhere.",
  "",
  "The work is",
  "the returning.",
];

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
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
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        textAlign: "center",
        zIndex: 1,
      }}
    >
      {/* ─── FULL-BLEED VIDEO BACKGROUND ────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        {/* The orb fills the entire section.
            Reduced-motion: swap video for static poster per WCAG.
            poster= ensures instant visibility before video loads.
            playsinline: required for iOS Safari autoplay. */}
        {isReducedMotion ? (
          <img
            src={ORB_POSTER}
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center center",
              opacity: visible ? 0.45 : 0,
              transition: "opacity 2000ms ease",
              maxWidth: "100vw",
            }}
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={ORB_POSTER}
            preload="metadata"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center center",
              opacity: visible ? 0.45 : 0,
              transition: "opacity 2000ms ease",
              maxWidth: "100vw",
            }}
          >
            <source src={ORB_VIDEOS.hero} type="video/mp4" />
            <source src={ORB_VIDEOS.breathe} type="video/mp4" />
          </video>
        )}

        {/* Radial vignette — darkens edges AND adds a soft center scrim so text is always readable */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(5,4,10,0.42) 0%, rgba(5,4,10,0.2) 35%, rgba(5,4,10,0.65) 70%, rgba(5,4,10,0.97) 100%)",
            zIndex: 1,
          }}
        />

        {/* Top and bottom fades */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "25%",
            background: "linear-gradient(to top, transparent, rgba(5,4,10,0.9))",
            zIndex: 2,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "25%",
            background: "linear-gradient(to bottom, transparent, rgba(5,4,10,0.9))",
            zIndex: 2,
          }}
        />
      </div>

      {/* ─── TEXT CONTENT ───────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 640,
          padding: "8rem 2rem",
          background: "radial-gradient(ellipse 90% 80% at 50% 50%, rgba(5,4,10,0.55) 0%, transparent 100%)",
        }}
      >
        {LINES.map((line, i) => {
          if (line === "") {
            return <div key={i} style={{ height: "1.5rem" }} />;
          }

          const isStrong = line === "No one figures this out once" || line === "The work is";
          const delay = i * 120;

          return (
            <p
              key={i}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isStrong
                  ? "clamp(2rem, 5.5vw, 3.5rem)"
                  : "clamp(1.1rem, 3vw, 1.6rem)",
                fontWeight: isStrong ? 600 : 300,
                fontStyle: isStrong ? "normal" : "italic",
                color: isStrong ? "#f0ece0" : "rgba(240, 236, 224, 0.92)",
                letterSpacing: isStrong ? "0.04em" : "0.02em",
                lineHeight: 1.4,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 900ms ${delay}ms cubic-bezier(0.23, 1, 0.32, 1), transform 900ms ${delay}ms cubic-bezier(0.23, 1, 0.32, 1)`,
                textShadow: isStrong ? "0 2px 40px rgba(5,4,10,0.98), 0 0 60px rgba(5,4,10,0.8)" : "0 1px 28px rgba(5,4,10,0.98), 0 0 40px rgba(5,4,10,0.9)",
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
