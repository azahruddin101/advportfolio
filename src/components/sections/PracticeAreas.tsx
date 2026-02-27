"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const practiceAreas = [
  {
    icon: "🔒",
    title: "Criminal Defence",
    description:
      "Vigorous representation in criminal matters including bail applications, trial defence, quashing petitions, and appeals. Experienced in IPC, CrPC, NDPS, and cybercrime proceedings before Sessions and High Courts.",
  },
  {
    icon: "📜",
    title: "Civil Litigation",
    description:
      "Comprehensive handling of civil disputes including recovery suits, injunctions, declaratory actions, and execution proceedings. From filing to final hearing, every stage managed with precision.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family & Matrimonial",
    description:
      "Sensitive handling of divorce petitions, child custody, maintenance claims, domestic violence, and matrimonial disputes under Hindu Marriage Act, Special Marriage Act, and Muslim Personal Law.",
  },
  {
    icon: "🏠",
    title: "Property & Real Estate",
    description:
      "Expert guidance on title disputes, partition suits, landlord-tenant matters, RERA compliance, and property documentation. Due diligence and litigation support for residential and commercial properties.",
  },
  {
    icon: "🏢",
    title: "Corporate & Commercial",
    description:
      "Legal advisory for startups, SMEs, and established enterprises covering company formation, contract drafting, regulatory compliance, shareholder disputes, and commercial arbitration.",
  },
  {
    icon: "⚖️",
    title: "Constitutional & Writ",
    description:
      "Filing and arguing writ petitions under Article 226 and 32 for enforcement of fundamental rights, challenging administrative actions, and public interest litigation before High Courts and the Supreme Court.",
  },
];

export default function PracticeAreas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      // Section header
      gsap.from(".practice-header", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".practice-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Cards stagger
      gsap.from(".practice-card", {
        opacity: 0,
        y: 50,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".practice-grid",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="practice"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="practice-header text-center max-w-2xl mx-auto mb-16">
          <span className="label-text">Areas of Practice</span>
          <h2 className="heading-lg mt-4 mb-4">
            Comprehensive Legal Solutions
          </h2>
          <div className="divider mx-auto" />
          <p className="body-md mt-4">
            A full-spectrum legal practice designed to protect your interests, resolve 
            disputes, and secure your future across every major area of Indian law.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="practice-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area, i) => (
            <PracticeCard key={i} {...area} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PracticeCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleMouseEnter = contextSafe(() => {
    gsap.to(cardRef.current, {
      y: -4,
      duration: 0.3,
      ease: "power2.out",
    });
    gsap.to(cardRef.current!.querySelector(".practice-icon"), {
      scale: 1.15,
      rotation: 5,
      duration: 0.3,
      ease: "back.out(1.7)",
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(cardRef.current, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
    gsap.to(cardRef.current!.querySelector(".practice-icon"), {
      scale: 1,
      rotation: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  return (
    <div
      ref={cardRef}
      className="practice-card glass-card p-7 cursor-default group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="practice-icon w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5"
        style={{ backgroundColor: "var(--accent-light)" }}
      >
        {icon}
      </div>
      <h3
        className="heading-md mb-3"
        style={{ fontSize: "1.15rem" }}
      >
        {title}
      </h3>
      <p className="body-md text-sm leading-relaxed">{description}</p>
      <div
        className="mt-5 flex items-center gap-2 text-sm font-medium"
        style={{ color: "var(--accent-gold)" }}
      >
        Learn more
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>
  );
}
