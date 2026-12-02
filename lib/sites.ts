import fs from "node:fs";
import path from "node:path";

/**
 * A free website preview built for a local business that has no website yet.
 * Added as data/sites/<slug>.json. Public facts only (Google listing). Never quote reviews word for word.
 */
export type SitePreview = {
  slug: string;
  business: string;
  trade: "tree" | "concrete";
  city: string;
  phone: string; // E.164, e.g. +15155551234
  rating: number;
  reviews: number;
  owner?: string; // first name, only when customers name the owner in reviews
  tagline: string;
  services: { name: string; text: string }[];
  /** Strengths customers mention again and again, written in our own words. */
  strengths: string[];
  areas: string[];
  hours?: string;
  created: string;
};

const DIR = path.join(process.cwd(), "data", "sites");

export function allSites(): SitePreview[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as SitePreview);
}

export function getSite(slug: string): SitePreview | undefined {
  return allSites().find((s) => s.slug === slug);
}

export function prettyPhone(e164: string) {
  const d = e164.replace(/\D/g, "").slice(-10);
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export const THEME = {
  tree: { accent: "#2f6b3a", soft: "#e8f1e9", dark: "#16301b", label: "Tree Service" },
  concrete: { accent: "#b4691f", soft: "#f6ede3", dark: "#26221f", label: "Concrete" },
} as const;

/** Free Unsplash photos (Unsplash License) used as samples until the owner sends real job photos. */
const unsplash = (id: string, w = 1600) => `https://unsplash.com/photos/${id}/download?w=${w}`;

export const TRADE = {
  tree: {
    hero: ["DZJ3XHuqD1E", "oqYrgDrs9Xk", "gD3RgatPHsE"].map((id) => unsplash(id)),
    gallery: [
      ["DZJ3XHuqD1E", "Cutting a large trunk down to size"],
      ["oqYrgDrs9Xk", "Pruning a big tree from the harness"],
      ["PKDwV90qna8", "Trimming branches off the roofline"],
      ["gD3RgatPHsE", "Shaping a mature tree"],
      ["ChgvIm7GtzU", "Clearing a storm-damaged tree"],
      ["KBiETehYWdU", "Thinning a heavy canopy"],
    ].map(([id, alt]) => ({ src: unsplash(id, 900), alt })),
    jobs: ["Tree removal", "Trimming", "Storm damage", "Stump grinding"],
    sizes: ["Small (under 20 ft)", "Medium (20–40 ft)", "Large (40 ft+)", "Several trees"],
    stat: "Trees down safely",
    faq: [
      ["Do you give free estimates?", "Yes. Text us a photo of the tree and we'll get back to you with a quote, or come take a look in person."],
      ["Do you handle emergencies after storms?", "Yes. If a tree or limb comes down on your house, car or fence, call us and we'll get there as fast as we can."],
      ["Do you clean up afterwards?", "Every time. Branches, logs and debris are hauled away and your yard is left clean."],
      ["Are you insured?", "Ask us for our insurance details with your quote."],
    ] as [string, string][],
  },
  concrete: {
    hero: ["L3jkxfr-MnA", "PdJL3BbMjeg", "nZZfP9QiQ6w"].map((id) => unsplash(id)),
    gallery: [
      ["L3jkxfr-MnA", "Placing concrete for a new slab"],
      ["PdJL3BbMjeg", "Pouring with the right equipment"],
      ["rnqRdfYyywM", "A finished, level slab"],
      ["nZZfP9QiQ6w", "Hand-finishing the surface"],
      ["TtX79Vkm8gs", "Pouring a new path"],
      ["YbWBs64I0cI", "On the job, rain or shine"],
    ].map(([id, alt]) => ({ src: unsplash(id, 900), alt })),
    jobs: ["Driveway", "Patio", "Sidewalk / steps", "Garage floor / slab"],
    sizes: ["Small repair", "1-car size", "2-car size", "Big project"],
    stat: "Pours that last",
    faq: [
      ["Do you give free estimates?", "Yes. Text us a photo and rough measurements and we'll get back to you with a quote, or come measure in person."],
      ["How long does a driveway take?", "Many tear-outs and pours are done in a day or two. We'll give you a clear timeline with your quote."],
      ["Do you remove the old concrete?", "Yes. We tear out, haul away the old concrete and pour the new one."],
      ["What about drainage?", "We slope everything so water runs away from your house and garage."],
    ] as [string, string][],
  },
} as const;
