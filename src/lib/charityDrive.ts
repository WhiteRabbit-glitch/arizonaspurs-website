// Holiday sports equipment drive for Los Ojos De La Familia Arizona, run with
// Fibber Magee's. The drawing is at the North London Derby watch party on
// Sunday, Dec. 6, 2026.
//
// The hero link and the home page section stop showing at 12:00 a.m. on Monday,
// Dec. 7, 2026, Arizona time. Arizona has no daylight saving time, so that is
// 07:00 UTC. Both checks run in the browser as well as on the server, so the
// announcement disappears on time even if the page was built before then.
//
// Cleanup once the drive is over: delete this file, useCharityDriveLive.ts,
// CharityDrive.tsx, driveFlyerSvg.ts and HeroDriveLink.tsx in
// src/components/sections, public/images/drive, the
// .drive-* styles in globals.css, and their uses in page.tsx and Hero.tsx.

export const CHARITY_DRIVE_ENDS_AT = Date.parse("2026-12-07T00:00:00-07:00");

export function isCharityDriveLive(now: number = Date.now()): boolean {
  return now < CHARITY_DRIVE_ENDS_AT;
}

export const charityDriveLinks = {
  site: "https://losojosaz.org/",
  donate: "https://losojosaz.org/donate/",
  volunteer: "https://losojosaz.org/volunteer/",
};
