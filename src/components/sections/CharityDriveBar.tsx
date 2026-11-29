"use client";

import Link from "next/link";
import { useCharityDriveLive } from "@/lib/useCharityDriveLive";

// Sitewide strip under the nav for the Los Ojos holiday drive. Hides itself at
// the end time set in src/lib/charityDrive.ts.
export default function CharityDriveBar() {
  const live = useCharityDriveLive();
  if (!live) return null;

  return (
    <aside aria-label="Holiday sports drive" className="bg-gold text-spurs-navy">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-4 px-6 py-1 text-center font-josefin text-sm font-semibold tracking-wide">
        <p className="py-2">
          Holiday sports drive for Los Ojos De La Familia Arizona. Donate new
          gear at Fibber Magee&apos;s before the Dec. 6 drawing.
        </p>
        <Link
          href="/#charity-drive"
          className="inline-flex min-h-11 items-center uppercase tracking-[0.14em] underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spurs-navy"
        >
          How to give
        </Link>
      </div>
    </aside>
  );
}
