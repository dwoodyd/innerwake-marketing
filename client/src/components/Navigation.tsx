/* ============================================================
   INNER WAKE — Navigation
   Void Luminism: minimal floating nav, fades in on scroll
   ============================================================ */
import { useEffect, useState } from "react";
import { MASTER_MARK } from "@/lib/states";
import { goToAppAuth } from "@/lib/appAuth";
import MemberSignInLink from "@/components/MemberSignInLink";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "1.25rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background 400ms ease, backdrop-filter 400ms ease",
          background: scrolled ? "rgba(5, 4, 10, 0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212, 168, 67, 0.08)" : "none",
        }}
        aria-label="Main navigation"
      >
        {/* Wordmark + Orb mark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <img
            src={MASTER_MARK}
            alt=""
            aria-hidden="true"
            style={{ width: 28, height: 28, objectFit: "contain", opacity: 0.85 }}
          />
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "#f0ece0",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
            }}
          >
            Inner Wake
          </span>
        </button>

        {/* Desktop nav links */}
        <div
          style={{
            gap: "2.5rem",
            alignItems: "center",
          }}
          className="hidden md:flex"
        >
          {[
            { label: "The Practice", id: "practice" },
            { label: "The Currents", id: "currents" },
            { label: "The Tools", id: "toolkit" },
            { label: "Pricing", id: "pricing" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.825rem",
                fontWeight: 300,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(240, 236, 224, 0.6)",
                background: "none",
                border: "none",
                cursor: "pointer",
                transition: "color 200ms ease",
                padding: "0.25rem 0",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#d4a843")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(240, 236, 224, 0.6)")}
            >
              {item.label}
            </button>
          ))}

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <MemberSignInLink content="nav_signin_desktop" compact />
            <button
              onClick={() => goToAppAuth({ content: "nav_begin_desktop" })}
              className="btn-gold"
              style={{ padding: "0.6rem 1.5rem", fontSize: "0.8rem" }}
            >
              <span>BEGIN</span>
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "#f0ece0",
            cursor: "pointer",
            padding: "0.5rem",
          }}
          aria-label="Toggle menu"
        >
          <div style={{ width: 22, display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{
              display: "block", height: 1, background: "#d4a843",
              transition: "transform 200ms ease",
              transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none"
            }} />
            <span style={{
              display: "block", height: 1, background: "#d4a843",
              opacity: menuOpen ? 0 : 1, transition: "opacity 200ms ease"
            }} />
            <span style={{
              display: "block", height: 1, background: "#d4a843",
              transition: "transform 200ms ease",
              transform: menuOpen ? "rotate(-45deg) translateY(-6px)" : "none"
            }} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(5, 4, 10, 0.97)",
            zIndex: 99,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2.5rem",
          }}
        >
          {[
            { label: "The Practice", id: "practice" },
            { label: "The Currents", id: "currents" },
            { label: "The Tools", id: "toolkit" },
            { label: "The Philosophy", id: "philosophy" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.8rem",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#f0ece0",
                background: "none",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}
            >
              {item.label}
            </button>
          ))}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem", marginTop: "1rem" }}>
            <button
              onClick={() => goToAppAuth({ content: "nav_begin_mobile" })}
              className="btn-gold"
            >
              <span>Begin</span>
            </button>
            <MemberSignInLink content="nav_signin_mobile" compact />
          </div>
        </div>
      )}
    </>
  );
}
