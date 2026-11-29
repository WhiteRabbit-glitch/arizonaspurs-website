"use client";

import { ExternalLink } from "lucide-react";
import { charityDriveLinks } from "@/lib/charityDrive";
import { useCharityDriveLive } from "@/lib/useCharityDriveLive";

// Home page section for the Los Ojos holiday drive. Hides itself at the end
// time set in src/lib/charityDrive.ts.

const matchdays = [
  { weekday: "Thu", weekdayLong: "Thursday", day: "3", title: "Spurs vs Fulham", detail: "Watch party, 1:00 PM", drawing: false },
  { weekday: "Sun", weekdayLong: "Sunday", day: "6", title: "Spurs vs Arsenal", detail: "Watch party, 9:30 AM", drawing: true },
];

const tickets = [
  { count: "1", label: "ticket", for: "for each deflated ball" },
  { count: "3", label: "tickets", for: "for a $25 donation" },
  { count: "10", label: "tickets", for: "for a $50 donation" },
  { count: "25", label: "tickets", for: "for a $100 donation" },
];

export default function CharityDrive() {
  const live = useCharityDriveLive();
  if (!live) return null;

  return (
    <section
      id="charity-drive"
      aria-labelledby="charity-drive-heading"
      className="scroll-mt-16 bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Heading */}
        <div className="mx-auto mb-16 flex max-w-2xl flex-col items-center text-center">
          <p className="section-label mb-6 justify-center text-spurs-navy/70">
            Through Sunday, Dec. 6
          </p>
          <h2
            id="charity-drive-heading"
            className="font-limelight text-4xl uppercase tracking-wide text-spurs-navy md:text-5xl"
          >
            Holiday Sports Drive
          </h2>
          <div aria-hidden="true" className="my-8 h-px w-24 bg-gold" />
          <p className="font-josefin text-lg leading-relaxed text-near-black">
            Bring new sports equipment to Fibber Magee&apos;s for Los Ojos De La
            Familia Arizona and get tickets for our big-prize drawing on derby
            day. We&apos;re asking for gear that helps families get outside, play
            and spend time together with their kids.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">

          {/* Where and when */}
          <div>
            <h3 className="font-josefin text-xl font-bold uppercase tracking-wide text-spurs-navy">
              Drop it off at Fibbers
            </h3>
            <p className="mt-2 font-josefin text-base text-near-black/80">
              1989 W. Elliot Road, Chandler
            </p>

            <ul className="mt-6 border-t border-spurs-navy/15" role="list">
              {matchdays.map((m) => (
                <li
                  key={m.day}
                  className="flex items-center gap-6 border-b border-spurs-navy/15 py-5"
                >
                  <div className="w-16 shrink-0 text-center" aria-hidden="true">
                    <p className="font-josefin text-xs uppercase tracking-[0.2em] text-spurs-navy/70">
                      {m.weekday}
                    </p>
                    <p className="font-limelight text-5xl leading-none text-spurs-navy">
                      {m.day}
                    </p>
                    <p className="font-josefin text-xs uppercase tracking-[0.2em] text-spurs-navy/70">
                      Dec
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="sr-only">{m.weekdayLong}, December {m.day}:</p>
                    <p className="font-josefin text-lg font-bold uppercase tracking-wide text-spurs-navy">
                      {m.title}
                    </p>
                    <p className="font-josefin text-base text-near-black/80">
                      {m.detail}
                    </p>
                    {m.drawing && (
                      <span className="mt-2 inline-block border border-gold px-3 py-1 font-josefin text-xs font-semibold uppercase tracking-[0.2em] text-spurs-navy">
                        Drawing day
                      </span>
                    )}
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-6 border-b border-spurs-navy/15 py-5">
                <div className="w-16 shrink-0 text-center" aria-hidden="true">
                  <p className="font-josefin text-xs uppercase tracking-[0.2em] text-spurs-navy/70">
                    Any
                  </p>
                  <p className="font-josefin text-lg font-bold uppercase tracking-wide text-spurs-navy">
                    Day
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="font-josefin text-lg font-bold uppercase tracking-wide text-spurs-navy">
                    Between matchdays
                  </p>
                  <p className="font-josefin text-base text-near-black/80">
                    Use the donation box at Fibbers and tell the staff
                    you&apos;re with Arizona Spurs.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Tickets */}
          <div>
            <h3 className="font-josefin text-xl font-bold uppercase tracking-wide text-spurs-navy">
              Earn drawing tickets
            </h3>
            <p className="mt-2 font-josefin text-base text-near-black/80">
              Prizes include a personalized kit from Arizona Spurs and a basket
              from Fibber Magee&apos;s.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-4" role="list">
              {tickets.map((t) => (
                <li key={t.for} className="drive-ticket">
                  <span className="font-limelight text-5xl leading-none text-gold">
                    {t.count}
                  </span>
                  <span className="font-josefin text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    {t.label}
                  </span>
                  <span className="font-josefin text-sm text-white/80">
                    {t.for}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-josefin text-base text-near-black/80">
              For donation tickets, give online to Los Ojos, then show your email
              receipt to a board member on matchday or to the Fibbers staff. Los
              Ojos is a 501(c)(3) charity, so your donation may be tax-deductible.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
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
            Volunteer in December
            <ExternalLink size={16} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
