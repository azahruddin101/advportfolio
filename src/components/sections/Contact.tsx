"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".contact-header", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".contact-form-wrapper", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-form-wrapper",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".contact-info-card", {
        opacity: 0,
        x: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-info-card",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef }
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send the form data
    alert("Thank you for your inquiry. We will get back to you within 24 hours.");
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="section-padding"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="contact-header text-center max-w-2xl mx-auto mb-16">
          <span className="label-text">Get in Touch</span>
          <h2 className="heading-lg mt-4 mb-4">
            Schedule a Consultation
          </h2>
          <div className="divider mx-auto" />
          <p className="body-md mt-4">
            Take the first step towards resolving your legal matter. Reach out
            for a confidential discussion about your case.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="contact-form-wrapper lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card p-8">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <FloatingInput
                  label="Full Name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <FloatingInput
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <FloatingInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                />
                <div className="relative">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-lg text-sm outline-none appearance-none transition-all duration-300 focus:ring-2"
                    style={{
                      backgroundColor: "var(--bg-tertiary)",
                      color: formData.subject ? "var(--text-primary)" : "var(--text-muted)",
                      border: "1px solid var(--border-primary)",
                      // @ts-expect-error CSS variable in inline style
                      "--tw-ring-color": "var(--accent-gold)",
                    }}
                  >
                    <option value="" disabled>
                      Select Practice Area
                    </option>
                    <option value="criminal">Criminal Defence</option>
                    <option value="civil">Civil Litigation</option>
                    <option value="family">Family Law</option>
                    <option value="property">Property Disputes</option>
                    <option value="corporate">Corporate Law</option>
                    <option value="constitutional">Constitutional / Writ</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <FloatingTextarea
                  label="Describe your legal matter briefly"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.01] hover:shadow-lg"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "#ffffff",
                }}
              >
                Submit Inquiry
              </button>

              <p
                className="text-xs mt-4 text-center"
                style={{ color: "var(--text-muted)" }}
              >
                All communications are strictly confidential and protected by attorney-client privilege.
              </p>
            </form>
          </div>

          {/* Info Column */}
          <div className="contact-info-card lg:col-span-2 space-y-6">
            {/* Office Card */}
            <div className="glass-card p-6">
              <h4
                className="font-semibold text-sm mb-4"
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                Chamber & Residence
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
                C-3405, Rajaji Puram
                <br />
                Lucknow — 226017
                <br />
                Uttar Pradesh, India
              </p>
            </div>

            {/* Contact Details */}
            <div className="glass-card p-6">
              <h4
                className="font-semibold text-sm mb-4"
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                Direct Contact
              </h4>
              <div className="space-y-3">
                <a
                  href="tel:+918182002737"
                  className="flex items-center gap-3 text-sm transition-colors duration-300 hover:opacity-80"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs"
                    style={{
                      backgroundColor: "var(--accent-light)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    📞
                  </span>
                  +91 81820 02737
                </a>
                <a
                  href="tel:+919235885781"
                  className="flex items-center gap-3 text-sm transition-colors duration-300 hover:opacity-80"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs"
                    style={{
                      backgroundColor: "var(--accent-light)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    📱
                  </span>
                  +91 92358 85781
                </a>
                <a
                  href="mailto:prateek5473@rediffmail.com"
                  className="flex items-center gap-3 text-sm transition-colors duration-300 hover:opacity-80 break-all"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0"
                    style={{
                      backgroundColor: "var(--accent-light)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    ✉️
                  </span>
                  prateek5473@rediffmail.com
                </a>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <a
                href="tel:+918182002737"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-[1.02]"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "#ffffff",
                }}
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/918182002737?text=Hello%20Advocate%20Gupta%2C%20I%20would%20like%20to%20discuss%20a%20legal%20matter."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-[1.02]"
                style={{
                  backgroundColor: "#25d366",
                  color: "#ffffff",
                }}
              >
                💬 WhatsApp
              </a>
            </div>

            {/* Hours */}
            <div className="glass-card p-6">
              <h4
                className="font-semibold text-sm mb-3"
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                Office Hours
              </h4>
              <div className="space-y-1.5 text-sm" style={{ color: "var(--text-tertiary)" }}>
                <p>Monday – Friday: 10:00 AM – 6:00 PM</p>
                <p>Saturday: 10:00 AM – 2:00 PM (By Appointment)</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Floating Input ---------- */
function FloatingInput({
  label,
  name,
  type,
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        className="peer w-full px-4 pt-5 pb-2 rounded-lg text-sm outline-none transition-all duration-300 focus:ring-2"
        style={{
          backgroundColor: "var(--bg-tertiary)",
          color: "var(--text-primary)",
          border: "1px solid var(--border-primary)",
          // @ts-expect-error CSS variable in inline style
          "--tw-ring-color": "var(--accent-gold)",
        }}
      />
      <label
        htmlFor={name}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-sm transition-all duration-200 pointer-events-none
          peer-focus:top-3 peer-focus:text-xs peer-focus:-translate-y-0
          peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:-translate-y-0"
        style={{ color: "var(--text-muted)" }}
      >
        {label}
      </label>
    </div>
  );
}

/* ---------- Floating Textarea ---------- */
function FloatingTextarea({
  label,
  name,
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <textarea
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        rows={4}
        className="peer w-full px-4 pt-6 pb-2 rounded-lg text-sm outline-none transition-all duration-300 focus:ring-2 resize-none"
        style={{
          backgroundColor: "var(--bg-tertiary)",
          color: "var(--text-primary)",
          border: "1px solid var(--border-primary)",
          // @ts-expect-error CSS variable in inline style
          "--tw-ring-color": "var(--accent-gold)",
        }}
      />
      <label
        htmlFor={name}
        className="absolute left-4 top-4 text-sm transition-all duration-200 pointer-events-none
          peer-focus:top-2 peer-focus:text-xs
          peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
        style={{ color: "var(--text-muted)" }}
      >
        {label}
      </label>
    </div>
  );
}
