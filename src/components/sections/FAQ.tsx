"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "What types of legal matters do you handle?",
    answer:
      "Our practice covers criminal defence, civil litigation, family and matrimonial disputes, property and real estate matters, corporate and commercial law, constitutional writ petitions, consumer disputes, and alternative dispute resolution including mediation and arbitration.",
  },
  {
    question: "How do I schedule an initial consultation?",
    answer:
      "You can reach us through the contact form on this website, by calling our office directly, or via WhatsApp. Initial consultations can be arranged in person at our Lucknow office or via video conferencing for clients outside the Uttar Pradesh region. We typically respond within 24 hours of receiving your inquiry.",
  },
  {
    question: "What should I bring to the first consultation?",
    answer:
      "Please bring all documents relevant to your matter — this may include court notices, FIR copies, contracts, property documents, correspondence, and any previous legal opinions obtained. A brief chronological summary of events is also helpful. The more information you provide, the better we can assess your case.",
  },
  {
    question: "How are legal fees structured?",
    answer:
      "Our fee structure depends on the nature and complexity of the matter. We offer fixed fees for specific services such as documentation and opinions, and appearance-based or stage-based fees for litigation matters. A clear fee arrangement is always discussed and agreed upon before we begin any work. We do not charge hidden costs.",
  },
  {
    question: "Do you represent clients outside Lucknow?",
    answer:
      "Yes. While our primary practice is before the Lucknow courts, we regularly handle matters across various High Court benches and the Supreme Court of India which involves parties from across the country. For matters in other states, we work with our network of trusted associate advocates to ensure quality representation.",
  },
  {
    question: "How long does a typical court case take in India?",
    answer:
      "Timelines vary significantly depending on the court, nature of the case, and complexity of issues involved. Some bail matters can be resolved in days, while complex civil or property suits may take several years. During our initial consultation, we provide a realistic assessment of expected timelines specific to your matter.",
  },
];

export default function FAQ() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".faq-header", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".faq-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".faq-item", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".faq-list",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="tour-faq"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="faq-header text-center mb-14">
          <span className="label-text">Frequently Asked Questions</span>
          <h2 className="heading-lg mt-4 mb-4">
            Common Queries Answered
          </h2>
          <div className="divider mx-auto" />
        </div>

        <div className="faq-list space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP({ scope: itemRef });

  const toggle = contextSafe(() => {
    if (!isOpen) {
      setIsOpen(true);
      gsap.fromTo(
        contentRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.4, ease: "power2.out" }
      );
    } else {
      gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => setIsOpen(false),
      });
    }
  });

  return (
    <div
      ref={itemRef}
      className="faq-item glass-card overflow-hidden"
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span
          className="font-medium text-sm pr-4"
          style={{
            color: "var(--text-primary)",
            fontFamily: "var(--font-heading)",
          }}
        >
          {question}
        </span>
        <span
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-lg transition-transform duration-300"
          style={{
            color: "var(--accent-gold)",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>

      <div
        ref={contentRef}
        className="overflow-hidden"
        style={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      >
        <div
          className="px-6 pb-5 text-sm leading-relaxed"
          style={{ color: "var(--text-tertiary)" }}
        >
          {answer}
        </div>
      </div>
    </div>
  );
}
