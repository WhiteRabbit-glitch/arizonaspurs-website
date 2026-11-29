"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { charityDriveLinks } from "@/lib/charityDrive";
import { useCharityDriveLive } from "@/lib/useCharityDriveLive";

// Home page section for the Los Ojos holiday drive. Hides itself at the end
// time set in src/lib/charityDrive.ts.

const ticketTiers = [
  { give: "Each deflated ball", get: "1 ticket" },
  { give: "$25 donation", get: "3 tickets" },
  { give: "$50 donation", get: "10 tickets" },
  { give: "$100 donation", get: "25 tickets" },
];

export default function CharityDrive() {
  const live = useCharityDriveLive();
  if (!live) return null;

  return (
    <section
      id="charity-drive"
      aria-labelledby="charity-drive-heading"
      className="scroll-mt-16 bg-deep-navy px-6 py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="divider-ornamental mb-16" aria-hidden="true">
          <span>◆</span>
        </div>

        <div className="mb-16 flex flex-col items-center text-center">
          <p className="section-label mb-6 justify-center text-white/70">
            Community Giving
          </p>
          <h2
            id="charity-drive-heading"
            className="font-josefin text-3xl font-700 uppercase tracking-wide text-white md:text-4xl"
          >
            Holiday Sports Drive
          </h2>
          <div aria-hidden="true" className="my-8 h-px w-24 bg-gold" />
          <p className="max-w-2xl font-josefin text-base leading-relaxed tracking-wide text-white/80">
            We&apos;re teaming up with Fibber Magee&apos;s to collect new sports
            equipment for Los Ojos De La Familia Arizona. We&apos;re asking for
            gear that helps families get outside, play and spend time together
            with their kids.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="value-card">
            <span aria-hidden="true" className="value-card-number">I</span>
            <div className="value-card-rule" aria-hidden="true" />
            <h3 className="value-card-title">Drop It Off</h3>
            <p className="value-card-body">
              Bring new sports equipment to our watch parties at Fibber
              Magee&apos;s on Thursday, Dec. 3 and Sunday, Dec. 6. On other
              days, leave it in the donation box at Fibbers and tell the staff
              you&apos;re with Arizona Spurs.
            </p>
            <p className="value-card-body">
              Kickoff times are on our{" "}
              <Link
                href="/events"
                className="font-semibold text-spurs-navy underline underline-offset-4 hover:no-underline"
              >
                events page
              </Link>
              .
            </p>
          </article>

          <article className="value-card">
            <span aria-hidden="true" className="value-card-number">II</span>
            <div className="value-card-rule" aria-hidden="true" />
            <h3 className="value-card-title">Get Drawing Tickets</h3>
            <ul className="flex flex-col divide-y divide-spurs-navy/10" role="list">
              {ticketTiers.map((tier) => (
                <li
                  key={tier.give}
                  className="flex items-baseline justify-between gap-4 py-2 font-josefin text-base text-near-black"
                >
                  <span>{tier.give}</span>
                  <span className="font-bold text-spurs-navy">{tier.get}</span>
                </li>
              ))}
            </ul>
            <p className="value-card-body">
              Donate on the Los Ojos website, then show your email receipt to a
              board member on matchday or to the Fibbers staff.
            </p>
          </article>

          <article className="value-card">
            <span aria-hidden="true" className="value-card-number">III</span>
            <div className="value-card-rule" aria-hidden="true" />
            <h3 className="value-card-title">The Drawing</h3>
            <p className="value-card-body">
              We&apos;ll hold the drawing at the North London Derby watch party
              on Sunday, Dec. 6. Prizes come from Fibber Magee&apos;s and
              Arizona Spurs, including a personalized kit.
            </p>
          </article>
        </div>

        <div className="mt-16 flex flex-col items-center text-center">
          <p className="max-w-2xl font-josefin text-base leading-relaxed tracking-wide text-white/80">
            Los Ojos De La Familia Arizona is a 501(c)(3) charity, and your
            donation may be tax-deductible. Want to do more? Los Ojos also needs
            volunteers this December.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={charityDriveLinks.donate}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-primary gap-2"
            >
              Donate to Los Ojos
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={charityDriveLinks.volunteer}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-secondary gap-2"
            >
              Volunteer
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
