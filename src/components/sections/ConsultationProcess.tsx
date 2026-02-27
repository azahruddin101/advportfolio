"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Initial Inquiry",
    description:
      "Reach out via phone, WhatsApp, or the contact form. Briefly describe your legal matter and we will schedule a convenient time for an in-depth discussion.",
    icon: "📞",
  },
  {
    number: "02",
    title: "Case Assessment",
    description:
      "In a detailed consultation — in person or virtual — we analyse the facts, review relevant documents, and assess the legal merits of your case with complete confidentiality.",
    icon: "📋",
  },
  {
    number: "03",
    title: "Strategy & Fee Discussion",
    description:
      "We outline a clear legal strategy, discuss potential timelines, explain the likely court procedures, and provide a transparent fee structure with no hidden charges.",
    icon: "🗂️",
  },
  {
    number: "04",
    title: "Engagement & Action",
    description:
      "Upon mutual agreement, we execute a formal engagement letter, begin document preparation, and initiate legal action or representation without delay.",
    icon: "⚖️",
  },
];

export default function ConsultationProcess() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".consult-header", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".consult-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Animate the connecting line
      gsap.from(".consult-connect-line", {
        scaleX: 0,
        duration: 1.2,
        ease: "power2.out",
        transformOrigin: "left center",
        scrollTrigger: {
          trigger: ".consult-steps",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Steps stagger
      gsap.from(".consult-step", {
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.7,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".consult-steps",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="tour-consultation"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="consult-header text-center max-w-2xl mx-auto mb-16">
          <span className="label-text">How It Works</span>
          <h2 className="heading-lg mt-4 mb-4">
            Consultation Process
          </h2>
          <div className="divider mx-auto" />
          <p className="body-md mt-4">
            A straightforward, four-step process designed to give you clarity 
            and confidence from the very first interaction.
          </p>
        </div>

        {/* Steps */}
        <div className="consult-steps relative">
          {/* Connecting line (desktop only) */}
          <div
            className="consult-connect-line hidden lg:block absolute top-16 left-[10%] right-[10%] h-px"
            style={{ backgroundColor: "var(--border-accent)", opacity: 0.2 }}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="consult-step text-center">
                {/* Icon Circle */}
                <div
                  className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl relative z-10"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    border: "2px solid var(--border-accent)",
                    boxShadow: "var(--shadow-md)",
                  }}
                >
                  {step.icon}
                </div>

                {/* Number */}
                <span
                  className="text-xs font-bold tracking-widest block mb-2"
                  style={{ color: "var(--accent-gold)" }}
                >
                  STEP {step.number}
                </span>

                <h3
                  className="text-base font-semibold mb-3"
                  style={{
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
