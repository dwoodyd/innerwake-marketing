/* ============================================================
   INNER WAKE — WaitlistModal
   Void Luminism: Founder waitlist capture.
   Collects name + email. On submit shows a confirmation.
   Uses Formspree or mailto fallback — no backend needed.
   ============================================================ */
import { useState } from "react";
import { MASTER_MARK } from "@/lib/states";

interface WaitlistModalProps {
  open: boolean;
  onClose: () => void;
}

export default function WaitlistModal({ open, onClose }: WaitlistModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  if (!open) return null;

  const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");

    try {
      if (FORMSPREE_ID) {
        // Real Formspree submission
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), _subject: "Inner Wake Waitlist" }),
        });
        if (!res.ok) throw new Error("Formspree error");
      } else {
        // Fallback: open mailto so no lead is lost before Formspree is wired
        window.location.href = `mailto:hello@innerwake.live?subject=Waitlist%20Request&body=Name%3A%20${encodeURIComponent(name)}%0AEmail%3A%20${encodeURIComponent(email)}`;
        await new Promise((res) => setTimeout(res, 400));
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background: "rgba(5, 4, 10, 0.82)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        animation: "fadeIn 200ms cubic-bezier(0.23, 1, 0.32, 1) both",
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-title"
    >
      <div
        style={{
          background: "rgba(14, 12, 22, 0.96)",
          border: "1px solid rgba(212, 168, 67, 0.18)",
          borderRadius: "1.25rem",
          padding: "clamp(2rem, 5vw, 3rem)",
          maxWidth: 480,
          width: "100%",
          position: "relative",
          boxShadow: "0 0 80px rgba(212, 168, 67, 0.08), 0 24px 80px rgba(0,0,0,0.6)",
          animation: "scaleIn 260ms cubic-bezier(0.23, 1, 0.32, 1) both",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.25rem",
            background: "none",
            border: "none",
            color: "rgba(240, 236, 224, 0.4)",
            fontSize: "1.25rem",
            cursor: "pointer",
            lineHeight: 1,
            padding: "0.25rem",
            transition: "color 180ms ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(240, 236, 224, 0.9)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 236, 224, 0.4)")}
        >
          ✕
        </button>

        {status === "success" ? (
          /* ── Success state ── */
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <img
              src={MASTER_MARK}
              alt=""
              aria-hidden="true"
              style={{ width: 56, height: 56, objectFit: "contain", margin: "0 auto 1.5rem", display: "block" }}
            />
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.6rem, 4vw, 2rem)",
                fontWeight: 400,
                color: "rgba(240, 236, 224, 0.95)",
                marginBottom: "0.75rem",
              }}
            >
              You're in.
            </h2>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: "1.05rem",
                color: "rgba(212, 168, 67, 0.85)",
                lineHeight: 1.7,
                marginBottom: "2rem",
              }}
            >
              We'll reach you when the doors open.<br />
              The current is already moving.
            </p>
            <button
              onClick={onClose}
              className="btn-gold"
              style={{ border: "none", cursor: "pointer", fontSize: "0.8rem" }}
            >
              CLOSE
            </button>
          </div>
        ) : (
          /* ── Form state ── */
          <>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <img
                src={MASTER_MARK}
                alt=""
                aria-hidden="true"
                style={{ width: 44, height: 44, objectFit: "contain", margin: "0 auto 1.25rem", display: "block" }}
              />
              <p
                className="font-label"
                style={{
                  color: "rgba(212, 168, 67, 0.7)",
                  letterSpacing: "0.2em",
                  fontSize: "0.72rem",
                  marginBottom: "0.75rem",
                }}
              >
                FOUNDING ACCESS
              </p>
              <h2
                id="waitlist-title"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.6rem, 4vw, 2.1rem)",
                  fontWeight: 400,
                  color: "rgba(240, 236, 224, 0.95)",
                  lineHeight: 1.25,
                  marginBottom: "0.6rem",
                }}
              >
                Begin your practice.
              </h2>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "1rem",
                  color: "rgba(240, 236, 224, 0.6)",
                  lineHeight: 1.6,
                }}
              >
                Join the waitlist. Founding rates locked at launch.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label
                  htmlFor="waitlist-name"
                  className="font-label"
                  style={{
                    display: "block",
                    color: "rgba(200, 185, 155, 0.7)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.18em",
                    marginBottom: "0.5rem",
                  }}
                >
                  FIRST NAME
                </label>
                <input
                  id="waitlist-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your first name"
                  autoComplete="given-name"
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(212, 168, 67, 0.2)",
                    borderRadius: "0.5rem",
                    padding: "0.75rem 1rem",
                    color: "rgba(240, 236, 224, 0.9)",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1rem",
                    outline: "none",
                    transition: "border-color 200ms ease",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212, 168, 67, 0.55)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(212, 168, 67, 0.2)")}
                />
              </div>

              <div>
                <label
                  htmlFor="waitlist-email"
                  className="font-label"
                  style={{
                    display: "block",
                    color: "rgba(200, 185, 155, 0.7)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.18em",
                    marginBottom: "0.5rem",
                  }}
                >
                  EMAIL <span style={{ color: "rgba(212, 168, 67, 0.6)" }}>*</span>
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  autoComplete="email"
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(212, 168, 67, 0.2)",
                    borderRadius: "0.5rem",
                    padding: "0.75rem 1rem",
                    color: "rgba(240, 236, 224, 0.9)",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1rem",
                    outline: "none",
                    transition: "border-color 200ms ease",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212, 168, 67, 0.55)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(212, 168, 67, 0.2)")}
                />
              </div>

              {status === "error" && (
                <p style={{ color: "rgba(220, 80, 60, 0.9)", fontSize: "0.875rem", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}>
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting" || !email.trim()}
                className="btn-gold"
                style={{
                  border: "none",
                  cursor: status === "submitting" || !email.trim() ? "not-allowed" : "pointer",
                  opacity: status === "submitting" || !email.trim() ? 0.6 : 1,
                  marginTop: "0.5rem",
                  fontSize: "0.8rem",
                  transition: "opacity 200ms ease",
                }}
              >
                {status === "submitting" ? "JOINING..." : "JOIN THE WAITLIST →"}
              </button>

              <p
                style={{
                  textAlign: "center",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "0.875rem",
                  color: "rgba(240, 236, 224, 0.35)",
                  marginTop: "0.25rem",
                }}
              >
                No spam. No dark patterns. Unsubscribe anytime.
              </p>
            </form>
          </>
        )}
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
