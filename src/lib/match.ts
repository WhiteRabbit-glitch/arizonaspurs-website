export type Match = {
  opponent: string;
  competition: string;
  date: string;       // ISO 8601 with offset — e.g. "2026-12-14T13:00:00-07:00"
  allDay: boolean;    // true when the calendar gives a date with no kickoff time
  venueLabel: string; // display string for the watch party location
  venueUrl: string;   // Google Maps link
};

// Every match is watched at Fibber Magee's, home or away, so the next-match
// venue line and Get Directions button always point there. The fixture
// calendar's own location is the stadium, which is not where fans go.
export const WATCH_PARTY_VENUE = {
  label: "Fibber Magee's Pub, Chandler AZ",
  url: "https://maps.google.com/?q=Fibber+Magees+1989+W+Elliot+Rd+Chandler+AZ+85224",
};
