import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Turbopack is enabled by default in Next.js 16
  // Path aliases are handled by tsconfig.json
  experimental: {
    turbopack: {
      root: __dirname,
    },
  },
};

export default nextConfig;
