import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CricketToolkit } from "@/components/home/CricketToolkit";
import { PitchGuide } from "@/components/home/PitchGuide";

export const metadata: Metadata = {
  title: "Tips & Toolkit",
  description:
    "ZA Cricket player toolkit — bat weight guide, care tips, and pitch gear picks.",
};

export default function TipsPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-warm mb-4">
            Player guides
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] max-w-3xl">
            Tips & Toolkit
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
            Practical bat-weight advice, care tips, and gear picks for the
            surfaces you play on.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop/bats"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition-colors"
            >
              Shop bats
              <ArrowRight size={16} weight="bold" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Ask for sizing help
            </Link>
          </div>
        </div>
      </section>

      <CricketToolkit />
      <PitchGuide />
    </div>
  );
}
