import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // reactCompiler: true,
  reactCompiler: true,
  reactStrictMode: true,
  // Moved out of experimental and into the top-level config
  serverExternalPackages: ["puppeteer", "yahoo-finance2"],
};

export default nextConfig;