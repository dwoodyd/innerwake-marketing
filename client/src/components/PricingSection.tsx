/* ============================================================
   INNER WAKE — PricingSection
   Void Luminism: Three-tier pricing — Free / Pro / Lifetime.
   Founding member program. 100 slots. Rates locked for life.
   Voice: quiet, honest, no dark patterns.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { goToAppAuth } from "@/lib/appAuth";
import MemberSignInLink from "@/components/MemberSignInLink";

const FREE_FEATURES = [
  "Living Orb — all five state variants",
  "Unlimited energy state check-ins",
  "Alignment Wheel — 1 cycle per day",
  "Breathwork — 1 session per day",
  "Reset tools — 1 use per day",
  "Current Guide — 3 reflections per day",
  "Stillness Timer — unlimited",
  "Money Current — fully active",
  "Pattern Mirror — current week",
];

const PRO_FEATURES = [
  "Everything in Free, unlimited",
  "All 5 Currents — Money, Self, Energy, Relationship, Health",
  "Sigil generation — unique evolving Sigil per Current",
  "Resonance Library — auto-captured beliefs",
  "Practice Constellation — visual history",
  "State-matched soundscapes",
  "Pattern Mirror — multi-month historical view",
  "Wisdom Streams — full library",
  "Unlimited custom Rituals",
  "Early access to new features",
];

const LIFETIME_EXTRAS = [
  "Everything in Pro, forever",
  "Never billed again — one purchase",
  '"Founding Member" badge in Profile',
  "Direct line to DeWayne — quarterly notes",
  "1-on-1 onboarding call — 30 min",
  "Free download of Before the Words",
  "Studios priority access when launched",
];

interface TierProps {
  label: string;
  price: string;
  sub: string;
  retail?: string;
  features: string[];
  cta: string;
  ctaNote: string;
  highlight?: boolean;
  founding?: boolean;
  visible: boolean;
  delay: number;
  onCta: () => void;
  signInContent: string;
}

function Tier({ label, price, sub, retail, features, cta, ctaNote, highlight, founding, visible, delay, onCta, signInContent }: TierProps) {
  return (
    <div
      style={{
        flex: "1 1 260px",
        maxWidth: 320,
        border: `1px solid ${highlight ? "rgba(212, 168, 67, 0.45)" : "rgba(240, 236, 224, 0.08)"}`,
        background: highlight
          ? "rgba(212, 168, 67, 0.05)"
          : "rgba(13, 11, 20, 0.4)",
        padding: "2.5rem 2rem",
        display: "flex",
        flexDirection: "column",
        gap: "0",
        position: "relative",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 700ms ${delay}ms cubic-bezier(0.23,1,0.32,1), transform 700ms ${delay}ms cubic-bezier(0.23,1,0.32,1)`,
      }}
    >
      {founding && (
        <div
          style={{
            position: "absolute",
            top: "-1px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#d4a843",
            color: "#05040a",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 600,
            padding: "0.25rem 1rem",
            whiteSpace: "nowrap",
          }}
        >
          FOUNDING RATE · 100 SLOTS TOTAL
        </div>
      )}

      <p
        className="font-label"
        style={{
          color: highlight ? "rgba(212, 168, 67, 0.8)" : "rgba(240, 236, 224, 0.35)",
          marginBottom: "1.25rem",
          marginTop: founding ? "1rem" : 0,
        }}
      >
        {label}
      </p>

      <div style={{ marginBottom: "0.4rem" }}>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
            fontWeight: 600,
            color: "#f0ece0",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          {price}
        </span>
      </div>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1rem",
            fontStyle: "italic",
            color: "rgba(240, 236, 224, 0.45)",
          marginBottom: retail ? "0.25rem" : "2rem",
        }}
      >
        {sub}
      </p>

      {retail && (
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "0.9rem",
            color: "rgba(240, 236, 224, 0.25)",
            textDecoration: "line-through",
            marginBottom: "2rem",
          }}
        >
          {retail} retail after founding period
        </p>
      )}

      <div
        style={{
          flex: 1,
          borderTop: "1px solid rgba(240, 236, 224, 0.06)",
          paddingTop: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        {features.map((f, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "flex-start",
              marginBottom: "0.75rem",
            }}
          >
            <span style={{ color: "#d4a843", fontSize: "0.85rem", marginTop: "0.2rem", flexShrink: 0 }}>—</span>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.05rem",
                fontStyle: "italic",
                color: "rgba(240, 236, 224, 0.7)",
                lineHeight: 1.5,
                textAlign: "left",
              }}
            >
              {f}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={onCta}
        style={{
          display: "block",
          width: "100%",
          textAlign: "center",
          padding: "0.75rem 1.5rem",
          border: `1px solid ${highlight ? "rgba(212, 168, 67, 0.7)" : "rgba(240, 236, 224, 0.15)"}`,
          background: highlight ? "rgba(212, 168, 67, 0.12)" : "transparent",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "0.875rem",
          letterSpacing: "0.18em",
          color: highlight ? "rgba(212, 168, 67, 0.95)" : "rgba(240, 236, 224, 0.55)",
          cursor: "pointer",
          transition: "all 250ms ease",
          marginBottom: "0.75rem",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.background = highlight
            ? "rgba(212, 168, 67, 0.2)"
            : "rgba(240, 236, 224, 0.05)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.background = highlight
            ? "rgba(212, 168, 67, 0.12)"
            : "transparent";
        }}
      >
        {cta}
      </button>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "0.875rem",
          fontStyle: "italic",
          color: "rgba(240, 236, 224, 0.25)",
          textAlign: "center",
          lineHeight: 1.5,
        }}
      >
        {ctaNote}
      </p>
      <div style={{ marginTop: "0.75rem", textAlign: "center" }}>
        <MemberSignInLink content={signInContent} compact />
      </div>
    </div>
  );
}

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      style={{
        position: "relative",
        zIndex: 1,
        padding: "5rem 2rem",
        textAlign: "center",
      }}
    >
      {/* Header */}
      <p
        className="font-label"
        style={{
          color: "rgba(212, 168, 67, 0.6)",
          marginBottom: "1.5rem",
          opacity: visible ? 1 : 0,
          transition: "opacity 600ms ease",
        }}
      >
        SIMPLE. HONEST. NO DARK PATTERNS.
      </p>

      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2.5rem, 6vw, 4rem)",
          fontWeight: 600,
          color: "#f0ece0",
          letterSpacing: "0.02em",
          lineHeight: 1.1,
          marginBottom: "1rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 700ms 100ms ease, transform 700ms 100ms ease",
        }}
      >
        Your founding rate is locked for life.
      </h2>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.1rem",
          fontStyle: "italic",
          color: "rgba(240, 236, 224, 0.5)",
          maxWidth: 560,
        margin: "0 auto 3rem",
        lineHeight: 1.7,
        opacity: visible ? 1 : 0,
        transition: "opacity 700ms 200ms ease",
        }}
      >
        90 days of full Pro access — no card required. After your founder window,
        choose whether to keep Pro or drop to Free. Your founding rate is reserved
        either way.
      </p>

      {/* Tier cards */}
      <div
        style={{
          display: "flex",
          gap: "1.5rem",
          justifyContent: "center",
          flexWrap: "wrap",
          maxWidth: 1100,
          margin: "0 auto 4rem",
          alignItems: "flex-start",
        }}
      >
        <Tier
          label="FREE"
          price="$0"
          sub="Forever. No card ever."
          features={FREE_FEATURES}
          cta="CONTINUE FREE"
          ctaNote="Always available."
          visible={visible}
          delay={200}
          onCta={() => goToAppAuth({ content: "pricing_free", plan: "free" })}
          signInContent="pricing_free_signin"
        />
        <Tier
          label="PRO"
          price="$4.99"
          sub="per month · founding rate"
          retail="$7.99/mo"
          features={PRO_FEATURES}
          cta="RESERVE PRO AT THIS RATE"
          ctaNote="No card now — founding rate locked for life."
          highlight
          founding
          visible={visible}
          delay={350}
          onCta={() => goToAppAuth({ content: "pricing_pro_monthly", plan: "pro-monthly" })}
          signInContent="pricing_pro_monthly_signin"
        />
        <Tier
          label="LIFETIME"
          price="$99"
          sub="once · founding members only"
          features={LIFETIME_EXTRAS}
          cta="LOCK IN $99 FOR LIFE"
          ctaNote="One charge. Never billed again. Part of the 100 founding slots."
          founding
          visible={visible}
          delay={500}
          onCta={() => goToAppAuth({ content: "pricing_lifetime", plan: "lifetime" })}
          signInContent="pricing_lifetime_signin"
        />
      </div>

      {/* Pro Annual card */}
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 700ms 600ms ease, transform 700ms 600ms ease",
          marginBottom: "3rem",
          maxWidth: 560,
          margin: "0 auto 3rem",
          border: "1px solid rgba(240, 236, 224, 0.08)",
          padding: "1.5rem 2rem",
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(13, 11, 20, 0.3)",
        }}
      >
        <div style={{ textAlign: "left" }}>
          <p className="font-label" style={{ color: "rgba(212, 168, 67, 0.6)", marginBottom: "0.35rem" }}>PRO ANNUAL</p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 600, color: "#f0ece0", margin: 0 }}>
            $39<span style={{ fontSize: "0.9rem", fontWeight: 300, color: "rgba(240,236,224,0.45)" }}>/yr founding</span>
          </p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem", fontStyle: "italic", color: "rgba(240,236,224,0.3)", marginTop: "0.2rem" }}>
            $59/yr retail after founding period · ≈ $3.25/mo
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem", fontStyle: "italic", color: "rgba(240,236,224,0.45)", marginBottom: "0.75rem" }}>
            Best per-month value. Same Pro features, billed annually.
          </p>
          <button
            onClick={() => goToAppAuth({ content: "pricing_pro_annual", plan: "pro-annual" })}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.825rem",
              letterSpacing: "0.15em",
              color: "rgba(212, 168, 67, 0.8)",
              border: "1px solid rgba(212, 168, 67, 0.3)",
              padding: "0.45rem 1.1rem",
              background: "transparent",
              cursor: "pointer",
              transition: "all 250ms ease",
              display: "inline-block",
            }}
          >
            RESERVE ANNUAL RATE
          </button>
          <div style={{ marginTop: "0.75rem" }}>
            <MemberSignInLink content="pricing_pro_annual_signin" compact />
          </div>
        </div>
      </div>

      {/* Trust line */}
      <p
        className="font-label"
        style={{
          color: "rgba(240, 236, 224, 0.18)",
          opacity: visible ? 1 : 0,
          transition: "opacity 700ms 700ms ease",
        }}
      >
        SECURE CHECKOUT VIA PAYPAL · CANCEL ANYTIME · NO HIDDEN FEES
      </p>
    </section>
  );
}
