import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local UI review can build and serve on a different port without replacing
  // files that a running private narration preview is using.
  ...(process.env.CRYONEX_ISOLATED_PREVIEW === "1" ? { distDir: "dist" } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
