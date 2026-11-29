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
            Two ways to get tickets for the kit drawing on Sunday, Dec. 6:
          </p>

          <ol className="mt-6 w-full max-w-md text-left" role="list">
            <li className="flex gap-4 border-t border-spurs-navy/15 py-5">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold font-josefin text-xl font-bold text-spurs-navy"
              >
                1
              </span>
              <div className="min-w-0">
                <h3 className="font-josefin text-lg font-bold uppercase tracking-wide text-spurs-navy">
                  Give a ball
                </h3>
                <p className="mt-1 inline-block bg-spurs-navy px-2 py-0.5 font-josefin text-sm font-semibold text-white">
                  1 ticket per ball
                </p>
                <p className="mt-2 font-josefin text-base leading-relaxed text-near-black/80">
                  Bring a new, deflated ball to any watch party or the box at
                  Fibbers, and tell the staff you&apos;re with Arizona Spurs.
                  Soccer balls, basketballs, footballs, volleyballs and
                  playground balls all work.
                </p>
              </div>
            </li>
            <li className="flex gap-4 border-y border-spurs-navy/15 py-5">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold font-josefin text-xl font-bold text-spurs-navy"
              >
                2
              </span>
              <div className="min-w-0">
                <h3 className="font-josefin text-lg font-bold uppercase tracking-wide text-spurs-navy">
                  Donate to Los Ojos
                </h3>
                <p className="mt-1 inline-block bg-spurs-navy px-2 py-0.5 font-josefin text-sm font-semibold text-white">
                  $25 = 3 · $50 = 10 · $100 = 25 tickets
                </p>
                <p className="mt-2 font-josefin text-base leading-relaxed text-near-black/80">
                  Donate online, then show your email receipt to a board member
                  on matchday or to the Fibbers staff.
                </p>
                <a
                  href={charityDriveLinks.donate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drive-cta-primary mt-4"
                >
                  Donate to Los Ojos
                  <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </li>
          </ol>

          <p className="mt-6 max-w-md font-josefin text-sm leading-relaxed text-near-black/70">
            We don&apos;t take cash or sell tickets. Los Ojos De La Familia
            Arizona is a 501(c)(3) charity, so your donation may be
            tax-deductible.{" "}
            <a
              href={charityDriveLinks.volunteer}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-spurs-navy underline underline-offset-4 hover:no-underline"
            >
              Volunteer with Los Ojos
              <span className="sr-only">&nbsp;(opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
