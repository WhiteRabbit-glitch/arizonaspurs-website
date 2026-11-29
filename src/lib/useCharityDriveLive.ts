import { useSyncExternalStore } from "react";
import { CHARITY_DRIVE_ENDS_AT, isCharityDriveLive } from "./charityDrive";

// setTimeout overflows past about 24.8 days, so only schedule the switch-off
// when the end time is closer than that. A reload after the end time hides the
// announcement either way.
const MAX_TIMEOUT_MS = 2 ** 31 - 1;

function subscribe(onChange: () => void) {
  const msLeft = CHARITY_DRIVE_ENDS_AT - Date.now();
  if (msLeft <= 0 || msLeft > MAX_TIMEOUT_MS) return () => {};
  const timer = window.setTimeout(onChange, msLeft);
  return () => window.clearTimeout(timer);
}

// The server only renders the drive components while the drive is live, so
// the server snapshot is always true. In the browser the real clock decides,
// which hides a page that was built or cached before the end time.
export function useCharityDriveLive(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isCharityDriveLive(),
    () => true,
  );
}
