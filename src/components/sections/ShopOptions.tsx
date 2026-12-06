import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SHOP_URL, matchdayItems } from "@/lib/shop";

export default function ShopOptions() {
  return (
    <section aria-label="Ways to buy club merch" className="bg-white px-6 py-24">
      <div className="mx-auto flex max-w-[900px] flex-col gap-20">

        {/* Online store */}
        <article
          aria-labelledby="shop-online-heading"
          className="grid grid-cols-1 items-center gap-10 border-t-2 border-gold pt-10 md:grid-cols-2"
        >
          <div className="order-2 md:order-1">
            <p className="section-label mb-5 text-spurs-navy/70">Online</p>
            <h2
              id="shop-online-heading"
              className="font-josefin text-3xl font-bold uppercase tracking-wide text-spurs-navy"
            >
              The Arizona Spurs Store
            </h2>
            <p className="mt-6 font-josefin text-base leading-relaxed text-near-black/75">
              Arizona Spurs tees, sweatshirts and hoodies in a range of club
              designs. Swagsta prints each order and ships it to you, and the
              apparel is officially licensed for Tottenham Hotspur supporters
              clubs.
            </p>
            <a href={SHOP_URL} className="shop-cta mt-8">
              Shop online at Swagsta
            </a>
            <p className="mt-3 font-josefin text-sm text-near-black/70">
              You&apos;ll check out on Swagsta&apos;s site.
            </p>
          </div>

          <div className="order-1 flex flex-col items-center gap-6 bg-spurs-navy px-8 py-10 text-center md:order-2">
            <Image src="/mark-white.svg" alt="" width={48} height={66} className="h-16 w-auto" />
            <ul className="flex flex-col gap-3 font-josefin text-sm uppercase tracking-[0.14em] text-white" role="list">
              <li>Made to order</li>
              <li aria-hidden="true" className="mx-auto h-px w-10 bg-gold" />
              <li>Printed in the USA</li>
              <li aria-hidden="true" className="mx-auto h-px w-10 bg-gold" />
              <li>Men&apos;s, unisex and youth</li>
            </ul>
          </div>
        </article>

        {/* Matchday merch */}
        <article
          aria-labelledby="shop-matchday-heading"
          className="flex flex-col gap-8 border-t-2 border-gold pt-10"
        >
          <div>
            <p className="section-label mb-5 text-spurs-navy/70">At Fibbers</p>
            <h2
              id="shop-matchday-heading"
              className="font-josefin text-3xl font-bold uppercase tracking-wide text-spurs-navy"
            >
              Scarves and Club Shirts
            </h2>
            <p className="mt-6 max-w-[620px] font-josefin text-base leading-relaxed text-near-black/75">
              Our 2026/27 scarves and limited-run club shirts are sold on
              matchdays. Ask a board member in the library at Fibber Magee&apos;s.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            <Image
              src="/announcement-assets/arizona-spurs-limited-run-shirt.jpg"
              alt="Navy limited-run Arizona Spurs T-shirt with the club crest on the front and To Dare Is To Do on the back"
              width={973}
              height={1406}
              sizes="(min-width: 640px) 220px, 60vw"
              className="mx-auto h-auto w-3/5 sm:w-full"
            />
          <Image
            src="/images/shop/scarves-2026-27.jpg"
            alt="Arizona Spurs 2026/27 scarf designs, one reading Arizona Spurs and one reading To Dare Is To Do"
            width={1920}
            height={454}
            sizes="(min-width: 948px) 660px, 100vw"
            className="h-auto w-full"
          />
          </div>

          <table className="w-full max-w-[520px] font-josefin text-base text-spurs-navy">
            <caption className="sr-only">Matchday prices</caption>
            <thead>
              <tr className="border-b border-spurs-navy/15 text-left text-xs uppercase tracking-[0.14em] text-spurs-navy/70">
                <th scope="col" className="py-3 font-semibold">Item</th>
                <th scope="col" className="py-3 font-semibold">Cash</th>
                <th scope="col" className="py-3 font-semibold">Card</th>
              </tr>
            </thead>
            <tbody>
              {matchdayItems.map((item) => (
                <tr key={item.name} className="border-b border-spurs-navy/10">
                  <th scope="row" className="py-3 pr-4 text-left font-semibold">{item.name}</th>
                  <td className="py-3 pr-4">{item.cash}</td>
                  <td className="py-3">{item.card}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <Link
            href="/events"
            className="inline-flex min-h-11 items-center gap-2 self-start font-josefin text-sm font-semibold uppercase tracking-[0.12em] text-spurs-navy underline-offset-4 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-spurs-navy"
          >
            See the next watch party
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </article>

        <p className="text-center font-josefin text-xs uppercase tracking-[0.15em] text-spurs-navy/70">
          Arizona Spurs is a 501(c)(7) nonprofit social club.
          Merch sales go back into club operations and community initiatives.
        </p>
      </div>
    </section>
  );
}
