"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { HERO_AUTOPLAY_MS, heroSlides } from "@/data/heroSlides";

export function HeroBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);
  const count = heroSlides.length;
  const slide = heroSlides[index] ?? heroSlides[0];

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);
  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, HERO_AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
    setPaused(true);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (touchStartX.current == null) return;
    touchDeltaX.current = (e.touches[0]?.clientX ?? 0) - touchStartX.current;
  };

  const onTouchEnd = () => {
    if (touchStartX.current == null) {
      setPaused(false);
      return;
    }
    const delta = touchDeltaX.current;
    touchStartX.current = null;
    touchDeltaX.current = 0;
    if (Math.abs(delta) >= 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
    setPaused(false);
  };

  return (
    <section
      className="relative w-full min-w-0 max-w-full bg-white overflow-hidden"
      aria-roledescription="carousel"
      aria-label="ZA Cricket hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div
        className="relative w-full"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <Link
          href="/shop"
          className="group relative block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
          aria-label={`${slide.alt} Shop now`}
        >
          {/* Phone — portrait creative */}
          <div className="relative w-full sm:hidden aspect-[819/1024] max-h-[min(88vh,820px)]">
            {heroSlides.map((item, i) => (
              <Image
                key={item.mobile}
                src={item.mobile}
                alt={item.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover object-top transition-opacity duration-500 ${
                  i === index
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
                aria-hidden={i !== index}
              />
            ))}
          </div>

          {/* Tablet and desktop — landscape creative */}
          <div className="relative hidden sm:block w-full aspect-[1024/426] max-h-[min(72vh,640px)] min-h-[280px]">
            {heroSlides.map((item, i) => (
              <Image
                key={item.desktop}
                src={item.desktop}
                alt={item.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover object-center transition-opacity duration-500 ${
                  i === index
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
                aria-hidden={i !== index}
              />
            ))}
          </div>

          <span className="sr-only">Shop Now</span>
        </Link>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white/90 border border-zinc-200 text-zinc-900 shadow-sm hover:bg-white transition-colors"
            >
              <CaretLeft size={20} weight="bold" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white/90 border border-zinc-200 text-zinc-900 shadow-sm hover:bg-white transition-colors"
            >
              <CaretRight size={20} weight="bold" />
            </button>

            <div
              className="absolute bottom-3 sm:bottom-4 inset-x-0 z-10 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Hero slides"
            >
              {heroSlides.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}: ${item.alt}`}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? "w-6 bg-zinc-950"
                      : "w-2 bg-zinc-950/30 hover:bg-zinc-950/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {count}: {slide.alt}
      </p>
    </section>
  );
}
