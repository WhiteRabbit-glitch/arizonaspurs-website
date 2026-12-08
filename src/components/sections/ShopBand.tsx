import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SHOP_URL, featuredItems } from "@/lib/shop";

// Home page band for the club shop. It sits right under the hero so phone
// visitors, whose menu is behind the hamburger icon, still see the shop.
export default function ShopBand() {
  return (
    <section aria-labelledby="shop-band-heading" className="bg-white px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
        <div className="mx-auto w-full max-w-[160px] md:max-w-[260px]">
          <Image
            src={featuredItems[0].image}
            alt={featuredItems[0].alt}
            width={600}
            height={600}
            sizes="(min-width: 768px) 260px, 160px"
            className="h-auto w-full"
          />
        </div>

        <div className="text-center md:text-left">
          <p className="section-label mb-5 justify-center text-spurs-navy/70 md:justify-start">
            Club Shop
          </p>
          <h2
            id="shop-band-heading"
            className="font-josefin text-3xl font-bold uppercase tracking-wide text-spurs-navy md:text-4xl"
          >
            Wear Your Support
          </h2>
          <div aria-hidden="true" className="mx-auto my-6 h-px w-16 bg-gold md:mx-0" />
          <p className="font-josefin text-base leading-relaxed text-near-black/75">
            Purchase Arizona Spurs gear online and support the club. Tees,
            sweatshirts and hoodies are made to order and shipped to your door.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="shop-cta">
              Shop online at Swagsta
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <Link
              href="/shop"
              className="inline-flex min-h-11 items-center gap-2 font-josefin text-sm font-semibold uppercase tracking-[0.12em] text-spurs-navy underline-offset-4 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-spurs-navy"
            >
              See the shop
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
