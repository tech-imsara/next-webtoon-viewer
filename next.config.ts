import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Keep server actions sized for a demo; no uploads are used here.
    serverActions: { bodySizeLimit: "1mb" },
  },
};

export default nextConfig;
