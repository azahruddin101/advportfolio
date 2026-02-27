"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    number: "01",
    title: "Deep Domain Expertise",
    desc: "Nearly two decades of focused practice across criminal, civil, and constitutional law, giving clients the advantage of specialised knowledge backed by courtroom experience.",
  },
  {
    number: "02",
    title: "Client-Centric Approach",
    desc: "Every legal strategy is tailored to the individual circumstances of the client. We listen first, analyse thoroughly, and then advise — never the other way around.",
  },
  {
    number: "03",
    title: "Transparent Communication",
    desc: "Clients are kept informed at every stage of proceedings. No legal jargon without explanation, no surprises on fees, and regular case progress updates.",
  },
  {
    number: "04",
    title: "Multi-Court Presence",
    desc: "Active practice before the High Court, Lucknow, and all District Courts in Uttar Pradesh, ensuring seamless representation at every judicial level.",
  },
  {
    number: "05",
    title: "Ethical & Principled Practice",
    desc: "Strictly adhering to the Bar Council of India rules of professional conduct. We believe in winning the right way — through diligent preparation and honest advocacy.",
  },
  {
    number: "06",
    title: "Strong Research Foundation",
    desc: "Every argument is backed by extensive legal research and citation of relevant precedents, ensuring persuasive and well-grounded submissions before any court or tribunal.",
  },
];

export default function WhyChoose() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".why-header", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".why-item", {
        opacity: 0,
        x: -40,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-timeline",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Animate the timeline line
      gsap.from(".why-line", {
        scaleY: 0,
        duration: 1.5,
        ease: "power2.out",
        transformOrigin: "top center",
        scrollTrigger: {
          trigger: ".why-timeline",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="tour-why-choose"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="why-header text-center max-w-2xl mx-auto mb-16">
          <span className="label-text">Why Choose Us</span>
          <h2 className="heading-lg mt-4 mb-4">
            Trusted Counsel, Proven Results
          </h2>
          <div className="divider mx-auto" />
        </div>

        {/* Timeline */}
        <div className="why-timeline relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div
            className="why-line absolute left-6 top-0 bottom-0 w-px"
            style={{ backgroundColor: "var(--border-accent)", opacity: 0.3 }}
          />

          <div className="space-y-8">
            {reasons.map((reason, i) => (
              <div key={i} className="why-item flex gap-6 relative">
                {/* Dot */}
                <div
                  className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold z-10"
                  style={{
                    backgroundColor: "var(--accent-light)",
                    color: "var(--accent-primary)",
                    border: "2px solid var(--border-accent)",
                  }}
                >
                  {reason.number}
                </div>

                {/* Content */}
                <div className="pt-1 pb-2">
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{
                      color: "var(--text-primary)",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {reason.title}
                  </h3>
                  <p className="body-md text-sm">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
