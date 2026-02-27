"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({ delay: 0.5 });

      // Background parallax setup
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Label
      tl.from(".hero-label", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power3.out",
      });

      // Headline words
      tl.from(
        ".hero-word",
        {
          opacity: 0,
          y: 80,
          rotateX: -40,
          duration: 0.9,
          stagger: 0.1,
          ease: "power4.out",
        },
        "-=0.3"
      );

      // Subtitle
      tl.from(
        ".hero-subtitle",
        {
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: "power3.out",
        },
        "-=0.4"
      );

      // Divider
      tl.from(
        ".hero-divider",
        {
          scaleX: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.4"
      );

      // CTA Buttons
      tl.from(
        ".hero-cta",
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.2"
      );

      // Stats
      tl.from(
        ".hero-stat",
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.2"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      >
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(var(--text-muted) 1px, transparent 1px),
              linear-gradient(90deg, var(--text-muted) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Gradient orb */}
        <div
          className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-[0.06] blur-[100px]"
          style={{ background: "var(--accent-primary)" }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[80px]"
          style={{ background: "var(--accent-gold)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 lg:py-0">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="hero-label label-text mb-6">
            Advocate &bull; High Court
          </div>

          {/* Headline */}
          <h1
            className="heading-xl mb-6"
            style={{ perspective: "600px" }}
          >
            <span className="hero-word inline-block mr-3">Defending</span>
            <span className="hero-word inline-block mr-3">Your</span>
            <span className="hero-word inline-block mr-3" style={{ color: "var(--accent-gold)" }}>
              Rights
            </span>
            <span className="hero-word inline-block mr-3">with</span>
            <br />
            <span className="hero-word inline-block mr-3">Conviction</span>
            <span className="hero-word inline-block mr-3">&amp;</span>
            <span className="hero-word inline-block" style={{ color: "var(--accent-primary)" }}>
              Clarity
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle body-lg max-w-xl mb-6">
            Advocate Prateek Gupta is a Panel Lawyer and Ex State Law Officer (High Court). Bringing empiric legal counsel to prominent financial institutions: Bank of Baroda, Bank of Maharashtra, Union Bank of India, and Allahabad Bank.
          </p>

          {/* Divider */}
          <div
            className="hero-divider divider mb-8"
            style={{ transformOrigin: "left center" }}
          />

          {/* CTA Buttons */}
          <div id="tour-hero-cta" className="flex flex-wrap gap-4 mb-14">
            <a
              href="#contact"
              className="hero-cta inline-flex items-center px-7 py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "#ffffff",
              }}
            >
              Schedule Consultation
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#practice"
              className="hero-cta inline-flex items-center px-7 py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.03]"
              style={{
                border: "1px solid var(--border-accent)",
                color: "var(--accent-primary)",
              }}
            >
              View Practice Areas
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10">
            {[
              { value: "Panel Lawyer", label: "For Reputed Banks" },
              { value: "Ex State", label: "Law Officer (High Court)" },
              { value: "Lucknow", label: "Chamber & Residence" },
            ].map((stat, i) => (
              <div key={i} className="hero-stat">
                <div
                  className="text-2xl lg:text-3xl font-bold mb-1"
                  style={{ color: "var(--accent-gold)", fontFamily: "var(--font-heading)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
          Scroll
        </span>
        <div
          className="w-5 h-8 rounded-full border-2 flex justify-center pt-1"
          style={{ borderColor: "var(--text-muted)" }}
        >
          <div
            className="w-1 h-2 rounded-full animate-bounce"
            style={{ backgroundColor: "var(--text-muted)" }}
          />
        </div>
      </div>
    </section>
  );
}
