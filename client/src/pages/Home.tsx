/* ============================================================
   INNER WAKE — Home Page
   Void Luminism: The complete single-page marketing experience.
   All 10 sections assembled in order.
   ============================================================ */
import { useEffect, useRef } from "react";
import AlignmentWheelSection from "@/components/AlignmentWheelSection";
import CompanionBookSection from "@/components/CompanionBookSection";
import FiveCurrentsSection from "@/components/FiveCurrentsSection";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navigation from "@/components/Navigation";
import ParticleCanvas from "@/components/ParticleCanvas";
import PhilosophySection from "@/components/PhilosophySection";
import PricingSection from "@/components/PricingSection";
import ProblemSection from "@/components/ProblemSection";
import QuietPitchSection from "@/components/QuietPitchSection";
import DailyPracticeSection from "@/components/DailyPracticeSection";
import ToolkitSection from "@/components/ToolkitSection";

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const bar = barRef.current;
      if (!bar) return;
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      const progress = total > 0 ? scrolled / total : 0;
      bar.style.transform = `scaleX(${progress})`;
      bar.style.width = "100%";
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      style={{ transform: "scaleX(0)", width: "100%" }}
      aria-hidden="true"
    />
  );
}

export default function Home() {
  // Initialize reveal animations for .reveal class elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        background: "#05040a",
        minHeight: "100vh",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Layer 0: Particle starfield (fixed background) */}
      <ParticleCanvas />

      {/* Vignette — darkens edges for depth */}
      <div className="vignette" aria-hidden="true" />

      {/* Grain texture overlay — adds tactile quality */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Background orb image overlay */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663270045694/m6ucoStMfK5yAUfDvgGRW7/innerwake-particles-bg-UBvHbWY5A2Jo7SJGspwd3W.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.12,
          pointerEvents: "none",
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main style={{ position: "relative", zIndex: 3 }}>
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Section 2: The Problem */}
        <ProblemSection />

        {/* Section 3: Five Currents */}
        <FiveCurrentsSection />

        {/* Section 4: The Practice / Alignment Wheel */}
        <AlignmentWheelSection />

        {/* Section 5: Toolkit */}
        <ToolkitSection />

        {/* Section 6: Daily Practice */}
        <DailyPracticeSection />

        {/* Section 7: Philosophy */}
        <PhilosophySection />

        {/* Section 8: Companion Book */}
        <CompanionBookSection />

        {/* Section 9: Pricing */}
        <PricingSection />

        {/* Section 10: Quiet Pitch */}
        <QuietPitchSection />
      </main>

      {/* Section 10: Footer */}
      <Footer />

      {/* Persistent floating CTA */}
      <FloatingCTA />
    </div>
  );
}
