import type { Metadata } from "next";
import BuildChat from "./build-chat";

export const metadata: Metadata = {
  title: "Build your website with Lab | The Website Lab",
  description: "Chat with Lab, our AI website builder. Answer a few questions and watch your business website get built in about a minute.",
};

export default async function BuildPage({ searchParams }: { searchParams: Promise<{ site?: string }> }) {
  const site = (await searchParams).site;
  return <BuildChat initialSite={site && /^[a-z0-9]{10}$/.test(site) ? site : undefined} />;
}
