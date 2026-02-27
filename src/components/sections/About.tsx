"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      // Image reveal
      gsap.from(".about-image-wrapper", {
        opacity: 0,
        x: -60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image-wrapper",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Text content stagger
      gsap.from(".about-text-item", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Divider scale
      gsap.from(".about-divider", {
        scaleX: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-divider",
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });

      // Info cards stagger
      gsap.from(".about-card", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-cards",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="about"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="about-text-item">
          <span className="label-text">About the Advocate</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mt-8">
          {/* Image Column */}
          <div className="about-image-wrapper relative">
            <div
              className="w-full aspect-[3/4] max-w-md rounded-2xl overflow-hidden"
              style={{
                backgroundColor: "var(--bg-tertiary)",
                border: "1px solid var(--border-primary)",
              }}
            >
              {/* Placeholder professional image area */}
              <div className="w-full h-full flex items-center justify-center relative">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      repeating-linear-gradient(
                        45deg,
                        transparent,
                        transparent 10px,
                        var(--accent-primary) 10px,
                        var(--accent-primary) 11px
                      )
                    `,
                  }}
                />
                <div className="text-center relative z-10 p-8">
                  <div
                    className="w-32 h-32 mx-auto rounded-full mb-6 flex items-center justify-center text-5xl"
                    style={{
                      backgroundColor: "var(--accent-light)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    ⚖️
                  </div>
                  <p
                    className="text-lg font-semibold"
                    style={{
                      color: "var(--accent-primary)",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    Adv. Prateek Gupta
                  </p>
                  <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Panel Lawyer
                  </p>
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-lg -z-10 opacity-30"
              style={{ backgroundColor: "var(--accent-gold)" }}
            />
          </div>

          {/* Content Column */}
          <div className="about-content flex flex-col justify-center">
            <h2 className="about-text-item heading-lg mb-2">
              A Legacy of Legal Excellence
            </h2>
            <div
              className="about-divider divider mb-6"
              style={{ transformOrigin: "left center" }}
            />
            <p className="about-text-item body-lg mb-6">
              Advocate Prateek Gupta is an esteemed legal professional and a distinguished Panel Lawyer representing major financial institutions. Serving as an Ex State Law Officer (High Court), he has established a track record of principled excellence in Lucknow.
            </p>
            <p className="about-text-item body-md mb-8">
              A trusted counsel for Bank of Baroda, Bank of Maharashtra, Union Bank of India, and Allahabad Bank. Adv. Gupta frequently represents banking institutions, corporate clients, and individuals before the High Court, providing meticulous and strategic representation.
            </p>

            {/* Info Cards */}
            <div className="about-cards grid sm:grid-cols-3 gap-4">
              {[
                {
                  icon: "🏛️",
                  title: "Experience",
                  desc: "Ex State Law Officer (High Court)",
                },
                {
                  icon: "💼",
                  title: "Banks Represented",
                  desc: "Bank of Baroda, Maharashtra, Union, Allahabad",
                },
                {
                  icon: "⚖️",
                  title: "Courts",
                  desc: "High Court, Lucknow",
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="about-card glass-card p-5"
                >
                  <div className="text-2xl mb-3">{card.icon}</div>
                  <h4
                    className="text-sm font-semibold mb-1"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {card.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
