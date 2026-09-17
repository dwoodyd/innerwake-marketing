/* ============================================================
   INNER WAKE — QuietPitchSection
   Void Luminism: The intimate close. Honest framing.
   "Most apps want your attention. Inner Wake wants your attention back."
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { goToAppAuth } from "@/lib/appAuth";
import MemberSignInLink from "@/components/MemberSignInLink";

export default function QuietPitchSection() {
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

  const lines = [
    { text: "Most apps want your attention.", strong: true },
    { text: "Inner Wake wants your attention back.", strong: true, gold: true },
    { text: "", spacer: true },
    { text: "Built by one person, for the moments", strong: false },
    { text: "when your mind won't quiet and the", strong: false },
    { text: "inner current needs somewhere to land.", strong: false },
    { text: "", spacer: true },
    { text: "If that's the work you're here for —", strong: false },
    { text: "you're in the right place.", strong: false, italic: true },
  ];

  return (
    <section
      ref={sectionRef}
      id="close"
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
      <div className="hairline" style={{ marginBottom: "3rem" }} />

      <div style={{ maxWidth: 520 }}>
        {lines.map((line, i) => {
          if (line.spacer) return <div key={i} style={{ height: "1.5rem" }} />;
          return (
            <p
              key={i}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: line.strong
                  ? "clamp(1.3rem, 3.5vw, 2rem)"
                  : "clamp(1rem, 2.5vw, 1.3rem)",
                fontWeight: line.strong ? 500 : 300,
                fontStyle: line.italic ? "italic" : "normal",
                color: line.gold
                  ? "#d4a843"
                  : line.strong
                  ? "#f0ece0"
                  : "rgba(240, 236, 224, 0.7)",
                lineHeight: 1.5,
                letterSpacing: "0.02em",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 800ms ${i * 100}ms ease, transform 800ms ${i * 100}ms ease`,
              }}
            >
              {line.text}
            </p>
          );
        })}
      </div>

      {/* Final CTA */}
      <div
        style={{
          marginTop: "3.5rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 800ms 900ms ease, transform 800ms 900ms ease",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
        >
          <button
          onClick={() => goToAppAuth({ content: "quiet_lifetime", plan: "lifetime" })}
          className="btn-gold"
          style={{ border: "none", cursor: "pointer" }}
        >
          Begin your practice — $99 for life
        </button>
        <MemberSignInLink content="quiet_signin" />
        <p
          className="font-label"
          style={{ color: "rgba(122, 112, 96, 0.6)", fontSize: "0.75rem" }}
        >
          No subscriptions · No streaks · No noise
        </p>
      </div>

      <div className="hairline" style={{ marginTop: "4rem" }} />
    </section>
  );
}
