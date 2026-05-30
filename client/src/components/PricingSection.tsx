/* ============================================================
   INNER WAKE — PricingSection
   Void Luminism: Quiet and confident. Single tier.
   ONE PURCHASE. LIFETIME ACCESS.
   ============================================================ */
import { useEffect, useRef, useState } from "react";

const PROMISES = [
  "No subscriptions",
  "No upsells inside the app",
  "No data sold, ever",
  "Every tool, every Current, every update",
  "The Companion Book download when it releases",
];

export default function PricingSection() {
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
      id="pricing"
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 1,
        padding: "8rem 2rem",
        textAlign: "center",
      }}
    >
      {/* Eyebrow */}
      <p
        className="font-label"
        style={{
          color: "rgba(212, 168, 67, 0.6)",
          marginBottom: "2rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 600ms ease, transform 600ms ease",
        }}
      >
        One Purchase. Lifetime Access.
      </p>

      {/* Price */}
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 700ms 100ms ease, transform 700ms 100ms ease",
          marginBottom: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(5rem, 15vw, 9rem)",
            fontWeight: 600,
            color: "#f0ece0",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          $99
        </span>
      </div>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.1rem",
          fontStyle: "italic",
          color: "rgba(122, 112, 96, 0.8)",
          marginBottom: "3rem",
          opacity: visible ? 1 : 0,
          transition: "opacity 700ms 200ms ease",
        }}
      >
        Once. For the lifetime of the practice.
      </p>

      {/* Pricing card */}
      <div
        style={{
          maxWidth: 440,
          width: "100%",
          border: "1px solid rgba(212, 168, 67, 0.2)",
          padding: "2.5rem",
          background: "rgba(13, 11, 20, 0.5)",
          marginBottom: "2.5rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 700ms 300ms ease, transform 700ms 300ms ease",
        }}
      >
        {PROMISES.map((promise, i) => (
          <div
            key={promise}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "0.75rem 0",
              borderBottom: i < PROMISES.length - 1 ? "1px solid rgba(212, 168, 67, 0.06)" : "none",
              opacity: visible ? 1 : 0,
              transition: `opacity 500ms ${400 + i * 80}ms ease`,
            }}
          >
            <span style={{ color: "#d4a843", fontSize: "0.8rem", flexShrink: 0 }}>—</span>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1rem",
                color: "rgba(240, 236, 224, 0.8)",
                lineHeight: 1.5,
                textAlign: "left",
                fontStyle: "italic",
              }}
            >
              {promise}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 700ms 700ms ease, transform 700ms 700ms ease",
        }}
      >
        <a
          href="https://innerwake.live"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{ textDecoration: "none" }}
        >
          <span>Begin your practice →</span>
        </a>
      </div>
    </section>
  );
}
