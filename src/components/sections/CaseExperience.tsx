"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const caseHighlights = [
  {
    area: "Criminal Defence",
    title: "High Court Bail in Economic Offence Matter",
    summary:
      "Represented a businessman accused in a multi-crore financial fraud case. Through meticulous examination of the charge sheet and emphasising the absence of direct evidence linking the client, successfully argued for anticipatory bail before the High Court, Lucknow. The matter involved complex interpretation of the Prevention of Money Laundering Act.",
    approach: "Detailed forensic analysis of financial records, challenging the prosecution's narrative with documented evidence of legitimate transactions.",
  },
  {
    area: "Constitutional Writ",
    title: "Writ Petition Against Arbitrary Administrative Action",
    summary:
      "Filed a writ petition under Article 226 on behalf of a group of street vendors challenging a municipal corporation's demolition drive conducted without following due process under the Street Vendors Act, 2014. The matter raised important questions about the right to livelihood under Article 21.",
    approach: "Constitutional argumentation focusing on the principles of natural justice, due process, and the right to livelihood as part of the right to life.",
  },
  {
    area: "Family Law",
    title: "Complex Custody & Maintenance Dispute",
    summary:
      "Handled a sensitive custody matter involving inter-state jurisdictional issues where the mother sought transfer of custody proceedings from one state court to another. The case required navigating the interplay between the Guardian and Wards Act and the Hindu Minority and Guardianship Act.",
    approach: "Child-welfare-centric advocacy emphasising the best interests of the minor, supported by expert opinions and welfare reports.",
  },
  {
    area: "Property Litigation",
    title: "Ancestral Property Partition Suit",
    summary:
      "Represented the legal heir in a contested partition suit involving joint family property spread across multiple revenue districts. The dispute involved conflicting revenue records, forged sale deeds, and claims of adverse possession spanning over three decades.",
    approach: "Systematic examination of revenue records, genealogy charts, and mutation entries. Expert witnesses and forensic document examination to establish authenticity of title documents.",
  },
];

export default function CaseExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".case-header", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".case-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".case-card", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".case-grid",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="experience"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="case-header text-center max-w-2xl mx-auto mb-16">
          <span className="label-text">Case Experience</span>
          <h2 className="heading-lg mt-4 mb-4">
            Representative Matters
          </h2>
          <div className="divider mx-auto" />
          <p className="body-md mt-4">
            A selection of representative case highlights demonstrating the depth
            and breadth of legal matters handled. All details anonymised in
            compliance with professional ethics.
          </p>
        </div>

        <div className="case-grid grid md:grid-cols-2 gap-6">
          {caseHighlights.map((item, i) => (
            <div
              key={i}
              className="case-card glass-card p-7 flex flex-col"
            >
              <span
                className="text-xs font-semibold tracking-wider uppercase mb-3 inline-block"
                style={{ color: "var(--accent-gold)" }}
              >
                {item.area}
              </span>
              <h3
                className="text-lg font-semibold mb-3"
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                {item.title}
              </h3>
              <p className="body-md text-sm mb-4 flex-1">{item.summary}</p>
              <div
                className="pt-4 border-t"
                style={{ borderColor: "var(--border-primary)" }}
              >
                <p
                  className="text-xs font-semibold uppercase tracking-wider mb-1"
                  style={{ color: "var(--accent-primary)" }}
                >
                  Approach
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
                  {item.approach}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
