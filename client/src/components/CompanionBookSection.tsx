/* ============================================================
   INNER WAKE — CompanionBookSection
   Void Luminism: The book that lives alongside the practice.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { goToAppAuth } from "@/lib/appAuth";
import MemberSignInLink from "@/components/MemberSignInLink";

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
        padding: "5rem 2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div className="hairline" style={{ marginBottom: "3rem" }} />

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
        {/* Real book cover */}
        <div
          style={{
            flexShrink: 0,
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0) rotate(-2deg)" : "translateY(24px) rotate(-2deg)",
            transition: "opacity 800ms ease, transform 800ms ease",
          }}
        >
          <img
            src="/manus-storage/before-the-words-cover_361eca22.webp"
            alt="Before the Words by DeWayne Woods"
            style={{
              width: "clamp(150px, 18vw, 220px)",
              height: "auto",
              borderRadius: "4px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.7), 0 0 40px rgba(212, 168, 67, 0.15)",
              display: "block",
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
              fontSize: "1rem",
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

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.85rem" }}>
            <button
              className="btn-ghost-gold"
              onClick={() => goToAppAuth({ content: "book_founder" })}
            >
              Become a founder member →
            </button>
            <MemberSignInLink content="book_signin" />
          </div>
        </div>
      </div>

      <div className="hairline" style={{ marginTop: "3rem" }} />
    </section>
  );
}
