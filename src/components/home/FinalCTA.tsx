"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { TiltCard } from "@/components/ui/TiltCard";

const stackImages = [
  {
    src: "/images/products/the-monarch/monarch-01.jpg",
    alt: "The Monarch bat",
    label: "The Monarch",
  },
  {
    src: "/images/products/gloves/players-01.jpg",
    alt: "Players Edition gloves",
    label: "Pro gloves",
  },
];

export function FinalCTA() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden bg-zinc-950">
      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-warm mb-4">
              Your next innings starts here
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              Step up to the crease with confidence
            </h2>
            <p className="mt-3 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
              Step up with gear tested by sponsored athletes — Grade 1 English
              willow bats, gloves, and pads.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-zinc-950 font-semibold rounded-xl hover:bg-zinc-100 transition-colors active:scale-[0.98] w-full sm:w-auto"
              >
                Shop the collection
                <ArrowRight size={18} weight="bold" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/5 transition-colors active:scale-[0.98] w-full sm:w-auto"
              >
                Get sizing help
              </Link>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 mx-auto w-full max-w-sm lg:max-w-none">
            <TiltCard intensity={12}>
              <div className="relative pb-8 pr-8">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/25 bg-white z-10">
                  <Image
                    src={stackImages[0].src}
                    alt={stackImages[0].alt}
                    fill
                    className="object-contain object-center p-4"
                    sizes="(max-width: 1024px) 80vw, 40vw"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white text-sm font-semibold">
                      {stackImages[0].label}
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 w-[52%] aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white/30 bg-white z-20 rotate-6">
                  <Image
                    src={stackImages[1].src}
                    alt={stackImages[1].alt}
                    fill
                    className="object-cover"
                    sizes="40vw"
                  />
                </div>
              </div>
            </TiltCard>
            <div className="absolute -bottom-2 left-0 lg:-bottom-4 lg:-left-4 bg-white rounded-2xl px-5 py-3 shadow-xl z-30">
              <p className="text-xs text-zinc-500 font-medium">Team ZA</p>
              <p className="text-lg font-bold text-brand">Athlete-tested</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
