"use client";

import ThemeToggle from "../ThemeToggle";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-primary)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="text-xl font-bold tracking-tight"
              style={{
                color: "var(--text-primary)",
                fontFamily: "var(--font-heading)",
              }}
            >
              <span style={{ color: "var(--accent-gold)" }}>A</span>dvocate{" "}
              <span style={{ color: "var(--accent-gold)" }}>G</span>upta
            </a>
            <p
              className="text-sm mt-2 max-w-sm"
              style={{ color: "var(--text-tertiary)" }}
            >
              Delivering principled empirical legal representation with integrity,
              diligence, and a commitment to justice.
            </p>
          </div>

          {/* Quick Links & Theme Toggle */}
          <div className="flex items-center gap-8">
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {["About", "Practice Areas", "Experience", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
                  className="text-sm transition-colors duration-300 hover:opacity-80"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {link}
                </a>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>

        {/* Divider */}
        <hr style={{ borderColor: "var(--border-primary)" }} />

        {/* Legal Disclaimer */}
        <div className="mt-8 mb-8">
          <p
            className="text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ color: "var(--accent-gold)" }}
          >
            Legal Disclaimer
          </p>
          <p
            className="text-xs leading-relaxed max-w-4xl"
            style={{ color: "var(--text-muted)" }}
          >
            This website is meant solely for informational purposes and should not be construed
            as solicitation or advertisement in any manner. The information provided herein does
            not constitute legal advice and should not be relied upon as such. As per the rules
            of the Bar Council of India, advocates are prohibited from soliciting work or
            advertising. By accessing this website, the user acknowledges that there has been no
            advertisement, personal communication, solicitation, invitation, or inducement of
            any sort whatsoever from the advocate or the firm to solicit any work through this
            website. This website is a resource for informational purposes only. The content of
            this website is the intellectual property of the advocate. No material on this site
            may be reproduced without prior written permission.
          </p>
        </div>

        <hr style={{ borderColor: "var(--border-primary)" }} />

        {/* Bottom Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            © {currentYear} Advocate Prateek Gupta. All rights reserved.
          </p>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                backgroundColor: "var(--accent-light)",
                color: "var(--accent-primary)",
              }}
              aria-label="LinkedIn Profile"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
