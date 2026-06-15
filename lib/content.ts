/**
 * Central content + imagery for the Beleza by Mel homepage.
 *
 * Photography uses Unsplash placeholders chosen for a soft, editorial,
 * feminine mood. Swap the `photo` IDs below for Mel's own campaign
 * imagery before launch — every image degrades gracefully to a warm
 * champagne gradient if it fails to load.
 */

const UNSPLASH = "https://images.unsplash.com/photo-";

export function img(id: string, w = 1200, q = 80): string {
  return `${UNSPLASH}${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const brand = {
  name: "Beleza by Mel",
  tagline: "Enhancing Beauty, Effortlessly.",
  instagram: "https://www.instagram.com/belezabymel/",
  instagramHandle: "@belezabymel",
  email: "hello@belezabymel.com",
  phone: "+351 926 160 214",
  location: "By appointment only",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Book", href: "#book" },
];

export const heroImages = {
  main: "1487412947147-5cebf100ffc2",
  accent: "1620916566398-39f1143ab7be",
};

/**
 * Local brand photography. Drop the matching files into `public/images/`.
 * Until a file exists, each image falls back to the Unsplash placeholder
 * named alongside it, so the site always looks complete.
 */
export const localImages = {
  about: "/images/mel.jpg", // Mel's portrait (About section)
  lashes: "/images/lashes.jpg", // Lashes service photo
};

export const trust = [
  "Personalised Treatments",
  "Premium Beauty Expertise",
  "Trusted By Clients",
  "Natural-Looking Results",
];

type Service = {
  name: string;
  tagline: string;
  description: string;
  photo: string;
  /** Optional local image (preferred over the Unsplash placeholder) */
  localSrc?: string;
  items: string[];
};

export const services: Service[] = [
  {
    name: "Brows",
    tagline: "Shaped, defined, effortless.",
    description:
      "Bespoke brow design and lamination that frames your features with a soft, natural arch — tailored to your bone structure, never templated.",
    photo: "1560869713-7d0a29430803",
    items: ["Brow Lamination", "Shaping & Tint", "Bespoke Mapping"],
  },
  {
    name: "Lashes",
    tagline: "Lifted, fluttery, weightless.",
    description:
      "From a delicate natural lift to full volume sets — applied with precision for lashes that feel like your own, only more beautiful.",
    photo: "1583001931096-959e9a1a6223",
    localSrc: localImages.lashes,
    items: ["Lash Lift & Tint", "Classic Sets", "Volume Sets"],
  },
  {
    name: "Keratin",
    tagline: "Smooth, glossy, healthy.",
    description:
      "Nourishing keratin treatments that calm frizz and restore shine, leaving hair softer, healthier and beautifully manageable for months.",
    photo: "1560066984-138dadb4c035",
    items: ["Smoothing Treatment", "Frizz Repair", "Gloss Finish"],
  },
  {
    name: "Beauty Treatments",
    tagline: "Refreshed, radiant, you.",
    description:
      "Considered, results-driven treatments that enhance your natural glow — a quiet ritual of premium self-care, designed entirely around you.",
    photo: "1570172619644-dfd03ed5d881",
    items: ["Skin Refresh", "Tailored Rituals", "Glow Enhancement"],
  },
];

export const results = [
  {
    title: "Sculpted Brows",
    note: "Brow lamination & shaping",
    before: "1531123897727-8f129e1688ce",
    after: "1494790108377-be9c29b29330",
  },
  {
    title: "Lifted Lashes",
    note: "Lash lift & tint",
    before: "1517841905240-472988babdf9",
    after: "1544005313-94ddf0286df2",
  },
  {
    title: "Glossy, Smooth Hair",
    note: "Keratin smoothing treatment",
    before: "1492633423870-43d1cd2775eb",
    after: "1534528741775-53994a69daeb",
  },
];

export const metrics = [
  { value: "8+", label: "Years of Expertise" },
  { value: "2,000+", label: "Treatments Crafted" },
  { value: "98%", label: "Return for More" },
  { value: "5.0", label: "Average Rating" },
];

export const testimonials = [
  {
    quote:
      "Mel has the most incredible eye for detail. I left feeling completely myself — just more polished, more confident. I won't trust my brows to anyone else.",
    name: "Sofia R.",
    detail: "Brow Lamination",
    photo: "1438761681033-6461ffad8d80",
  },
  {
    quote:
      "The whole experience felt calm and luxurious from start to finish. My lashes look so natural that everyone assumes I was just born this way.",
    name: "Amara K.",
    detail: "Lash Lift & Tint",
    photo: "1534528741775-53994a69daeb",
  },
  {
    quote:
      "I've never had hair this smooth. Mel explained everything, took her time, and the results lasted for months. Genuinely premium care.",
    name: "Lena M.",
    detail: "Keratin Treatment",
    photo: "1502823403499-6ccfcf4fb453",
  },
];

export const reasons = [
  {
    title: "Personalised Attention",
    description:
      "Every appointment begins with you. Your features, your lifestyle, your goals — nothing is templated or rushed.",
  },
  {
    title: "Natural Results",
    description:
      "Enhancement, never transformation for its own sake. You'll always look like the most refined version of yourself.",
  },
  {
    title: "Premium Products",
    description:
      "Only carefully chosen, professional-grade products touch your skin, brows and lashes — quality you can feel.",
  },
  {
    title: "Detail-Focused Care",
    description:
      "Precision is everything. The difference is in the millimetres, and that's exactly where Mel's expertise lives.",
  },
  {
    title: "Comfortable Experience",
    description:
      "A calm, intimate space designed to feel like a quiet escape. You'll leave relaxed as much as refreshed.",
  },
];

export const instagramPosts = [
  "1596462502278-27bfdc403348",
  "1522337660859-02fbefca4702",
  "1512496015851-a90fb38ba796",
  "1620916566398-39f1143ab7be",
  "1570172619644-dfd03ed5d881",
  "1487412947147-5cebf100ffc2",
];

export const bookingServices = [
  "Brows",
  "Lashes",
  "Keratin",
  "Beauty Treatments",
  "Not sure yet — help me choose",
];
