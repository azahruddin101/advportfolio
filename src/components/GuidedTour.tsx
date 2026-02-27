"use client";

import { useState, useEffect } from "react";
import Joyride, {
  CallBackProps,
  STATUS,
  Step,
  TooltipRenderProps,
} from "react-joyride";

const TOUR_KEY = "portfolio-tour-completed";

const tourSteps: Step[] = [
  {
    target: "#tour-navbar",
    content:
      "Welcome to Advocate Prateek Gupta's portfolio! Use this navigation bar to quickly jump to any section of the website.",
    placement: "bottom",
    disableBeacon: true,
    title: "👋 Welcome!",
  },
  {
    target: "#tour-theme-toggle",
    content:
      "Prefer dark mode? Toggle between Light and Dark themes here. Your preference is saved automatically.",
    placement: "bottom",
    title: "🌗 Theme Switch",
  },
  {
    target: "#tour-hero-cta",
    content:
      "Ready to take action? Click 'Schedule Consultation' to jump to the contact form, or 'View Practice Areas' to explore legal services.",
    placement: "bottom",
    title: "📌 Quick Actions",
  },
  {
    target: "#about",
    content:
      "Learn about Advocate Gupta's educational background, bar council enrollment, court presence, and years of legal experience.",
    placement: "top",
    title: "👤 About the Advocate",
  },
  {
    target: "#practice",
    content:
      "Explore the core areas of legal practice — from Criminal Defence and Civil Litigation to Family Law, Property, Corporate, and Constitutional matters. Hover over any card for more details.",
    placement: "top",
    title: "⚖️ Practice Areas",
  },
  {
    target: "#tour-why-choose",
    content:
      "Discover what sets this practice apart — deep domain expertise, transparent communication, ethical practice, and a strong research foundation.",
    placement: "top",
    title: "✅ Why Choose Us",
  },
  {
    target: "#experience",
    content:
      "Browse representative case highlights across criminal, constitutional, family, and property law. All cases are anonymised in line with professional ethics.",
    placement: "top",
    title: "📁 Case Experience",
  },
  {
    target: "#tour-consultation",
    content:
      "A simple four-step process: Inquiry → Assessment → Strategy → Engagement. Understand exactly how your legal journey will unfold.",
    placement: "top",
    title: "🔄 Consultation Process",
  },
  {
    target: "#testimonials",
    content:
      "Read what past clients have to say about their experience. The testimonial slider rotates automatically, or you can click the dots to browse.",
    placement: "top",
    title: "💬 Client Testimonials",
  },
  {
    target: "#tour-faq",
    content:
      "Have questions? Check out the frequently asked questions section. Click any question to expand the answer.",
    placement: "top",
    title: "❓ FAQ",
  },
  {
    target: "#contact",
    content:
      "Fill in the contact form, call directly, or reach out via WhatsApp for a confidential consultation. All communications are protected by attorney-client privilege.",
    placement: "top",
    title: "📞 Get in Touch",
  },
];

/* --------------- Custom Tooltip --------------- */
function CustomTooltip({
  continuous,
  index,
  step,
  backProps,
  closeProps,
  primaryProps,
  tooltipProps,
  size,
  isLastStep,
}: TooltipRenderProps) {
  return (
    <div
      {...tooltipProps}
      className="rounded-xl shadow-2xl overflow-hidden max-w-sm"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-primary)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Progress bar */}
      <div
        className="h-1"
        style={{
          background: `linear-gradient(90deg, var(--accent-gold) ${
            ((index + 1) / size) * 100
          }%, var(--border-primary) ${((index + 1) / size) * 100}%)`,
        }}
      />

      <div className="px-5 pt-4 pb-5">
        {/* Title */}
        {step.title && (
          <h3
            className="text-base font-semibold mb-2"
            style={{
              color: "var(--text-primary)",
              fontFamily: "var(--font-heading)",
            }}
          >
            {step.title as string}
          </h3>
        )}

        {/* Content */}
        <p
          className="text-sm leading-relaxed mb-4"
          style={{ color: "var(--text-secondary)" }}
        >
          {step.content as string}
        </p>

        {/* Step counter */}
        <p
          className="text-xs mb-3"
          style={{ color: "var(--text-muted)" }}
        >
          Step {index + 1} of {size}
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-3">
          <button
            {...closeProps}
            className="text-xs font-medium px-3 py-1.5 rounded-md transition-colors duration-200"
            style={{
              color: "var(--text-muted)",
              backgroundColor: "transparent",
            }}
          >
            Skip Tour
          </button>

          <div className="flex gap-2">
            {index > 0 && (
              <button
                {...backProps}
                className="text-xs font-medium px-4 py-2 rounded-lg transition-all duration-200"
                style={{
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border-secondary)",
                  backgroundColor: "transparent",
                }}
              >
                Back
              </button>
            )}
            {continuous && (
              <button
                {...primaryProps}
                className="text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:scale-[1.03]"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "#ffffff",
                }}
              >
                {isLastStep ? "Finish Tour 🎉" : "Next →"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GuidedTour() {
  const [run, setRun] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Only auto-start on first visit
    const completed = localStorage.getItem(TOUR_KEY);
    if (!completed) {
      // Delay to let page load animations finish
      const timeout = setTimeout(() => setRun(true), 2500);
      return () => clearTimeout(timeout);
    }
  }, []);

  const handleCallback = (data: CallBackProps) => {
    const { status } = data;
    if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
      setRun(false);
      localStorage.setItem(TOUR_KEY, "true");
    }
  };

  const restartTour = () => {
    localStorage.removeItem(TOUR_KEY);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setRun(true), 600);
  };

  if (!mounted) return null;

  return (
    <>
      <Joyride
        steps={tourSteps}
        run={run}
        continuous
        showSkipButton
        showProgress
        scrollToFirstStep
        scrollOffset={100}
        disableOverlayClose={false}
        disableScrolling={false}
        callback={handleCallback}
        tooltipComponent={CustomTooltip}
        floaterProps={{
          disableAnimation: false,
        }}
        styles={{
          options: {
            zIndex: 10000,
            arrowColor: "var(--bg-card)",
          },
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.45)",
          },
          spotlight: {
            borderRadius: 12,
          },
        }}
      />

      {/* Floating "Restart Tour" button */}
      {!run && (
        <button
          onClick={restartTour}
          aria-label="Start guided tour"
          title="Take a tour of this website"
          className="fixed bottom-6 right-6 z-[9999] w-12 h-12 rounded-full flex items-center justify-center text-lg shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{
            backgroundColor: "var(--accent-gold)",
            color: "#ffffff",
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          ?
        </button>
      )}
    </>
  );
}
