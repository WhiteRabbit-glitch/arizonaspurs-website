// Arizona Spurs merch comes two ways, kept apart on the Shop page:
// - Online: the club's Swagsta collection (officially licensed supporters
//   club apparel, made to order). Swagsta offers a link only, no embed or
//   product feed, so the site links out.
// - Match days only: scarves and limited-run club T-shirts, sold in person
//   at Fibber Magee's and never online. Prices are from the November 2026
//   club newsletter.
//
// Store facts and the featured items below come from the collection page
// itself (checked Dec 7, 2026): made to order, designed and printed in the
// USA, a 3 to 5 day print time plus shipping, and Mens, Unisex and Youth fits.
// Product photos load from Swagsta's own image host (see next.config.ts).

export const SHOP_URL =
  "https://swagsta.com/collections/arizona-spurs-supporters-club-apparel";

export type FeaturedItem = {
  name: string;
  href: string;
  image: string;
  alt: string;
};

export const featuredItems: FeaturedItem[] = [
  {
    name: "COYS Tee",
    href: "https://swagsta.com/products/arizona-spurs-unisex-apparel-tees-arizona-spurs-ultimate-ring-spun-unisex-t-shirt-11395",
    image: "https://swagsta.com/cdn/shop/files/11395-indigo_heather.png",
    alt: "Indigo heather Arizona Spurs COYS T-shirt with the cockerel crest",
  },
  {
    name: "Official Tee",
    href: "https://swagsta.com/products/arizona-spurs-unisex-apparel-tees-arizona-spurs-ultimate-ring-spun-unisex-t-shirt-11388",
    image:
      "https://swagsta.com/cdn/shop/files/11388-athletic_heather_f4073604-9dab-4a6e-9241-ae9c808e77d0.png",
    alt: "Grey Arizona Spurs T-shirt with the official supporters club badge",
  },
  {
    name: "To Dare Is To Do Tee",
    href: "https://swagsta.com/products/arizona-spurs-unisex-apparel-tees-arizona-spurs-ultimate-ring-spun-unisex-t-shirt-11387",
    image: "https://swagsta.com/cdn/shop/files/11387-indigo_heather.png",
    alt: "Indigo heather T-shirt reading To Dare Is To Do with the cockerel crest",
  },
  {
    name: "Fan Wear Tee",
    href: "https://swagsta.com/products/arizona-spurs-unisex-apparel-tees-arizona-spurs-ultimate-ring-spun-unisex-t-shirt-11390",
    image:
      "https://swagsta.com/cdn/shop/files/11390-athletic_heather_a65e4016-ae6e-46b5-9a72-05ae46f76178.png",
    alt: "Grey T-shirt reading Arizona Spurs with the cockerel crest",
  },
];

export const matchdayItems = [
  { name: "2026/27 scarf", cash: "$16", card: "$17" },
  { name: "Limited-run club T-shirt", cash: "$25", card: "$26" },
];
