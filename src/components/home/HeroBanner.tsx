import Image from "next/image";
import Link from "next/link";

export function HeroBanner() {
  return (
    <section className="relative w-full min-w-0 max-w-full bg-black overflow-hidden">
      <Link
        href="/shop"
        className="group relative block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-label="Shop now — cricket gear that moves with you"
      >
        {/* Phone */}
        <div className="relative w-full sm:hidden aspect-[576/1024] max-h-[min(88vh,760px)]">
          <Image
            src="/images/hero/next-innings-banner-mobile.jpg"
            alt="ZA Cricket — More than gear, made for next innings. Cricket gear that moves with you."
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>

        {/* Tablet and desktop */}
        <div className="relative hidden sm:block w-full aspect-[1024/454] max-h-[min(72vh,620px)] min-h-[280px]">
          <Image
            src="/images/hero/next-innings-banner.jpg"
            alt="ZA Cricket — More than gear, made for next innings. Cricket gear that moves with you."
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <span className="sr-only">Shop Now</span>
      </Link>
    </section>
  );
}
