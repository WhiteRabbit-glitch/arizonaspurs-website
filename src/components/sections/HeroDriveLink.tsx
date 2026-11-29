"use client";

import { ArrowDown } from "lucide-react";
import { useCharityDriveLive } from "@/lib/useCharityDriveLive";

// Small badge in the home hero that points to the Los Ojos drive section.
// Hides itself at the end time set in src/lib/charityDrive.ts.
export default function HeroDriveLink() {
  const live = useCharityDriveLive();
  if (!live) return null;

  return (
    <a
      href="#charity-drive"
      className="mb-8 inline-flex min-h-11 items-center gap-2 border border-gold/60 px-4 font-josefin text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      Holiday sports drive through Dec. 6
      <ArrowDown size={14} aria-hidden="true" />
    </a>
  );
}
