"use client";

import Link from "next/link";
import {
  Cricket,
  Package,
  Ruler,
  Sliders,
  Storefront,
  Wrench,
} from "@phosphor-icons/react";

const pills = [
  { href: "/shop/bats", label: "Bats", icon: Cricket },
  { href: "/product/the-signature", label: "Custom Bat", icon: Sliders },
  { href: "/shop/gloves", label: "Batting Gloves", icon: Storefront },
  { href: "/shop/pads", label: "Pads", icon: Package },
  { href: "/tips", label: "Tips", icon: Ruler },
  { href: "/bundles", label: "Bundles", icon: Wrench },
];

export function QuickNavPills() {
  return (
    <section className="py-4 sm:py-6 bg-white border-b border-border lg:hidden">
      <div className="max-w-[1800px] mx-auto px-4">
        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-1">
          Jump to
        </p>
        <div className="flex snap-scroll-x gap-3 pb-1 -mx-1 px-1">
          {pills.map((pill) => (
            <div key={pill.href + pill.label} className="snap-scroll-item">
              <Link
                href={pill.href}
                className="flex flex-col items-center gap-2 min-w-[5.5rem] active:scale-95 transition-transform"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-white">
                  <pill.icon size={26} weight="regular" />
                </span>
                <span className="text-[11px] font-semibold text-zinc-700 text-center leading-tight">
                  {pill.label}
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
