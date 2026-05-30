/* ============================================================
   INNER WAKE — CompanionBookSection
   Void Luminism: The book that lives alongside the practice.
   ============================================================ */
import { useEffect, useRef, useState } from "react";

export default function CompanionBookSection() {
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
      id="book"
      style={{
        position: "relative",
        zIndex: 1,
        padding: "8rem 2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div className="hairline" style={{ marginBottom: "4rem" }} />

      <div
        style={{
          display: "flex",
          gap: "clamp(2rem, 6vw, 5rem)",
          alignItems: "center",
          maxWidth: 800,
          width: "100%",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Book emblem */}
        <div
          style={{
            flexShrink: 0,
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1)" : "scale(0.9)",
            transition: "opacity 800ms ease, transform 800ms ease",
          }}
        >
          <div
            style={{
              width: "clamp(140px, 20vw, 200px)",
              height: "clamp(140px, 20vw, 200px)",
              backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663270045694/m6ucoStMfK5yAUfDvgGRW7/innerwake-book-emblem-6Yvbi2q8C53Z7G3nurhxcF.webp)`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              filter: "drop-shadow(0 0 30px rgba(212, 168, 67, 0.2))",
            }}
          />
        </div>

        {/* Text content */}
        <div
          style={{
            flex: 1,
            minWidth: 260,
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 800ms 150ms ease, transform 800ms 150ms ease",
          }}
        >
          <p
            className="font-label"
            style={{ color: "rgba(212, 168, 67, 0.6)", marginBottom: "1rem" }}
          >
            The Companion Book
          </p>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 600,
              color: "#f0ece0",
              letterSpacing: "0.04em",
              lineHeight: 1.2,
              marginBottom: "0.5rem",
            }}
          >
            Before the Words
          </h2>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.85rem",
              fontStyle: "italic",
              color: "rgba(122, 112, 96, 0.7)",
              letterSpacing: "0.08em",
              marginBottom: "1.5rem",
            }}
          >
            by DeWayne Woods
          </p>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1rem",
              color: "rgba(240, 236, 224, 0.7)",
              lineHeight: 1.8,
              fontStyle: "italic",
              marginBottom: "1rem",
            }}
          >
            The book about the territory this app lives in —
            <br />
            the place that exists in you before language.
          </p>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1rem",
              color: "rgba(240, 236, 224, 0.65)",
              lineHeight: 1.8,
              fontStyle: "italic",
              marginBottom: "2rem",
            }}
          >
            Written by DeWayne Woods. Sitting alongside the practice.
            <br />
            Founder members receive a download when it releases.
          </p>

          <button
            className="btn-ghost-gold"
            onClick={() => {
              const el = document.getElementById("pricing");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Become a founder member →
          </button>
        </div>
      </div>

      <div className="hairline" style={{ marginTop: "4rem" }} />
    </section>
  );
}
