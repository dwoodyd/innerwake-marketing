/* ============================================================
   INNER WAKE — HeroSection
   Void Luminism design system.

   Full-bleed orb: the video fills the entire hero viewport as
   a background. No circle crop. The orb bleeds edge-to-edge,
   text floats over it. State PNGs cross-fade as full-bleed
   background images on selection.

   Cursor interaction: a radial halo overlay tracks cursor
   proximity to the center. Within 200px → full warm response
   (halo expands, color warms). 200–500px → partial falloff.
   Beyond 500px → resting state. 400–600ms ease. Reduced-motion
   respected.

   Voice doctrine: state descriptions are used verbatim. Never soften.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ORB_STATES, ORB_VIDEOS, MASTER_MARK, ORB_POSTER, type OrbState } from "@/lib/states";
import { goToAppAuth } from "@/lib/appAuth";
import MemberSignInLink from "@/components/MemberSignInLink";

export default function HeroSection() {
  const [activeState, setActiveState] = useState<OrbState | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  // Cursor halo state: 0 = resting, 1 = full response
  const [cursorInfluence, setCursorInfluence] = useState(0);
  const prefersReducedMotion = useRef(
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  // Track reduced-motion reactively (user may change OS setting mid-session)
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

  // Cursor-response interaction
  useEffect(() => {
    if (prefersReducedMotion.current) return;
    const section = sectionRef.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Full response within 200px, falloff to 500px, zero beyond
      const influence = dist <= 200
        ? 1
        : dist <= 500
        ? 1 - (dist - 200) / 300
        : 0;

      setCursorInfluence(influence);
    };

    const handleMouseLeave = () => setCursorInfluence(0);

    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    section.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleStateSelect = (state: OrbState) => {
    if (transitioning) return;
    if (activeState?.id === state.id) {
      setTransitioning(true);
      setTimeout(() => {
        setActiveState(null);
        setTransitioning(false);
      }, 400);
      return;
    }
    setTransitioning(true);
    setTimeout(() => {
      setActiveState(state);
      setTransitioning(false);
    }, 400);
  };

  const scrollToNext = () => {
    document.getElementById("problem")?.scrollIntoView({ behavior: "smooth" });
  };

  // Halo visual values derived from cursorInfluence
  const haloOpacity = 0.04 + cursorInfluence * 0.18;
  const haloScale = 1 + cursorInfluence * 0.12;
  // Warm color shift: resting = neutral gold, active = warm amber
  const haloHue = Math.round(45 + cursorInfluence * 15); // 45° (gold) → 60° (warm amber)

  return (
    <section
      ref={sectionRef}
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
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        {/* Base orb — video when motion is OK, static poster when reduced-motion is set.
            WCAG: prefers-reduced-motion: reduce → swap video for still image.
            poster= ensures the orb is visible instantly before video loads.
            playsinline prevents iOS Safari from showing a video player UI.
            loading="lazy" defers network cost until hero is in view. */}
        {isReducedMotion ? (
          // Static poster frame — orb at peak-breath state, no animation
          <img
            src={ORB_POSTER}
            alt=""
            aria-hidden="true"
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
              objectFit: "cover",
              objectPosition: "center center",
              opacity: activeState ? 0 : 1,
              transition: "opacity 600ms ease",
            }}
          >
            <source src={ORB_VIDEOS.breathe} type="video/mp4" />
          </video>
        )}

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

        {/* ─── CURSOR-RESPONSE HALO OVERLAY ───────────────── */}
        {/* A radial warm-amber bloom that expands and brightens
            as the cursor approaches the orb center.
            Transition: 400–600ms ease per spec. */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 60% 60% at 50% 50%,
              hsla(${haloHue}, 85%, 60%, ${haloOpacity}) 0%,
              hsla(${haloHue}, 70%, 45%, ${haloOpacity * 0.4}) 40%,
              transparent 70%)`,
            transform: `scale(${haloScale})`,
            transformOrigin: "center center",
            transition: "background 500ms cubic-bezier(0.23,1,0.32,1), transform 500ms cubic-bezier(0.23,1,0.32,1)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* Radial vignette — pulls focus to center, darkens edges */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, rgba(5,4,10,0.55) 70%, rgba(5,4,10,0.92) 100%)",
            zIndex: 2,
          }}
        />

        {/* Text-area scrim — a soft dark ellipse centered on the text stack
            so the wordmark always reads against a controlled dark field */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 55% 45% at 50% 52%, rgba(5,4,10,0.55) 0%, transparent 100%)",
            zIndex: 3,
            pointerEvents: "none",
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
            zIndex: 3,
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
            zIndex: 3,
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
            color: "rgba(212, 168, 67, 0.85)",
            letterSpacing: "0.25em",
            fontSize: "0.75rem",
            marginBottom: "3rem",
            animation: "fadeUp 1.2s ease both",
            animationDelay: "0.2s",
            textShadow: "0 1px 20px rgba(5,4,10,0.9)",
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
                fontSize: "1.05rem",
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
                fontSize: "1.05rem",
                fontStyle: "italic",
                color: "rgba(240, 236, 224, 0.65)",
                letterSpacing: "0.08em",
                textShadow: "0 1px 16px rgba(5,4,10,0.9)",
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
            textShadow: "0 2px 40px rgba(5,4,10,0.95), 0 0 80px rgba(5,4,10,0.7)",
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
            color: "rgba(240, 236, 224, 0.8)",
            letterSpacing: "0.06em",
            marginTop: "0.75rem",
            marginBottom: "2.5rem",
            animation: "fadeUp 1.4s ease both",
            animationDelay: "0.7s",
            textShadow: "0 1px 24px rgba(5,4,10,0.95)",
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
                fontSize: "1.1rem",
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
                fontSize: "0.9rem",
                letterSpacing: "0.12em",
                padding: "0.4rem 1rem",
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
              {state.label}
            </button>
          ))}
        </div>

        {/* Primary CTA — neutral, lets pricing section sell */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.85rem",
            animation: "fadeUp 1.4s ease both",
            animationDelay: "1.1s",
          }}
        >
          <button
            onClick={() => goToAppAuth({ content: "hero_begin" })}
            className="btn-gold"
            style={{ border: "none", cursor: "pointer" }}
          >
            BEGIN YOUR PRACTICE
          </button>
          <MemberSignInLink content="hero_signin" />
        </div>

        <p
          className="font-label"
          style={{
            color: "rgba(240, 236, 224, 0.45)",
            letterSpacing: "0.2em",
            fontSize: "0.72rem",
            marginTop: "1.2rem",
            animation: "fadeUp 1.4s ease both",
            animationDelay: "1.3s",
            textShadow: "0 1px 12px rgba(5,4,10,0.9)",
          }}
        >
          FREE TO START · FOUNDING RATES INSIDE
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
          fontSize: "0.72rem",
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
