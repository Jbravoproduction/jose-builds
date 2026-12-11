import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/lab", destination: "/demos/lab/", permanent: false }];
  },
  async rewrites() {
    return [{ source: "/naomi", destination: "/naomi.html" }];
  },
};

export default nextConfig;
