/**
 * Wide (21:9) banner art per collection, used at the top of the shop page.
 *
 * Kept out of the `categories` table on purpose: banners are art direction, not
 * catalog data, and a collection created in /admin should not be blocked on
 * someone shooting a 21:9 crop. Anything not listed here falls back to the
 * collection's own square image.
 */
const BANNERS: Record<string, string> = {
  wellness: "/images/banners/wellness-self-care.webp",
  fragrances: "/images/banners/fragrances-perfume.webp",
  "home-living": "/images/banners/home-living.webp",
  jewelry: "/images/banners/pearls-fine-jewelry.webp",
  fashion: "/images/banners/fashion-accessories.webp",
  bedlinen: "/images/banners/bedlinen-sleep.webp",
};

export const SHOP_ALL_BANNER = "/images/banners/shop-all.webp";
export const TRADE_BANNER = "/images/banners/hotel-trade.webp";

/** Short line shown over the banner, under the collection name. */
const TAGLINES: Record<string, string> = {
  wellness: "The unhurried hour",
  fragrances: "Composed in Colombo",
  "home-living": "Quiet luxury, every room",
  jewelry: "Hand-strung, hand-set",
  fashion: "Linen, silk, and time",
  bedlinen: "For the best night of your week",
};

export function collectionBanner(slug?: string, fallback?: string): string {
  if (!slug) return SHOP_ALL_BANNER;
  return BANNERS[slug] ?? fallback ?? SHOP_ALL_BANNER;
}

export function collectionTagline(slug?: string): string {
  if (!slug) return "Six collections, one house";
  return TAGLINES[slug] ?? "From the maison";
}

/**
 * An editorial page listed beside a collection's sub-categories — in the
 * header menu, the shop chips and the shop-by-category tiles — without being a
 * shelf of products. Code, not catalogue data, for the same reason banners
 * are: it is a page someone designed, not something added in the dashboard.
 */
export type CollectionPage = {
  name: string;
  href: string;
  image: string;
  blurb: string;
  /** The small label beside it; "Feature" unless it says otherwise. */
  note?: string;
};

/**
 * Candles and diffusers are a Home & Living shelf (the client's tenth heading),
 * but the client lists them under Luxury Wellness too. A piece belongs to one
 * collection, so Wellness links across to that shelf rather than holding a copy.
 */
const CANDLES_HOME_SCENTS: CollectionPage = {
  name: "Candles & Home Scents",
  href: "/shop?category=home-living&sub=candles-home-scents",
  image: "/images/subcategories/candles-home-scents.webp",
  blurb: "Reed diffusers and candles that scent a room slowly, never all at once.",
  note: "In Home & Living",
};

/**
 * The three fragrance services from the client's Fragrance menu (Oct 29) —
 * booked, not bought, so they are sections of one appointment page rather
 * than shelves. They follow the five product headings, as in the client's list.
 */
const FRAGRANCE_SERVICES: CollectionPage[] = [
  {
    name: "Bespoke Perfume Creation",
    href: "/fragrance-experiences#bespoke",
    image: "/images/subcategories/bespoke-perfume-creation.webp",
    blurb: "A fragrance composed for you alone, with a perfumer, over a series of sittings.",
    note: "By appointment",
  },
  {
    name: "Fragrance Discovery Workshops",
    href: "/fragrance-experiences#workshops",
    image: "/images/subcategories/fragrance-discovery-workshops.webp",
    blurb: "An afternoon at the scent table — raw materials, blotters and a blend of your own to take home.",
    note: "By appointment",
  },
  {
    name: "Private Scent Consultations",
    href: "/fragrance-experiences#consultations",
    image: "/images/subcategories/private-scent-consultations.webp",
    blurb: "One hour, one guide, and the library — to find the scent that is already yours.",
    note: "By appointment",
  },
];

/**
 * Hospitality & Trade sits under Fine Bedlinen & Sleep Luxury — hotel linen is
 * the heart of a trade order — as well as having its own place in the header
 * (client question, Oct 29: "under Sleep Luxury, or a separate tab?" — both).
 */
export const HOSPITALITY_TRADE: CollectionPage = {
  name: "Hospitality & Trade",
  href: "/hotel-bulk",
  image: "/images/subcategories/hospitality-trade.webp",
  blurb: "Bedlinen, robes, amenities and signature scent for hotels, villas and spas, at volume pricing.",
  note: "For hotels & villas",
};

const PAGES: Record<string, CollectionPage[]> = {
  wellness: [
    CANDLES_HOME_SCENTS,
    {
      name: "Wellness Tourism – A Global Journey",
      href: "/wellness-tourism",
      image: "/images/subcategories/wellness-tourism.webp",
      blurb: "Ayurvedic retreats, spa sanctuaries and alpine resorts — and why Sri Lanka shines among them.",
    },
  ],
  fragrances: FRAGRANCE_SERVICES,
  bedlinen: [HOSPITALITY_TRADE],
};

export function collectionPages(slug?: string): CollectionPage[] {
  return slug ? (PAGES[slug] ?? []) : [];
}
