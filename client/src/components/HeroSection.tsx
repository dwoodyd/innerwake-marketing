/* ============================================================
   INNER WAKE — Hero Section
   Void Luminism design system.

   The Living Orb is the centrepiece:
   - Default: looping video (breathe-dark.mp4) fills the orb container
   - On state selection: cross-fades to the state-specific PNG
   - Tagline below the orb updates to the canonical tagline (verbatim)
   - State pills use the locked label strings
   - No canvas drawing — the real orb assets do the work
   Voice doctrine: state descriptions are used verbatim. Never soften.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ORB_STATES, ORB_VIDEOS, MASTER_MARK, type OrbState } from "@/lib/states";

export default function HeroSection() {
  const [activeState, setActiveState] = useState<OrbState | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [orbScale, setOrbScale] = useState(1);

  // Scroll-driven orb scale
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const scale = Math.max(0.65, 1 - scrollY * 0.00035);
      setOrbScale(scale);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleStateSelect = (state: OrbState) => {
    if (transitioning) return;
    if (activeState?.id === state.id) {
      // Deselect
      setTransitioning(true);
      setTimeout(() => {
        setActiveState(null);
        setHasInteracted(false);
        setTransitioning(false);
      }, 300);
      return;
    }
    setTransitioning(true);
    setHasInteracted(true);
    setTimeout(() => {
      setActiveState(state);
      setTransitioning(false);
    }, 300);
  };

  const scrollToNext = () => {
    document.getElementById("problem")?.scrollIntoView({ behavior: "smooth" });
  };

  const currentState = activeState;

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 1,
        paddingTop: "80px",
        paddingBottom: "80px",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Ambient state glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -55%)",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${currentState?.glowColor ?? "rgba(212, 168, 67, 0.08)"} 0%, transparent 70%)`,
          transition: "background 1200ms ease",
          pointerEvents: "none",
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Pre-flight label */}
      <p
        className="font-label"
        style={{
          color: "rgba(212, 168, 67, 0.65)",
          letterSpacing: "0.25em",
          fontSize: "0.62rem",
          marginBottom: "2.5rem",
          opacity: hasInteracted ? 0 : 1,
          transition: "opacity 600ms ease",
          position: "relative",
          zIndex: 2,
        }}
      >
        SOMETHING IS ASKING TO BE FELT.
      </p>

      {/* ─── THE LIVING ORB ─────────────────────────────────── */}
      {/* Outer wrapper handles scale; inner circle clips the video to a perfect orb */}
      <div
        style={{
          position: "relative",
          width: "clamp(240px, 36vw, 460px)",
          height: "clamp(240px, 36vw, 460px)",
          transform: `scale(${orbScale})`,
          transition: "transform 120ms linear",
          zIndex: 2,
          flexShrink: 0,
          overflow: "visible",
          background: "transparent",
        }}
      >
        {/* Circle clip layer — clips video to orb shape, eliminating dark corners */}
        <div
          style={{
            position: "absolute",
            inset: "8%",
            borderRadius: "50%",
            overflow: "hidden",
            zIndex: 1,
          }}
        >
          {/* Video loop — visible when no state is selected */}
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
              opacity: transitioning ? 0 : (currentState ? 0 : 1),
              transition: "opacity 400ms ease",
            }}
            aria-hidden="true"
          >
            <source src={ORB_VIDEOS.hero} type="video/mp4" />
          </video>

          {/* Master mark — always subtly present as base */}
          <img
            src={MASTER_MARK}
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-10%",
              width: "120%",
              height: "120%",
              objectFit: "cover",
              opacity: currentState ? 0 : 0.06,
              transition: "opacity 600ms ease",
            }}
          />

          {/* State-specific PNG — cross-fades in on selection */}
          {ORB_STATES.map((state) => (
            <img
              key={state.id}
              src={state.orbImage}
              alt={`${state.label} state orb`}
              style={{
                position: "absolute",
                inset: "-10%",
                width: "120%",
                height: "120%",
                objectFit: "cover",
                opacity: transitioning ? 0 : (currentState?.id === state.id ? 1 : 0),
                transition: "opacity 500ms ease",
                pointerEvents: "none",
              }}
            />
          ))}
        </div>

        {/* State sigil — floats below orb, outside the clip */}
        <div
          style={{
            position: "absolute",
            bottom: "-2.5rem",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "1.25rem",
            color: "rgba(212, 168, 67, 0.75)",
            textShadow: "0 0 20px rgba(212, 168, 67, 0.5)",
            opacity: currentState && !transitioning ? 1 : 0,
            transition: "opacity 400ms ease",
          }}
          aria-hidden="true"
        >
          {currentState?.sigil}
        </div>
      </div>

      {/* ─── STATE TAGLINE ──────────────────────────────────── */}
      <div
        style={{
          marginTop: "3.5rem",
          minHeight: "2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <p
          key={currentState?.id ?? "default"}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(0.95rem, 2vw, 1.2rem)",
            color: currentState
              ? "rgba(240, 236, 224, 0.75)"
              : "rgba(240, 236, 224, 0.35)",
            letterSpacing: "0.02em",
            animation: currentState ? "fadeUp 500ms cubic-bezier(0.23, 1, 0.32, 1) forwards" : "none",
          }}
        >
          {currentState?.tagline ?? "How does your current feel?"}
        </p>
      </div>

      {/* ─── WORDMARK ───────────────────────────────────────── */}
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: 300,
          fontSize: "clamp(3.5rem, 9vw, 7rem)",
          letterSpacing: "-0.02em",
          color: "#f0ece0",
          lineHeight: 1,
          marginTop: "1.25rem",
          marginBottom: "0.25rem",
          position: "relative",
          zIndex: 2,
          opacity: hasInteracted ? 0.55 : 1,
          transition: "opacity 700ms ease",
        }}
      >
        Inner Wake.
      </h1>

      {/* ─── DESCRIPTION / SUBTITLE ─────────────────────────── */}
      <div
        style={{
          minHeight: "2.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
          position: "relative",
          zIndex: 2,
        }}
      >
        <p
          key={currentState?.description ?? "sub"}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(0.85rem, 1.6vw, 1.05rem)",
            color: currentState
              ? "rgba(212, 168, 67, 0.9)"
              : "rgba(240, 236, 224, 0.35)",
            letterSpacing: "0.04em",
            textAlign: "center",
            animation: currentState ? "fadeUp 600ms 80ms cubic-bezier(0.23, 1, 0.32, 1) both" : "none",
          }}
        >
          {currentState?.description ?? "Wake the inner current."}
        </p>
      </div>

      {/* ─── STATE PICKER ───────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          gap: "0.4rem",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "2.5rem",
          position: "relative",
          zIndex: 2,
        }}
        role="group"
        aria-label="Select your current state"
      >
        {ORB_STATES.map((state) => {
          const isActive = activeState?.id === state.id;
          return (
            <button
              key={state.id}
              onClick={() => handleStateSelect(state)}
              aria-pressed={isActive}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.45rem 0.9rem",
                border: `1px solid ${isActive ? "rgba(212, 168, 67, 0.65)" : "rgba(240, 236, 224, 0.1)"}`,
                borderRadius: "2px",
                background: isActive
                  ? "rgba(212, 168, 67, 0.1)"
                  : "rgba(5, 4, 10, 0.5)",
                color: isActive ? "#d4a843" : "rgba(240, 236, 224, 0.45)",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "0.82rem",
                letterSpacing: "0.06em",
                cursor: "pointer",
                transition: "all 220ms ease",
                backdropFilter: "blur(4px)",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.borderColor = "rgba(212, 168, 67, 0.3)";
                  el.style.color = "rgba(240, 236, 224, 0.75)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.borderColor = "rgba(240, 236, 224, 0.1)";
                  el.style.color = "rgba(240, 236, 224, 0.45)";
                }
              }}
            >
              <span style={{ fontSize: "0.7rem", opacity: 0.75 }}>{state.sigil}</span>
              {state.label}
            </button>
          );
        })}
      </div>

      {/* ─── PRIMARY CTA ────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.75rem",
          position: "relative",
          zIndex: 2,
        }}
      >
        <a
          href="https://innerwake.live"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "1rem 2.5rem",
            background: "rgba(212, 168, 67, 0.12)",
            border: "1px solid rgba(212, 168, 67, 0.55)",
            color: "#d4a843",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "0.78rem",
            letterSpacing: "0.2em",
            textDecoration: "none",
            textTransform: "uppercase",
            transition: "all 300ms ease",
            backdropFilter: "blur(8px)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = "rgba(212, 168, 67, 0.22)";
            el.style.boxShadow = "0 0 40px rgba(212, 168, 67, 0.18)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = "rgba(212, 168, 67, 0.12)";
            el.style.boxShadow = "none";
          }}
        >
          Begin your practice — $99 for life
        </a>
        <p
          className="font-label"
          style={{
            color: "rgba(240, 236, 224, 0.25)",
            fontSize: "0.58rem",
            letterSpacing: "0.2em",
          }}
        >
          NO SUBSCRIPTIONS · NO STREAKS · NO NOISE
        </p>
      </div>

      {/* ─── SCROLL INDICATOR ───────────────────────────────── */}
      <button
        onClick={scrollToNext}
        aria-label="Scroll down"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          background: "none",
          border: "none",
          color: "rgba(240, 236, 224, 0.2)",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "0.58rem",
          letterSpacing: "0.3em",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          animation: "breatheDown 3s ease-in-out infinite",
          zIndex: 2,
        }}
      >
        <span>DESCEND</span>
        <svg width="1" height="28" viewBox="0 0 1 28" fill="none" aria-hidden="true">
          <line x1="0.5" y1="0" x2="0.5" y2="28" stroke="rgba(240,236,224,0.15)" strokeWidth="1" />
        </svg>
      </button>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes breatheDown {
          0%, 100% { opacity: 0.2; transform: translateX(-50%) translateY(0); }
          50% { opacity: 0.45; transform: translateX(-50%) translateY(5px); }
        }
      `}</style>
    </section>
  );
}
