import type { Metadata, ResolvingMetadata } from "next";
import EventsHero from "@/components/sections/EventsHero";
import MatchSchedule from "@/components/sections/MatchSchedule";
import VenueInfo from "@/components/sections/VenueInfo";
import { fetchNextMatch, fetchUpcomingMatches } from "@/lib/gcal";
import { fixtureSides } from "@/lib/match";

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return {
    title: "Events | Arizona Spurs",
    description:
      "Watch party schedule for Arizona Spurs — Tottenham Hotspur supporters club in Phoenix. Join us at Fibbers in Chandler for every match.",
    openGraph: {
      ...(await parent).openGraph,
      title: "Events | Arizona Spurs",
      description:
        "Watch party schedule for Arizona Spurs. Join us at Fibbers in Chandler for every match.",
    },
  };
}

export default async function EventsPage() {
  const [match, events] = await Promise.all([
    fetchNextMatch(),
    fetchUpcomingMatches(),
  ]);

  // Only describe a real fixture to search engines; with no match from the
  // calendar there is no event to list.
  const eventSchema = match && {
    "@context": "https://schema.org",
    "@type": "SocialEvent",
    name: `Spurs Watch Party — ${match.opponent}`,
    description: `Arizona Spurs watch party for ${fixtureSides(match).join(" vs ")} (${match.competition}). Join us at Fibber Magee's Pub in Chandler, AZ.`,
    startDate: match.allDay ? match.date.slice(0, 10) : match.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Fibber Magee's Pub",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1989 W Elliot Rd",
        addressLocality: "Chandler",
        addressRegion: "AZ",
        postalCode: "85224",
        addressCountry: "US",
      },
      url: match.venueUrl,
    },
    organizer: {
      "@type": "SportsOrganization",
      name: "Arizona Spurs",
      url: "https://www.arizonaspurs.com",
    },
    isAccessibleForFree: true,
  };

  return (
    <main id="main-content">
      {eventSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
        />
      )}
      <EventsHero match={match} />
      <MatchSchedule events={events} />
      <VenueInfo />
    </main>
  );
}
