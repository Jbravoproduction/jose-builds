import fs from "node:fs";
import path from "node:path";

/**
 * A free website preview built for a local business that has no website yet.
 * Added as data/sites/<slug>.json. Public facts only (Google listing). Never quote reviews word for word.
 */
export type SitePreview = {
  slug: string;
  business: string;
  trade: "tree" | "concrete" | "medspa";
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
  /** Their existing online booking page, if any (Square, Jane, Vagaro...). */
  booking?: string;
  address?: string;
  ownerFull?: string;
  credential?: string;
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
  medspa: { accent: "#b07a6e", soft: "#f7ece8", dark: "#2e1f24", label: "Medical Spa" },
} as const;

/** Free Unsplash photos and Pexels videos (free licenses) used as samples until the owner sends real job photos. */
const unsplash = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const TRADE = {
  tree: {
    hero: ["1781642945922-b9452456d658", "1765064519883-651c506ec70d", "1626828476637-5bd713ef9f22"].map((id) => unsplash(id)),
    gallery: [
      ["1781642945922-b9452456d658", "Cutting a big trunk down to size"],
      ["1765064519883-651c506ec70d", "Pruning a large tree from the harness"],
      ["1754321871548-61bdbc6f1506", "Trimming branches up high"],
      ["1765064520296-1e56ebb82e17", "Thinning a heavy canopy"],
      ["1626828476637-5bd713ef9f22", "Climbing in for a careful removal"],
      ["1765064520253-379fff8eee9e", "Shaping a mature tree"],
    ].map(([id, alt]) => ({ src: unsplash(id, 900), alt })),
    videos: [
      "https://videos.pexels.com/video-files/6167680/6167680-hd_1920_1080_30fps.mp4",
      "https://videos.pexels.com/video-files/4383276/4383276-hd_1920_1080_30fps.mp4",
    ],
    before: unsplash("1721486168037-aab8e6095f67", 1400),
    after: unsplash("1697623317093-7a50b4aaf676", 1400),
    beforeAfterCaption: "A fallen tree in the yard → cut up and ready to haul away.",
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
    hero: ["1685464196387-854858ce0f4f", "1685464196332-ed9c9da28d9a", "1574757987642-5755f0839101"].map((id) => unsplash(id)),
    gallery: [
      ["1685464196387-854858ce0f4f", "Placing concrete for a new slab"],
      ["1685464196332-ed9c9da28d9a", "Pouring with the right equipment"],
      ["1574757987642-5755f0839101", "Pouring a new path"],
      ["1685464197644-41d9b07e1e73", "Spreading and leveling the pour"],
      ["1685464197144-790d716b8649", "Finishing work on site"],
    ].map(([id, alt]) => ({ src: unsplash(id, 900), alt })),
    videos: [
      "https://videos.pexels.com/video-files/4135408/4135408-hd_1920_1080_30fps.mp4",
      "https://videos.pexels.com/video-files/10210999/10210999-uhd_2560_1440_30fps.mp4",
    ],
    before: unsplash("1742036953114-86479b041e81", 1400),
    after: unsplash("1633319987325-aae32f3d8dd3", 1400),
    beforeAfterCaption: "Cracked, broken concrete → a smooth new pour.",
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
  medspa: {
    hero: ["1785861485926-93a13556d656", "1785852790570-0d2858068c70", "1746708810803-722593e53772"].map((id) => unsplash(id)),
    /** Ordered to match the usual service list: neurotoxins, fillers, Sculptra/PRP, threads, microneedling, dermaplane. */
    gallery: [
      ["1746708810803-722593e53772", "Neurotoxin injection"],
      ["1785861084191-3600dfc2a6d6", "Dermal filler"],
      ["1785861378703-1c991c4548ef", "Injection near the eye"],
      ["1761819922656-d1b77eef49c0", "Thread lift"],
      ["1713085085470-fba013d67e65", "Skin treatment"],
      ["1552693673-1bf958298935", "Facial treatment"],
    ].map(([id, alt]) => ({ src: unsplash(id, 1200), alt })),
    videos: [] as string[],
    before: "",
    after: "",
    beforeAfterCaption: "",
    mood: unsplash("1540555700478-4be289fbecef"),
    close: unsplash("1555820585-c5ae44394b79"),
    jobs: ["Botox / Dysport", "Lip & dermal filler", "PDO threads", "Microneedling"],
    sizes: ["First visit", "Touch-up", "Need a consult"],
    stat: "Clients glowing",
    faq: [
      ["Is my first visit a consultation?", "Yes. We talk through your goals and build a plan before any treatment."],
      ["How long does Botox last?", "Usually about 3 to 4 months. We'll tell you when it's time for a touch-up."],
      ["Will I look natural?", "That's the goal every time: refreshed, never overdone."],
    ] as [string, string][],
  },
} as const;
