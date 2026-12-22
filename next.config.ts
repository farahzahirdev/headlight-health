import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    minimumCacheTTL: 0,
    qualities: [75, 90, 95],
  },
};

export default nextConfig;
