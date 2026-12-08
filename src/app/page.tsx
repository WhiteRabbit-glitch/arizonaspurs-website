import Hero from "@/components/sections/Hero";
import ShopBand from "@/components/sections/ShopBand";
import CoreValues from "@/components/sections/CoreValues";
import NextMatch from "@/components/sections/NextMatch";
import Partners from "@/components/sections/Partners";
import NewsletterCTA from "@/components/sections/NewsletterCTA";
import { fetchNextMatch } from "@/lib/gcal";

export default async function Home() {
  const match = await fetchNextMatch();

  return (
    <main id="main-content">
      <Hero />
      <ShopBand />
      <CoreValues />
      <NextMatch match={match} />
      <Partners />
      <NewsletterCTA />
    </main>
  );
}
