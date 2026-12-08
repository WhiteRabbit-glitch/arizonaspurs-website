import type { Metadata, ResolvingMetadata } from "next";
import ShopHero from "@/components/sections/ShopHero";
import ShopOptions from "@/components/sections/ShopOptions";

const description =
  "Purchase Arizona Spurs gear online and support the club: officially licensed tees, sweatshirts and hoodies, made to order through Swagsta.";

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return {
    title: "Shop | Arizona Spurs",
    description,
    openGraph: {
      ...(await parent).openGraph,
      title: "Shop | Arizona Spurs",
      description,
    },
  };
}

export default function ShopPage() {
  return (
    <main id="main-content">
      <ShopHero />
      <ShopOptions />
    </main>
  );
}
