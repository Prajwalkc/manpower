"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import Link from "next/link";

/**
 * Founder details — REPLACE BEFORE PUBLISHING.
 *
 * The message below is draft copy assembled from facts already published
 * elsewhere on this site (20+ years, the merger of 5 agencies, ethical
 * recruitment, 25 countries). It is attributed to a real person, so it should
 * be reviewed and reworded by the founder before it goes live.
 *
 * `photo` should be a portrait placed in /public — e.g. /founder.jpg. Until
 * that file exists the component falls back to a monogram, so nothing appears
 * broken on the page.
 */
const FOUNDER = {
  name: "Rajan KC",
  role: "Founder & Managing Director",
  photo: "/founder.jpg",
  // Shown in the compact (homepage) variant.
  pullQuote:
    "Every placement we make is someone's livelihood, and someone's family back home. That is the responsibility we carry.",
  // Shown in the full (about page) variant.
  message: [
    "When we brought five established agencies together to form IPS Manpower, we were not simply combining businesses. We were pooling more than two decades of hard-won experience with a single conviction: that Nepali workers deserve to be represented honestly, and that employers deserve people who are genuinely prepared for the work ahead.",
    "That conviction still guides every decision we make. We screen carefully, we train thoroughly, and we are transparent with candidates about what awaits them abroad. Where shortcuts exist in this industry, we have chosen not to take them.",
    "Today our people work in more than 25 countries. Behind each of those placements is a family in Nepal whose future changed. That is not a statistic we take lightly, and it is the reason we hold ourselves to the standards we do.",
    "To every candidate who trusts us with their ambitions, and every employer who trusts us with their workforce: thank you. We do not take that trust for granted.",
  ],
};

/** Initials used by the photo fallback, e.g. "IPS" -> "I". */
const monogram = (name: string) => {
  const letters = name.replace(/[^A-Za-z ]/g, "").trim();
  return letters ? letters.charAt(0).toUpperCase() : "IPS";
};

const FounderPortrait = () => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative">
      <div className="relative z-10">
        {failed ? (
          <div
            className="rounded-lg shadow-elegant w-full aspect-square bg-gradient-to-br from-ips-blue-light to-ips-neutral-200 flex items-center justify-center"
            role="img"
            aria-label={`Portrait of ${FOUNDER.name}`}
          >
            <span className="font-display text-7xl font-semibold text-ips-blue-dark/60">
              {monogram(FOUNDER.name)}
            </span>
          </div>
        ) : (
          <img
            src={FOUNDER.photo}
            alt={`${FOUNDER.name}, ${FOUNDER.role} of IPS Manpower`}
            onError={() => setFailed(true)}
            className="rounded-lg shadow-elegant object-cover w-full aspect-square"
          />
        )}
      </div>

      {/* Decorative offset blocks, matching the About section treatment. */}
      <div className="hidden lg:block absolute bottom-0 right-0 transform translate-y-1/4 translate-x-1/4 w-1/2 h-1/2 bg-ips-blue/10 rounded-lg -z-10"></div>
      <div className="hidden lg:block absolute top-0 left-0 transform -translate-y-1/4 -translate-x-1/4 w-1/2 h-1/2 bg-ips-blue-light/20 rounded-lg -z-10"></div>
    </div>
  );
};

const Signature = () => (
  <div className="pt-2">
    <p className="font-display text-xl font-medium text-ips-neutral-900">
      {FOUNDER.name}
    </p>
    <p className="text-sm text-ips-neutral-800/70">{FOUNDER.role}</p>
  </div>
);

interface FounderMessageProps {
  /**
   * "compact" — a single pull quote plus a link through to the full message.
   * "full"    — the complete letter. Defaults to "full".
   */
  variant?: "compact" | "full";
}

const FounderMessage = ({ variant = "full" }: FounderMessageProps) => {
  const isCompact = variant === "compact";

  return (
    <section
      className={
        isCompact
          ? "py-20 bg-gradient-to-b from-white to-ips-neutral"
          : "py-20 bg-white"
      }
      aria-labelledby="founder-message-heading"
    >
      <div className="section-container">
        {!isCompact && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-3 py-1 rounded-full bg-ips-blue-light text-ips-blue-dark text-sm font-medium mb-3">
              From the Founder
            </span>
            <h2 id="founder-message-heading" className="section-title">
              A Message from Our Founder
            </h2>
            <p className="section-subtitle">
              The values that shaped IPS Manpower, in the founder's own words.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-2">
            <FounderPortrait />
          </div>

          <div className="lg:col-span-3 space-y-6">
            {isCompact && (
              <span className="inline-block px-3 py-1 rounded-full bg-ips-blue-light text-ips-blue-dark text-sm font-medium">
                From the Founder
              </span>
            )}

            <div>
              <Quote
                size={40}
                className="text-ips-blue opacity-25 mb-3"
                aria-hidden="true"
              />

              {isCompact ? (
                <blockquote>
                  <h2
                    id="founder-message-heading"
                    className="font-display text-2xl md:text-3xl font-medium text-ips-neutral-900 leading-relaxed"
                  >
                    &ldquo;{FOUNDER.pullQuote}&rdquo;
                  </h2>
                </blockquote>
              ) : (
                <blockquote className="space-y-5">
                  {FOUNDER.message.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? "font-display text-xl md:text-2xl font-medium text-ips-neutral-900 leading-relaxed"
                          : "text-ips-neutral-800/80 leading-relaxed"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </blockquote>
              )}
            </div>

            <Signature />

            {isCompact && (
              <div className="pt-2">
                <Link href="/about" className="btn-primary inline-block">
                  Read the Full Message
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderMessage;
