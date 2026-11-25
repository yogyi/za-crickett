export type HeroSlide = {
  id: string;
  alt: string;
  desktop: string;
  mobile: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "big-stage",
    alt: "ZA Cricket — Built for the big stage.",
    desktop: "/images/hero/carousel/big-stage-desktop.jpg",
    mobile: "/images/hero/carousel/big-stage-mobile.jpg",
  },
  {
    id: "own-crease",
    alt: "ZA Cricket — Own the crease.",
    desktop: "/images/hero/carousel/own-crease-desktop.jpg",
    mobile: "/images/hero/carousel/own-crease-mobile.jpg",
  },
  {
    id: "time-it",
    alt: "ZA Cricket — Time it. Play it.",
    desktop: "/images/hero/carousel/time-it-desktop.jpg",
    mobile: "/images/hero/carousel/time-it-mobile.jpg",
  },
  {
    id: "every-shot",
    alt: "ZA Cricket — Every shot, signed ZA.",
    desktop: "/images/hero/carousel/every-shot-desktop.jpg",
    mobile: "/images/hero/carousel/every-shot-mobile.jpg",
  },
  {
    id: "run-it-back",
    alt: "ZA Cricket — Run it back.",
    desktop: "/images/hero/carousel/run-it-back-desktop.jpg",
    mobile: "/images/hero/carousel/run-it-back-mobile.jpg",
  },
];

export const HERO_AUTOPLAY_MS = 8000;
