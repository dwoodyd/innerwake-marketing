/* ============================================================
   INNER WAKE — DailyPracticeSection
   Void Luminism: The daily layer. Not a toolbox — a living rhythm.
   Features: Daily Rituals (Morning / Evening), Today's Flow,
   state-matched soundscapes, and the Living Orb as companion.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ORB_VIDEOS, ORB_POSTER, ORB_STATES } from "@/lib/states";
import { goToAppAuth } from "@/lib/appAuth";
import MemberSignInLink from "@/components/MemberSignInLink";

const RITUALS = [
  {
    time: "Morning",
    name: "Morning Awakening",
    description: "Set your state before the day sets it for you. Name where you are, choose your current, and let the orb hold the opening.",
    sigil: "◌",
    delay: 0,
  },
  {
    time: "Evening",
    name: "Evening Settling",
    description: "Close the loop. What moved today? What's still moving? A short ritual to release the day without bypassing it.",
    sigil: "◍",
    delay: 120,
  },
];

const FLOW_FEATURES = [
  { icon: "◎", label: "Today's Flow", desc: "Your state-aware daily tracker — what's alive, what's needed." },
  { icon: "♪", label: "Soundscapes", desc: "State-matched audio environments. Tight gets grounding tones. Flowing gets open space." },
  { icon: "✦", label: "Living Orb", desc: "Your orb shifts with your state. Five variants, alive in the app every day." },
];

export default function DailyPracticeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbVideoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeState, setActiveState] = useState(0);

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

  // Cycle through orb states every 3s when visible
  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setActiveState((s) => (s + 1) % ORB_STATES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [visible]);

  const currentOrb = ORB_STATES[activeState];

  return (
    <section
      ref={sectionRef}
      id="daily-practice"
      style={{
        position: "relative",
        zIndex: 1,
        padding: "5rem 2rem",
        overflow: "hidden",
      }}
    >
      {/* Subtle background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(212, 168, 67, 0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="hairline" style={{ marginBottom: "5rem" }} />

      {/* Section header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "3.5rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 800ms ease, transform 800ms ease",
        }}
      >
        <p className="font-label" style={{ color: "rgba(212, 168, 67, 0.6)", marginBottom: "1rem" }}>
          The Daily Layer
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
            marginBottom: "1rem",
          }}
        >
          A practice that lives with you.
        </h2>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            fontStyle: "italic",
            color: "rgba(240, 236, 224, 0.55)",
            maxWidth: "52ch",
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Not a toolbox you open once. A rhythm you return to — morning and evening, day after day.
        </p>
      </div>

      {/* Main layout: Rituals left, Living Orb center, Flow features right */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          gap: "3rem",
          alignItems: "center",
        }}
        className="daily-layout"
      >
        {/* Left — Daily Rituals */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {RITUALS.map((ritual) => (
            <div
              key={ritual.name}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(-24px)",
                transition: `opacity 700ms ${ritual.delay + 200}ms ease, transform 700ms ${ritual.delay + 200}ms ease`,
                borderLeft: "1px solid rgba(212, 168, 67, 0.2)",
                paddingLeft: "1.5rem",
              }}
            >
              <p
                className="font-label"
                style={{
                  color: "rgba(212, 168, 67, 0.55)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  marginBottom: "0.5rem",
                }}
              >
                {ritual.time.toUpperCase()}
              </p>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.3rem",
                  fontWeight: 500,
                  color: "rgba(240, 236, 224, 0.92)",
                  marginBottom: "0.6rem",
                  letterSpacing: "0.02em",
                }}
              >
                {ritual.name}
              </h3>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "0.95rem",
                  color: "rgba(200, 185, 155, 0.75)",
                  lineHeight: 1.7,
                }}
              >
                {ritual.description}
              </p>
            </div>
          ))}
        </div>

        {/* Center — Living Orb */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1)" : "scale(0.92)",
            transition: "opacity 900ms 300ms ease, transform 900ms 300ms ease",
          }}
        >
          {/* Orb video */}
          <div
            style={{
              position: "relative",
              width: 180,
              height: 180,
              borderRadius: "50%",
              overflow: "hidden",
              boxShadow: `0 0 60px ${currentOrb.glowColor}, 0 0 120px rgba(212, 168, 67, 0.08)`,
              transition: "box-shadow 1200ms ease",
            }}
          >
            <video
              key={currentOrb.orbVideo}
              autoPlay
              muted
              loop
              playsInline
              poster={ORB_POSTER}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                mixBlendMode: "screen",
              }}
            >
              <source src={currentOrb.orbVideo} type="video/mp4" />
            </video>
            {/* Dark base behind blend */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(5, 4, 10, 0.6)",
                borderRadius: "50%",
                zIndex: -1,
              }}
            />
          </div>

          {/* State label */}
          <div style={{ textAlign: "center" }}>
            <p
              className="font-label"
              style={{
                color: "rgba(212, 168, 67, 0.6)",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                marginBottom: "0.25rem",
              }}
            >
              LIVING ORB
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: "0.9rem",
                color: "rgba(240, 236, 224, 0.5)",
                transition: "color 600ms ease",
              }}
            >
              {currentOrb.label} state
            </p>
          </div>

          {/* State dots */}
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {ORB_STATES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActiveState(i)}
                aria-label={s.label}
                style={{
                  width: i === activeState ? 20 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: i === activeState ? "rgba(212, 168, 67, 0.8)" : "rgba(212, 168, 67, 0.2)",
                  border: "none",
                  cursor: "pointer",
                  transition: "width 300ms ease, background 300ms ease",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* Right — Today's Flow + Soundscapes */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {FLOW_FEATURES.map((feat, i) => (
            <div
              key={feat.label}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(24px)",
                transition: `opacity 700ms ${i * 120 + 200}ms ease, transform 700ms ${i * 120 + 200}ms ease`,
                borderRight: "1px solid rgba(212, 168, 67, 0.2)",
                paddingRight: "1.5rem",
                textAlign: "right",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: "0.6rem",
                  marginBottom: "0.5rem",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.15rem",
                    fontWeight: 500,
                    color: "rgba(240, 236, 224, 0.92)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {feat.label}
                </h3>
                <span
                  style={{
                    fontSize: "1.1rem",
                    color: "#d4a843",
                    textShadow: "0 0 10px rgba(212, 168, 67, 0.4)",
                  }}
                >
                  {feat.icon}
                </span>
              </div>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "0.95rem",
                  color: "rgba(200, 185, 155, 0.75)",
                  lineHeight: 1.7,
                }}
              >
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          textAlign: "center",
          marginTop: "3.5rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 700ms 600ms ease, transform 700ms 600ms ease",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.85rem" }}>
          <button
            onClick={() => goToAppAuth({ content: "daily_begin" })}
            className="btn-gold"
            style={{ border: "none", cursor: "pointer" }}
          >
            Start the daily practice →
          </button>
          <MemberSignInLink content="daily_signin" />
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .daily-layout {
            grid-template-columns: 1fr !important;
            text-align: center !important;
          }
          .daily-layout > div:first-child > div {
            border-left: none !important;
            padding-left: 0 !important;
            border-bottom: 1px solid rgba(212, 168, 67, 0.15);
            padding-bottom: 1.25rem;
          }
          .daily-layout > div:last-child > div {
            border-right: none !important;
            padding-right: 0 !important;
            text-align: center !important;
          }
          .daily-layout > div:last-child > div > div {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
}
