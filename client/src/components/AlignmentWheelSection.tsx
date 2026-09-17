/* ============================================================
   INNER WAKE — AlignmentWheelSection
   Void Luminism: The conversion engine.
   Interactive Alignment Wheel demo — one cycle, no sign-up.
   Phases: Relief → Softening → Steadying → Momentum
   Scale: Forced → Possible → Believable → True → Alive
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { goToAppAuth } from "@/lib/appAuth";
import MemberSignInLink from "@/components/MemberSignInLink";

const PHASES = [
  {
    name: "Relief",
    description: "Start where you are. No fixing needed — just name it.",
    prompt: "What's the heaviest thought right now?",
    color: "#c4622d",
  },
  {
    name: "Softening",
    description: "Loosen the grip. Find what's slightly less tight.",
    prompt: "What's one thought that feels a little lighter?",
    color: "#d4a843",
  },
  {
    name: "Steadying",
    description: "Find solid ground. What's actually true?",
    prompt: "What do you know for certain, right now?",
    color: "#7a9e7e",
  },
  {
    name: "Momentum",
    description: "From here, what's possible? What wants to move?",
    prompt: "What feels like the next natural step?",
    color: "#6b9e8a",
  },
];

const SCALE = ["Forced", "Possible", "Believable", "True", "Alive"];

function WheelVisual({ activePhase, activeScale }: { activePhase: number; activeScale: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const size = 200;
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2;
    const cy = size / 2;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      timeRef.current += 0.012;
      const t = timeRef.current;

      // Outer ring
      ctx.beginPath();
      ctx.arc(cx, cy, 88, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(212, 168, 67, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Phase segments
      const segAngle = (Math.PI * 2) / PHASES.length;
      PHASES.forEach((phase, i) => {
        const startAngle = i * segAngle - Math.PI / 2;
        const endAngle = startAngle + segAngle;
        const isActive = i === activePhase;
        const isComplete = i < activePhase;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, 80, startAngle, endAngle);
        ctx.closePath();

        if (isActive) {
          const r = parseInt(phase.color.slice(1, 3), 16);
          const g = parseInt(phase.color.slice(3, 5), 16);
          const b = parseInt(phase.color.slice(5, 7), 16);
          const pulse = 0.25 + Math.sin(t * 2) * 0.05;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${pulse})`;
        } else if (isComplete) {
          ctx.fillStyle = "rgba(212, 168, 67, 0.12)";
        } else {
          ctx.fillStyle = "rgba(240, 236, 224, 0.03)";
        }
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, 80, startAngle, endAngle);
        ctx.closePath();
        ctx.strokeStyle = isActive ? phase.color : "rgba(212, 168, 67, 0.15)";
        ctx.lineWidth = isActive ? 1.5 : 0.5;
        ctx.stroke();

        // Phase label
        const labelAngle = startAngle + segAngle / 2;
        const labelR = 58;
        const lx = cx + Math.cos(labelAngle) * labelR;
        const ly = cy + Math.sin(labelAngle) * labelR;
        ctx.fillStyle = isActive ? "#f0ece0" : "rgba(122, 112, 96, 0.6)";
        ctx.font = `${isActive ? "600" : "400"} 9px 'Inter', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(phase.name.toUpperCase(), lx, ly);
      });

      // Center orb
      const centerR = 18 + Math.sin(t * 1.5) * 2;
      const centerGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, centerR);
      const activeColor = PHASES[activePhase].color;
      const r = parseInt(activeColor.slice(1, 3), 16);
      const g = parseInt(activeColor.slice(3, 5), 16);
      const b = parseInt(activeColor.slice(5, 7), 16);
      centerGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.9)`);
      centerGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
      ctx.fillStyle = centerGrad;
      ctx.fill();

      // Scale indicator
      const scaleAngle = -Math.PI / 2 + (activeScale / (SCALE.length - 1)) * Math.PI * 2;
      const indicatorR = 92;
      const ix = cx + Math.cos(scaleAngle) * indicatorR;
      const iy = cy + Math.sin(scaleAngle) * indicatorR;
      ctx.beginPath();
      ctx.arc(ix, iy, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#d4a843";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ix, iy, 8, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(212, 168, 67, 0.3)";
      ctx.lineWidth = 1;
      ctx.stroke();

      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [activePhase, activeScale]);

  return <canvas ref={canvasRef} style={{ width: 200, height: 200 }} aria-hidden="true" />;
}

export default function AlignmentWheelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [currentScale, setCurrentScale] = useState(0);
  const [thought, setThought] = useState("");
  const [responses, setResponses] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNext = () => {
    if (!thought.trim()) return;
    const newResponses = [...responses, thought];
    setResponses(newResponses);
    setThought("");

    if (currentPhase < PHASES.length - 1) {
      setCurrentPhase(currentPhase + 1);
      setCurrentScale(Math.min(currentScale + 1, SCALE.length - 1));
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setStarted(false);
    setCurrentPhase(0);
    setCurrentScale(0);
    setThought("");
    setResponses([]);
    setCompleted(false);
  };

  return (
    <section
      ref={sectionRef}
      id="practice"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 1,
        padding: "5rem 2rem",
      }}
    >
      <div className="hairline" style={{ marginBottom: "3rem" }} />

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          maxWidth: 560,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 800ms ease, transform 800ms ease",
          marginBottom: "3rem",
        }}
      >
        <p className="font-label" style={{ color: "rgba(212, 168, 67, 0.6)", marginBottom: "1rem" }}>
          The Practice
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "#f0ece0",
            letterSpacing: "0.03em",
            lineHeight: 1.2,
            marginBottom: "1.5rem",
          }}
        >
          Try the Alignment Wheel.
        </h2>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
            color: "rgba(240, 236, 224, 0.65)",
            lineHeight: 1.8,
            fontStyle: "italic",
          }}
        >
          Pick a thought that's been heavy.
          <br />
          We'll walk you through it.
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.05rem",
            color: "rgba(122, 112, 96, 0.7)",
            marginTop: "1rem",
            fontStyle: "italic",
          }}
        >
          This is the practice. There's nothing behind a paywall —
          <br />
          what you'd do in the app, you can do right here, once.
        </p>
      </div>

      {/* Interactive area */}
      <div
        style={{
          width: "100%",
          maxWidth: 680,
          background: "rgba(13, 11, 20, 0.6)",
          border: "1px solid rgba(212, 168, 67, 0.12)",
          padding: "clamp(2rem, 5vw, 3rem)",
          position: "relative",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 800ms 200ms ease, transform 800ms 200ms ease",
        }}
      >
        {!started && !completed && (
          <div style={{ textAlign: "center" }}>
            <WheelVisual activePhase={0} activeScale={0} />
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.1rem",
                fontStyle: "italic",
                color: "rgba(240, 236, 224, 0.7)",
                margin: "2rem 0",
                lineHeight: 1.7,
              }}
            >
              Four phases. Four questions.
              <br />
              One shift in how you're holding a thought.
            </p>
            <button
              className="btn-gold"
              onClick={() => setStarted(true)}
            >
              <span>Begin the practice</span>
            </button>
          </div>
        )}

        {started && !completed && (
          <div>
            <div
              style={{
                display: "flex",
                gap: "2rem",
                alignItems: "flex-start",
                flexWrap: "wrap",
              }}
            >
              {/* Wheel */}
              <div style={{ flexShrink: 0 }}>
                <WheelVisual activePhase={currentPhase} activeScale={currentScale} />
              </div>

              {/* Phase content */}
              <div style={{ flex: 1, minWidth: 240 }}>
                <p
                  className="font-label"
                  style={{ color: PHASES[currentPhase].color, marginBottom: "0.5rem" }}
                >
                  Phase {currentPhase + 1} of {PHASES.length} — {PHASES[currentPhase].name}
                </p>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1rem",
                    fontStyle: "italic",
                    color: "rgba(240, 236, 224, 0.7)",
                    marginBottom: "1.5rem",
                    lineHeight: 1.7,
                  }}
                >
                  {PHASES[currentPhase].description}
                </p>

                {/* Scale */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <p
                    className="font-label"
                    style={{ color: "rgba(122, 112, 96, 0.6)", marginBottom: "0.75rem", fontSize: "0.72rem" }}
                  >
                    Where does this feel?
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    {SCALE.map((s, i) => (
                      <button
                        key={s}
                        onClick={() => setCurrentScale(i)}
                        style={{
                          padding: "0.35rem 0.75rem",
                          background: currentScale === i ? PHASES[currentPhase].color : "transparent",
                          border: `1px solid ${currentScale === i ? PHASES[currentPhase].color : "rgba(122, 112, 96, 0.3)"}`,
                          color: currentScale === i ? "#05040a" : "rgba(122, 112, 96, 0.8)",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.8rem",
                          letterSpacing: "0.1em",
                          cursor: "pointer",
                          transition: "all 200ms ease",
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prompt */}
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.1rem",
                    fontStyle: "italic",
                    color: "#f0ece0",
                    marginBottom: "1rem",
                    lineHeight: 1.6,
                  }}
                >
                  {PHASES[currentPhase].prompt}
                </p>

                <textarea
                  value={thought}
                  onChange={(e) => setThought(e.target.value)}
                  placeholder="Write what comes..."
                  rows={3}
                  style={{
                    width: "100%",
                    background: "rgba(5, 4, 10, 0.6)",
                    border: "1px solid rgba(212, 168, 67, 0.2)",
                    color: "#f0ece0",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1rem",
                    fontStyle: "italic",
                    padding: "0.75rem 1rem",
                    resize: "none",
                    outline: "none",
                    lineHeight: 1.7,
                    marginBottom: "1rem",
                    transition: "border-color 200ms ease",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(212, 168, 67, 0.5)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(212, 168, 67, 0.2)")}
                />

                <button
                  className="btn-gold"
                  onClick={handleNext}
                  disabled={!thought.trim()}
                  style={{ opacity: thought.trim() ? 1 : 0.4 }}
                >
                  <span>
                    {currentPhase < PHASES.length - 1 ? "Continue →" : "Complete the cycle →"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {completed && (
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: "2rem" }}>
              <WheelVisual activePhase={3} activeScale={4} />
            </div>
            <p
              className="font-label"
              style={{ color: "#d4a843", marginBottom: "1rem" }}
            >
              One cycle complete.
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
                fontStyle: "italic",
                color: "#f0ece0",
                lineHeight: 1.7,
                marginBottom: "2rem",
                maxWidth: 440,
                margin: "0 auto 2rem",
              }}
            >
              That was one cycle.
              <br />
              Inner Wake gives you twelve.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.85rem" }}>
                <button
                  className="btn-gold"
                  onClick={() => goToAppAuth({ content: "wheel_begin" })}
                >
                  <span>Begin your practice</span>
                </button>
                <MemberSignInLink content="wheel_signin" />
              </div>
              <button
                className="btn-ghost-gold"
                onClick={handleReset}
              >
                Try again
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="hairline" style={{ marginTop: "4rem" }} />
    </section>
  );
}
