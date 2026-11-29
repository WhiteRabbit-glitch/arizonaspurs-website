"use client";

import { ExternalLink } from "lucide-react";
import { charityDriveLinks } from "@/lib/charityDrive";
import { useCharityDriveLive } from "@/lib/useCharityDriveLive";
import { driveFlyerSvg } from "./driveFlyerSvg";

// Home page section for the Los Ojos holiday ball drive: the flyer, with the
// drop-off details and buttons beside it. Hides itself at the end time set in
// src/lib/charityDrive.ts.

export default function CharityDrive() {
  const live = useCharityDriveLive();
  if (!live) return null;

  return (
    <section
      id="charity-drive"
      aria-labelledby="charity-drive-heading"
      className="scroll-mt-16 bg-white px-4 py-16 md:px-6 md:py-24"
    >
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-[minmax(0,500px)_minmax(0,1fr)] md:gap-16">

        {/* The flyer is static markup from driveFlyerSvg.ts, with its own title and description */}
        <div
          className="mx-auto w-full max-w-[500px] shadow-[0_24px_48px_-24px_rgba(10,21,53,0.55)]"
          dangerouslySetInnerHTML={{ __html: driveFlyerSvg }}
        />

        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <p className="section-label mb-6 text-spurs-navy/70">
            Through Sunday, Dec. 6
          </p>
          <h2
            id="charity-drive-heading"
            className="font-josefin text-2xl font-bold uppercase tracking-wide text-spurs-navy sm:text-3xl md:text-4xl"
          >
            Holiday Ball Drive
          </h2>
          <div aria-hidden="true" className="my-6 h-px w-24 bg-gold" />
          <p className="max-w-md font-josefin text-lg leading-relaxed text-near-black">
            Drop off new, deflated balls at any watch party or the box at
            Fibbers, and tell the staff you&apos;re with Arizona Spurs. Each
            ball earns 1 drawing ticket. Donation tickets are only for proof
            of a donation made to Los Ojos, so give online and show your email
            receipt. We don&apos;t accept cash or sell tickets.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href={charityDriveLinks.donate}
              target="_blank"
              rel="noopener noreferrer"
              className="drive-cta-primary"
            >
              Donate to Los Ojos
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={charityDriveLinks.volunteer}
              target="_blank"
              rel="noopener noreferrer"
              className="drive-cta-secondary"
            >
              Volunteer
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <p className="mt-6 max-w-md font-josefin text-sm text-near-black/70">
            Los Ojos De La Familia Arizona is a 501(c)(3) charity, so your
            donation may be tax-deductible.
          </p>
        </div>
      </div>
    </section>
  );
}
