import type { Metadata, ResolvingMetadata } from "next";
import ShopHero from "@/components/sections/ShopHero";
import ShopOptions from "@/components/sections/ShopOptions";

const description =
  "Arizona Spurs club merch: tees and sweatshirts online through Swagsta, and scarves and club shirts at Fibber Magee's on matchdays.";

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
