import Hero from "@/components/sections/Hero";
import CharityDrive from "@/components/sections/CharityDrive";
import CoreValues from "@/components/sections/CoreValues";
import NextMatch from "@/components/sections/NextMatch";
import Partners from "@/components/sections/Partners";
import NewsletterCTA from "@/components/sections/NewsletterCTA";
import { fetchNextMatch } from "@/lib/gcal";
import { fallbackMatch } from "@/lib/match";
import { isCharityDriveLive } from "@/lib/charityDrive";

export default async function Home() {
  const match = (await fetchNextMatch()) ?? fallbackMatch;

  return (
    <main id="main-content">
      <Hero />
      {isCharityDriveLive() && <CharityDrive />}
      <CoreValues />
      <NextMatch match={match} />
      <Partners />
      <NewsletterCTA />
    </main>
  );
}
