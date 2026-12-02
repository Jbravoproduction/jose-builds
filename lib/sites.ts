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
