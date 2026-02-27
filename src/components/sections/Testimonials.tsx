"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Priya Mehra",
    role: "Business Owner, Kanpur",
    text: "Advocate Gupta handled a complex property dispute that had been pending for years. His methodical approach and thorough understanding of revenue laws finally brought us resolution. He kept us informed throughout and explained every legal nuance in simple terms.",
    initials: "PM",
  },
  {
    name: "Suresh Kumar Verma",
    role: "Senior Manager, Lucknow",
    text: "When I faced false criminal charges, I was in a state of panic. Adv. Gupta not only secured my bail within days but also prepared such a strong defence that the matter was eventually resolved in my favour. His calm demeanor in court was reassuring.",
    initials: "SV",
  },
  {
    name: "Anita Krishnan",
    role: "Homemaker, Varanasi",
    text: "Going through a difficult divorce, I needed someone who would fight for my rights and my children's future. Advocate Gupta was compassionate, patient, and incredibly effective. He ensured fair maintenance and custody arrangements. I am grateful for his guidance.",
    initials: "AK",
  },
  {
    name: "Rajeev Malhotra",
    role: "Startup Founder, Lucknow",
    text: "We engaged Adv. Gupta for corporate compliance and contract drafting when launching our startup. His understanding of both commercial law and practical business needs made him invaluable. He identified risks we hadn't even considered.",
    initials: "RM",
  },
  {
    name: "Dr. Farah Siddiqui",
    role: "Medical Professional, Prayagraj",
    text: "I consulted Advocate Gupta for a consumer dispute with a real estate developer. His expertise in property laws and consumer protection act was evident from the first meeting. The matter was resolved efficiently, and I received fair compensation.",
    initials: "FS",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".testi-header", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testi-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".testi-slider", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testi-slider",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  // Auto slide
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Animate slide transitions
  useEffect(() => {
    if (slideRef.current) {
      gsap.fromTo(
        slideRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
      );
    }
  }, [activeIndex]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  const current = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="testi-header text-center max-w-2xl mx-auto mb-16">
          <span className="label-text">Client Testimonials</span>
          <h2 className="heading-lg mt-4 mb-4">
            Words from Those We&apos;ve Served
          </h2>
          <div className="divider mx-auto" />
        </div>

        <div className="testi-slider max-w-3xl mx-auto">
          {/* Current Testimonial */}
          <div
            ref={slideRef}
            className="glass-card p-8 md:p-10 text-center"
          >
            {/* Quote mark */}
            <div
              className="text-5xl leading-none mb-4 opacity-20"
              style={{
                color: "var(--accent-gold)",
                fontFamily: "var(--font-heading)",
              }}
            >
              &ldquo;
            </div>

            <p
              className="text-lg leading-relaxed mb-8 italic"
              style={{ color: "var(--text-secondary)" }}
            >
              {current.text}
            </p>

            {/* Avatar & Name */}
            <div className="flex items-center justify-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
                style={{
                  backgroundColor: "var(--accent-light)",
                  color: "var(--accent-primary)",
                }}
              >
                {current.initials}
              </div>
              <div className="text-left">
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--text-primary)" }}
                >
                  {current.name}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {current.role}
                </p>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                style={{
                  backgroundColor:
                    i === activeIndex ? "var(--accent-gold)" : "var(--border-secondary)",
                  transform: i === activeIndex ? "scale(1.3)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
