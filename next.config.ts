import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: { position: "top-left" },
  turbopack: { root: __dirname },
};

export default nextConfig;
