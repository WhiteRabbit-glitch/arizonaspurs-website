"use client";

import Image from "next/image";
import { ExternalLink, Gift, Ticket, Trophy } from "lucide-react";
import { charityDriveLinks } from "@/lib/charityDrive";
import { useCharityDriveLive } from "@/lib/useCharityDriveLive";

// Flyer-style home page section for the Los Ojos holiday drive. Hides itself
// at the end time set in src/lib/charityDrive.ts.

const steps = [
  { icon: Gift, title: "Bring new sports gear", detail: "Any watch party, or the box at Fibbers" },
  { icon: Ticket, title: "Get drawing tickets", detail: null },
  { icon: Trophy, title: "Win a personalized kit", detail: "Drawing on derby day, Sunday, Dec. 6" },
];

const ticketChips = [
  { give: "Deflated ball", get: "1" },
  { give: "$25", get: "3" },
  { give: "$50", get: "10" },
  { give: "$100", get: "25" },
];

export default function CharityDrive() {
  const live = useCharityDriveLive();
  if (!live) return null;

  return (
    <section
      id="charity-drive"
      aria-labelledby="charity-drive-heading"
      className="scroll-mt-16 bg-white px-4 py-16 md:px-6 md:py-24"
    >
      <div className="drive-flyer mx-auto max-w-[1100px]">
        <div className="relative grid items-center gap-6 px-6 pb-10 pt-12 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:px-14 md:py-16">

          {/* Artwork */}
          <div className="md:order-2">
            <Image
              src="/images/drive/gift-ball.svg"
              alt=""
              width={560}
              height={560}
              unoptimized
              className="mx-auto h-auto w-60 sm:w-72 md:w-full md:max-w-[460px]"
            />
          </div>

          {/* Words */}
          <div className="flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
            <p className="bg-gold px-3 py-1 font-josefin text-xs font-semibold uppercase tracking-[0.2em] text-spurs-navy">
              Through Sunday, Dec. 6
            </p>
            <h2
              id="charity-drive-heading"
              className="mt-6 font-limelight text-5xl uppercase leading-[0.95] tracking-[0.02em] text-white md:text-7xl"
            >
              Holiday
              <br />
              Sports
              <br />
              Drive
            </h2>
            <p className="mt-4 font-josefin text-lg tracking-wide text-white/80">
              For Los Ojos De La Familia Arizona
            </p>

            <ul className="mt-8 flex flex-col gap-5 text-left" role="list">
              {steps.map(({ icon: Icon, title, detail }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/60 text-gold">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-josefin text-lg font-bold uppercase tracking-wide text-white">
                      {title}
                    </span>
                    {detail ? (
                      <span className="block font-josefin text-sm text-white/70">
                        {detail}
                      </span>
                    ) : (
                      <span className="mt-2 flex flex-wrap gap-2">
                        {ticketChips.map((c) => (
                          <span
                            key={c.give}
                            className="border border-gold/50 px-2 py-1 font-josefin text-sm text-white"
                          >
                            {c.give} <span aria-hidden="true">→</span>
                            <span className="sr-only">gets</span>{" "}
                            <span className="font-bold text-gold">{c.get}</span>
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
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

          {/* Fine print */}
          <p className="font-josefin text-xs leading-relaxed text-white/60 md:order-3 md:col-span-2">
            Fibber Magee&apos;s, 1989 W. Elliot Road, Chandler. Between matchdays,
            tell the Fibbers staff you&apos;re with Arizona Spurs. Show your Los
            Ojos email receipt for donation tickets. Los Ojos is a 501(c)(3)
            charity, so your donation may be tax-deductible.
          </p>
        </div>
      </div>
    </section>
  );
}
