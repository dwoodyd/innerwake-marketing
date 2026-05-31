/* ============================================================
   INNER WAKE — ProblemSection
   Void Luminism: The problem felt, not stated.
   Five energy state orb images animate in sequence.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ORB_STATES } from "@/lib/states";

const STATES = ORB_STATES.map((s, i) => ({
  orbImage: s.orbImage,
  orbVideo: s.orbVideo,
  label: s.label,
  tagline: s.tagline,
  delay: i * 200,
}));

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [sigilsVisible, setSigilsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setSigilsVisible(true), 600);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 1,
        padding: "5rem 2rem",
        textAlign: "center",
      }}
    >
      {/* Hairline divider */}
      <div className="hairline" style={{ marginBottom: "3rem" }} />

      {/* Poetry block */}
      <div
        style={{
          maxWidth: 560,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 1000ms cubic-bezier(0.23, 1, 0.32, 1), transform 1000ms cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        {[
          "Most days, the thing you actually feel",
          "goes unnamed.",
          "",
          "You wake. You begin. You push through.",
          "And underneath, a current you don't have",
          "words for.",
        ].map((line, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
              fontWeight: line === "" ? 400 : 400,
              fontStyle: "italic",
              color: line === "" ? "transparent" : "rgba(240, 236, 224, 0.95)",
              lineHeight: line === "" ? "0.8" : "1.8",
              marginBottom: line === "" ? "1.2rem" : "0",
              letterSpacing: "0.02em",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: `opacity 800ms ${i * 100}ms ease, transform 800ms ${i * 100}ms ease`,
              textShadow: "0 1px 20px rgba(5,4,10,0.8)",
            }}
          >
            {line || "\u00A0"}
          </p>
        ))}
      </div>

      {/* Five state orb images with labels and one-liners */}
      <div
        style={{
          display: "flex",
          gap: "clamp(1.5rem, 4vw, 3rem)",
          margin: "4rem 0",
          alignItems: "flex-start",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {STATES.map((state, i) => (
          <div
            key={state.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.75rem",
              opacity: sigilsVisible ? 1 : 0,
              transform: sigilsVisible ? "scale(1)" : "scale(0.8)",
              transition: `opacity 600ms ${state.delay}ms cubic-bezier(0.23, 1, 0.32, 1), transform 600ms ${state.delay}ms cubic-bezier(0.23, 1, 0.32, 1)`,
            }}
          >
            {/* Living Orb motion video for this state */}
            <video
              src={state.orbVideo}
              autoPlay
              loop
              muted
              playsInline
              poster={state.orbImage}
              style={{
                width: "clamp(64px, 10vw, 88px)",
                height: "clamp(64px, 10vw, 88px)",
                objectFit: "contain",
                mixBlendMode: "screen",
                filter: "drop-shadow(0 0 14px rgba(212, 168, 67, 0.35))",
                borderRadius: "50%",
              }}
            />
            <span
              className="font-label"
              style={{
                color: "rgba(200, 185, 155, 0.9)",
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
              }}
            >
              {state.label}
            </span>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "0.875rem",
                color: "rgba(212, 168, 67, 0.8)",
                letterSpacing: "0.02em",
                maxWidth: "90px",
                textAlign: "center",
                lineHeight: 1.4,
              }}
            >
              {state.tagline}
            </span>
          </div>
        ))}
      </div>

      {/* Resolution */}
      <div
        style={{
          maxWidth: 520,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 1000ms 800ms ease, transform 1000ms 800ms ease",
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            fontStyle: "italic",
            color: "rgba(240, 236, 224, 0.85)",
            lineHeight: 1.8,
            letterSpacing: "0.02em",
          }}
        >
          Inner Wake is the practice of giving that
          <br />
          current language — and then a way through.
        </p>
      </div>

      <div className="hairline" style={{ marginTop: "3rem" }} />
    </section>
  );
}
