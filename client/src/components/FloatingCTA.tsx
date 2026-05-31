/* ============================================================
   INNER WAKE — FloatingCTA
   Void Luminism: Persistent CTA, appears after 60% scroll.
   ============================================================ */
import { useEffect, useState } from "react";
import { MASTER_MARK } from "@/lib/states";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollFraction = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      setVisible(scrollFraction > 0.25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        zIndex: 90,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 400ms ease, transform 400ms ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
        <a
        href="https://innerwake.live"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold"
        style={{
          textDecoration: "none",
          boxShadow: "0 8px 40px rgba(212, 168, 67, 0.25)",
          fontSize: "0.65rem",
          padding: "0.75rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
        aria-label="Begin your practice — $99 for life"
      >
        <img src={MASTER_MARK} alt="" aria-hidden="true" style={{ width: 18, height: 18, objectFit: "contain" }} />
        <span>Begin — $99</span>
      </a>
    </div>
  );
}
