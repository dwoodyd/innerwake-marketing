/* ============================================================
   INNER WAKE — Footer
   Void Luminism: Small. Quiet. Three things.
   ============================================================ */
import { MASTER_MARK } from "@/lib/states";
import MemberSignInLink from "@/components/MemberSignInLink";

export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        padding: "3rem 2rem 4rem",
        borderTop: "1px solid rgba(212, 168, 67, 0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.5rem",
          textAlign: "center",
        }}
      >
        {/* Wordmark + Orb */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", opacity: 0.4 }}>
          <img
            src={MASTER_MARK}
            alt=""
            aria-hidden="true"
            style={{ width: 32, height: 32, objectFit: "contain" }}
          />
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1rem",
              fontWeight: 600,
              color: "rgba(240, 236, 224, 1)",
              letterSpacing: "0.08em",
              margin: 0,
            }}
          >
            Inner Wake
          </p>
        </div>

        {/* Three footer items */}
        <div
          style={{
            display: "flex",
            gap: "clamp(1rem, 4vw, 3rem)",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <a
            href="https://www.soulengineer.online/books"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 300,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(122, 112, 96, 0.7)",
              textDecoration: "none",
              transition: "color 200ms ease",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#d4a843")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(122, 112, 96, 0.7)")}
          >
            An app from Soul Engineer →
          </a>

          <span style={{ color: "rgba(122, 112, 96, 0.3)", fontSize: "0.7rem" }}>◉</span>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.95rem",
              fontStyle: "italic",
              color: "rgba(122, 112, 96, 0.6)",
            }}
          >
            Companion book: <em>Before the Words</em> by DeWayne Woods
          </p>
        </div>

        <MemberSignInLink content="footer_signin" compact />

        {/* Legal links */}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {["Privacy", "Terms", "Contact"].map((item) => (
            <a
              key={item}
              href={`https://innerwake.live/${item.toLowerCase()}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                fontWeight: 300,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "rgba(74, 68, 56, 0.6)",
                textDecoration: "none",
                transition: "color 200ms ease",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "rgba(122, 112, 96, 0.9)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(74, 68, 56, 0.6)")}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Sigil */}
        <p
          style={{
            color: "rgba(74, 68, 56, 0.3)",
            fontSize: "1rem",
            letterSpacing: "0.5em",
          }}
        >
          ◉ ◈ ○ ◎ ✦
        </p>
      </div>
    </footer>
  );
}
