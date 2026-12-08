import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { SHOP_URL, featuredItems } from "@/lib/shop";

// Every Swagsta link opens in a new tab so visitors keep the club site open.
const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function ShopOptions() {
  return (
    <section aria-label="Arizona Spurs store" className="bg-white px-6 py-24">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-20">

        {/* Online store */}
        <article
          aria-labelledby="shop-online-heading"
          className="grid grid-cols-1 items-center gap-10 border-t-2 border-gold pt-10 md:grid-cols-2"
        >
          <div className="order-2 md:order-1">
            <p className="section-label mb-5 text-spurs-navy/70">Online Store</p>
            <h2
              id="shop-online-heading"
              className="font-josefin text-3xl font-bold uppercase tracking-wide text-spurs-navy"
            >
              The Arizona Spurs Store
            </h2>
            <p className="mt-6 font-josefin text-base leading-relaxed text-near-black/75">
              Arizona Spurs tees, sweatshirts and hoodies in a range of club
              designs, officially licensed for Tottenham Hotspur supporters
              clubs. Swagsta prints each order in 3 to 5 days and ships it to
              your door.
            </p>
            <a href={SHOP_URL} {...newTab} className="shop-cta mt-8">
              Shop online at Swagsta
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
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

        {/* A few designs from the store */}
        <article aria-labelledby="shop-featured-heading" className="flex flex-col gap-10 border-t-2 border-gold pt-10">
          <div>
            <p className="section-label mb-5 text-spurs-navy/70">From the Store</p>
            <h2
              id="shop-featured-heading"
              className="font-josefin text-3xl font-bold uppercase tracking-wide text-spurs-navy"
            >
              A Few Club Designs
            </h2>
          </div>

          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4" role="list">
            {featuredItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  {...newTab}
                  className="group flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-spurs-navy"
                >
                  <div className="aspect-square overflow-hidden bg-cream">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={600}
                      height={600}
                      sizes="(min-width: 768px) 230px, 45vw"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <span className="font-josefin text-sm font-semibold uppercase tracking-[0.1em] text-spurs-navy group-hover:underline">
                    {item.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a href={SHOP_URL} {...newTab} className="shop-cta self-start">
            See every design
            <ExternalLink size={16} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </article>

        <p className="text-center font-josefin text-xs uppercase tracking-[0.15em] text-spurs-navy/70">
          Every purchase supports Arizona Spurs, a 501(c)(7) nonprofit social club.
        </p>
      </div>
    </section>
  );
}
