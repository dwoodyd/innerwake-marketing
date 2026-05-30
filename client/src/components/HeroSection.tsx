/* ============================================================
   INNER WAKE — HeroSection
   Void Luminism: The orb, centered, large. Nothing else competes.
   "SOMETHING IS ASKING TO BE FELT."
   ============================================================ */
import BreathingOrb from "./BreathingOrb";

export default function HeroSection() {
  const scrollToPricing = () => {
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPractice = () => {
    const el = document.getElementById("practice");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
        padding: "6rem 2rem 4rem",
        textAlign: "center",
      }}
    >
      {/* Eyebrow label */}
      <p
        className="font-label reveal"
        style={{
          color: "rgba(212, 168, 67, 0.7)",
          marginBottom: "3rem",
          animationDelay: "0.2s",
        }}
      >
        Something is asking to be felt.
      </p>

      {/* The Orb */}
      <div
        className="reveal"
        style={{
          marginBottom: "3rem",
          position: "relative",
          animationDelay: "0.4s",
        }}
      >
        {/* Orb image background glow */}
        <div
          style={{
            position: "absolute",
            inset: "-40%",
            background: "radial-gradient(circle, rgba(232, 136, 58, 0.12) 0%, rgba(196, 98, 45, 0.06) 40%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <BreathingOrb
          size={typeof window !== "undefined" && window.innerWidth < 640 ? 240 : 340}
          interactive={true}
        />
      </div>

      {/* Inner Wake wordmark */}
      <h1
        className="reveal"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 600,
          color: "#f0ece0",
          letterSpacing: "0.04em",
          lineHeight: 1.1,
          marginBottom: "0.75rem",
          animationDelay: "0.6s",
        }}
      >
        Inner Wake.
      </h1>

      {/* Tagline */}
      <p
        className="reveal"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
          fontWeight: 300,
          fontStyle: "italic",
          color: "rgba(240, 236, 224, 0.65)",
          letterSpacing: "0.06em",
          marginBottom: "3rem",
          animationDelay: "0.8s",
        }}
      >
        Wake the inner current.
      </p>

      {/* CTA */}
      <div
        className="reveal"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
          animationDelay: "1s",
        }}
      >
        <button className="btn-gold" onClick={scrollToPricing}>
          <span>Begin your practice — $99 for life</span>
        </button>
        <p
          className="font-label"
          style={{
            color: "rgba(122, 112, 96, 0.8)",
            fontSize: "0.62rem",
            letterSpacing: "0.2em",
          }}
        >
          No subscriptions · No streaks · No noise
        </p>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToPractice}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          opacity: 0.4,
          transition: "opacity 200ms ease",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.8")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.4")}
        aria-label="Scroll down"
      >
        <div className="hairline" style={{ height: 40 }} />
        <span
          className="font-label"
          style={{ color: "#7a7060", fontSize: "0.55rem", letterSpacing: "0.25em" }}
        >
          Descend
        </span>
      </button>
    </section>
  );
}
