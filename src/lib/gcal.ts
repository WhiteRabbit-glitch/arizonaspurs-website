import { WATCH_PARTY_VENUE, type Match } from "./match";

const CALENDAR_ID = process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_ID;
const API_KEY = process.env.GOOGLE_CALENDAR_API_KEY;

// Arizona does not observe daylight saving time, so the offset is fixed.
const ARIZONA_OFFSET = "-07:00";

// Watch party events can use our short format for richer hero display:
//   Title:    "Spurs vs Arsenal — Premier League"
// The event's location is ignored for the venue: the watch party is always
// at Fibber Magee's (see WATCH_PARTY_VENUE), even for away fixtures whose
// calendar location is the other team's stadium.
// Standard THFC fixture titles are also detected automatically:
//   "⚽️ Hull City v Tottenham Hotspur"
//   "⚽️ English League Cup: Liverpool v Tottenham Hotspur"
// For these, the competition comes from the event description, whose first
// segment names it ("Premier League | Watch live on…").

// Our display names for competitions the club calendar spells differently.
const KNOWN_COMPETITIONS: [RegExp, string][] = [
  [/carabao|efl cup|league cup/i, "Carabao Cup"],
  [/fa cup/i, "FA Cup"],
  [/champions league|\bucl\b/i, "Champions League"],
  [/europa|\buel\b/i, "Europa League"],
  [/conference league/i, "Conference League"],
  [/friendly|pre-?season/i, "Preseason Friendly"],
];

function knownCompetition(text: string): string | null {
  for (const [pattern, name] of KNOWN_COMPETITIONS) {
    if (pattern.test(text)) return name;
  }
  return null;
}

// First segment of the description, e.g. "Premier League" or
// "2026 Sydney Super Cup". Returns null when the description has no
// short leading label.
function competitionFromDescription(description?: string): string | null {
  if (!description) return null;
  const firstLine = description
    .replace(/<[^>]*>/g, " ")
    .split(/\r?\n/)[0]
    .split("|")[0]
    .trim();
  if (!firstLine || firstLine.length > 40) return null;
  return firstLine;
}

function competitionFor(title: string, description?: string): string {
  const fromDescription = competitionFromDescription(description);
  if (fromDescription) return knownCompetition(fromDescription) ?? fromDescription;
  return knownCompetition(title) ?? "Premier League";
}

// "⚽️ English League Cup: Liverpool v Tottenham Hotspur"
//   -> "⚽️ Liverpool v Tottenham Hotspur"
// Keeps the leading emoji so cup ties read like league fixtures.
function stripCompetitionPrefix(title: string): string {
  const m = title.match(/^([^\p{L}\p{N}]*)[^:]*:\s*(.+\s+vs?\.?\s+.+)$/u);
  return m ? m[1] + m[2] : title;
}

// "⚽️ Hull City" -> "Hull City". The club calendar puts an emoji in front of
// the home side's name, which would otherwise end up in the team name.
function cleanTeamName(name: string): string {
  return name.replace(/^[^\p{L}\p{N}]+/u, "").trim();
}

// All-day events carry a bare date ("2026-12-14"). Read it as an Arizona
// date, not midnight UTC, so it doesn't show as the evening before.
function eventStart(start: GoogleCalendarEvent["start"]): { iso: string; allDay: boolean } {
  if (start.dateTime) return { iso: start.dateTime, allDay: false };
  if (start.date) return { iso: `${start.date}T00:00:00${ARIZONA_OFFSET}`, allDay: true };
  return { iso: "", allDay: false };
}

export function parseEvent(event: GoogleCalendarEvent): Match | null {
  const raw = (event.summary ?? "").trim();
  const { iso: date, allDay } = eventStart(event.start);
  const venueLabel = WATCH_PARTY_VENUE.label;
  const venueUrl = WATCH_PARTY_VENUE.url;

  // Our watch party format: "Spurs vs Arsenal — Premier League"
  const dashParts = raw.split(" — ");
  if (dashParts.length >= 2) {
    const m = dashParts[0].match(/^Spurs\s+vs\s+(.+)$/i);
    if (m) {
      // Our own format names no home side; treat it as a home game.
      return { opponent: cleanTeamName(m[1]), isHome: true, competition: dashParts[1].trim(), date, allDay, venueLabel, venueUrl };
    }
  }

  // THFC fixture format: "Brentford v Tottenham Hotspur" or "Tottenham Hotspur vs Chelsea"
  const fixtureMatch = stripCompetitionPrefix(raw).match(/^(.+?)\s+vs?\.?\s+(.+)$/i);
  if (fixtureMatch) {
    // Fixtures list the home side first: "Hull City v Tottenham Hotspur" is away.
    const [, a, b] = fixtureMatch;
    const home = cleanTeamName(a);
    const away = cleanTeamName(b);
    const isTottenham = (s: string) => /tottenham|^spurs$/i.test(s);
    const isHome = isTottenham(home);
    const opponent = isHome ? away : isTottenham(away) ? home : null;
    if (opponent) {
      return {
        opponent,
        isHome,
        competition: competitionFor(raw, event.description),
        date,
        allDay,
        venueLabel,
        venueUrl,
      };
    }
  }

  return null;
}

async function fetchEvents(maxResults: number): Promise<GoogleCalendarEvent[] | null> {
  if (!CALENDAR_ID || !API_KEY) return null;

  const now = new Date().toISOString();
  const url =
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events` +
    `?key=${API_KEY}` +
    `&timeMin=${encodeURIComponent(now)}` +
    `&maxResults=${maxResults}` +
    `&orderBy=startTime` +
    `&singleEvents=true`;

  // A network failure should leave the page showing its empty state,
  // not fail the whole render.
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data: GoogleCalendarResponse = await res.json();
    return data.items ?? [];
  } catch {
    return null;
  }
}

export async function fetchNextMatch(): Promise<Match | null> {
  const items = await fetchEvents(20);
  for (const event of items ?? []) {
    const match = parseEvent(event);
    if (match) return match;
  }
  return null;
}

export type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string | null;
  location: string | null;
  allDay: boolean;
};

export async function fetchUpcomingMatches(limit = 40): Promise<CalendarEvent[]> {
  const items = await fetchEvents(limit);
  return (items ?? []).map((e) => {
    const { iso, allDay } = eventStart(e.start);
    return {
      id: e.id ?? `${e.start.dateTime ?? e.start.date}-${e.summary}`,
      title: e.summary ?? "Spurs Match",
      start: iso,
      end: e.end?.dateTime ?? e.end?.date ?? null,
      location: e.location ?? null,
      allDay,
    };
  });
}

export type GoogleCalendarEvent = {
  id?: string;
  summary?: string;
  description?: string;
  location?: string;
  start: { dateTime?: string; date?: string };
  end?: { dateTime?: string; date?: string };
};

type GoogleCalendarResponse = {
  items?: GoogleCalendarEvent[];
};
