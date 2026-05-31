/* ============================================================
   INNER WAKE — HeroSection
   Void Luminism design system.

   Full-bleed orb: the video fills the entire hero viewport as
   a background. No circle crop. The orb bleeds edge-to-edge,
   text floats over it. State PNGs cross-fade as full-bleed
   background images on selection.

   Voice doctrine: state descriptions are used verbatim. Never soften.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ORB_STATES, ORB_VIDEOS, MASTER_MARK, type OrbState } from "@/lib/states";

export default function HeroSection() {
  const [activeState, setActiveState] = useState<OrbState | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleStateSelect = (state: OrbState) => {
    if (transitioning) return;
    if (activeState?.id === state.id) {
      setTransitioning(true);
      setTimeout(() => {
        setActiveState(null);
        setHasInteracted(false);
        setTransitioning(false);
      }, 400);
      return;
    }
    setTransitioning(true);
    setHasInteracted(true);
    setTimeout(() => {
      setActiveState(state);
      setTransitioning(false);
    }, 400);
  };

  const scrollToNext = () => {
    document.getElementById("problem")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* ─── FULL-BLEED VIDEO BACKGROUND ────────────────────── */}
      {/* The video is the hero. It fills the entire section. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        {/* Base video — always playing */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
            opacity: activeState ? 0 : 1,
            transition: "opacity 600ms ease",
          }}
        >
          <source src={ORB_VIDEOS.breathe} type="video/mp4" />
        </video>

        {/* State-specific PNG backgrounds — cross-fade in on selection */}
        {ORB_STATES.map((state) => (
          <div
            key={state.id}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${state.orbImage})`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center center",
              opacity: activeState?.id === state.id && !transitioning ? 1 : 0,
              transition: "opacity 600ms ease",
            }}
          />
        ))}

        {/* Radial vignette — pulls focus to center, darkens edges */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, rgba(5,4,10,0.55) 70%, rgba(5,4,10,0.92) 100%)",
            zIndex: 1,
          }}
        />

        {/* Bottom fade — blends into the next section */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "30%",
            background: "linear-gradient(to bottom, transparent, rgba(5,4,10,0.98))",
            zIndex: 2,
          }}
        />

        {/* Top fade — blends into nav */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "20%",
            background: "linear-gradient(to top, transparent, rgba(5,4,10,0.7))",
            zIndex: 2,
          }}
        />
      </div>

      {/* ─── CONTENT — floats over the full-bleed video ─────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
          paddingTop: "100px",
          paddingBottom: "120px",
          width: "100%",
        }}
      >
        {/* Pre-flight label */}
        <p
          className="font-label"
          style={{
            color: "rgba(212, 168, 67, 0.65)",
            letterSpacing: "0.25em",
            fontSize: "0.62rem",
            marginBottom: "3rem",
            animation: "fadeUp 1.2s ease both",
            animationDelay: "0.2s",
          }}
        >
          SOMETHING IS ASKING TO BE FELT.
        </p>

        {/* State tagline — shows below the orb area */}
        <div
          style={{
            height: "1.4rem",
            marginBottom: "1.5rem",
            animation: "fadeUp 1.2s ease both",
            animationDelay: "0.4s",
          }}
        >
          {activeState && (
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "0.9rem",
                fontStyle: "italic",
                color: "rgba(240, 236, 224, 0.65)",
                letterSpacing: "0.08em",
                opacity: transitioning ? 0 : 1,
                transition: "opacity 400ms ease",
              }}
            >
              {activeState.tagline}
            </p>
          )}
          {!activeState && (
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "0.9rem",
                fontStyle: "italic",
                color: "rgba(240, 236, 224, 0.35)",
                letterSpacing: "0.08em",
              }}
            >
              How does your current feel?
            </p>
          )}
        </div>

        {/* Wordmark */}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            fontWeight: 600,
            color: "#f0ece0",
            letterSpacing: "-0.01em",
            lineHeight: 1,
            margin: 0,
            animation: "fadeUp 1.4s ease both",
            animationDelay: "0.5s",
          }}
        >
          Inner Wake.
        </h1>

        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
            fontStyle: "italic",
            fontWeight: 300,
            color: "rgba(240, 236, 224, 0.5)",
            letterSpacing: "0.06em",
            marginTop: "0.75rem",
            marginBottom: "2.5rem",
            animation: "fadeUp 1.4s ease both",
            animationDelay: "0.7s",
          }}
        >
          Wake the inner current.
        </p>

        {/* State description — shows when state is active */}
        <div
          style={{
            minHeight: "2.5rem",
            marginBottom: "2rem",
            maxWidth: 480,
            padding: "0 1rem",
          }}
        >
          {activeState && !transitioning && (
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "1rem",
                fontStyle: "italic",
                color: "rgba(240, 236, 224, 0.6)",
                letterSpacing: "0.04em",
                lineHeight: 1.7,
                opacity: transitioning ? 0 : 1,
                transition: "opacity 400ms ease",
              }}
            >
              {activeState.description}
            </p>
          )}
        </div>

        {/* State picker pills */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "2.5rem",
            animation: "fadeUp 1.4s ease both",
            animationDelay: "0.9s",
          }}
        >
          {ORB_STATES.map((state) => (
            <button
              key={state.id}
              onClick={() => handleStateSelect(state)}
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "0.78rem",
                letterSpacing: "0.12em",
                padding: "0.45rem 1.1rem",
                border: `1px solid ${activeState?.id === state.id ? "rgba(212, 168, 67, 0.7)" : "rgba(240, 236, 224, 0.15)"}`,
                borderRadius: "2px",
                background: activeState?.id === state.id
                  ? "rgba(212, 168, 67, 0.12)"
                  : "rgba(5, 4, 10, 0.4)",
                color: activeState?.id === state.id
                  ? "rgba(212, 168, 67, 0.95)"
                  : "rgba(240, 236, 224, 0.55)",
                cursor: "pointer",
                transition: "all 300ms ease",
                backdropFilter: "blur(8px)",
              }}
            >
              {state.sigil} {state.label}
            </button>
          ))}
        </div>

        {/* Primary CTA */}
        <a
          href="https://innerwake.live"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{
            animation: "fadeUp 1.4s ease both",
            animationDelay: "1.1s",
            display: "inline-block",
          }}
        >
          BEGIN YOUR PRACTICE — $99 FOR LIFE
        </a>

        <p
          className="font-label"
          style={{
            color: "rgba(240, 236, 224, 0.2)",
            letterSpacing: "0.2em",
            fontSize: "0.58rem",
            marginTop: "1.2rem",
            animation: "fadeUp 1.4s ease both",
            animationDelay: "1.3s",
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
          zIndex: 10,
        }}
      >
        <span>DESCEND</span>
        <svg width="1" height="28" viewBox="0 0 1 28" fill="none" aria-hidden="true">
          <line x1="0.5" y1="0" x2="0.5" y2="28" stroke="rgba(240,236,224,0.15)" strokeWidth="1" />
        </svg>
      </button>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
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
