/* ============================================================
   INNER WAKE — FloatingCTA
   Void Luminism: Persistent CTA, appears after 25% scroll.
   Scrolls to pricing section — neutral copy, lets pricing sell.
   ============================================================ */
import { useEffect, useState } from "react";
import { MASTER_MARK } from "@/lib/states";
import { useWaitlist } from "@/contexts/WaitlistContext";

export default function FloatingCTA() {
  const { openWaitlist } = useWaitlist();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollFraction = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      setVisible(scrollFraction > 0.25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    openWaitlist();
  };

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
      <button
        onClick={scrollToPricing}
        className="btn-gold"
        style={{
          boxShadow: "0 8px 40px rgba(212, 168, 67, 0.25)",
          fontSize: "0.8rem",
          padding: "0.75rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          border: "none",
          cursor: "pointer",
        }}
        aria-label="Join the waitlist"
      >
        <img src={MASTER_MARK} alt="" aria-hidden="true" style={{ width: 18, height: 18, objectFit: "contain" }} />
        <span>BEGIN</span>
      </button>
    </div>
  );
}
