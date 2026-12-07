import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@credigit/web-ui"],
  reactStrictMode: true,
  devIndicators: false,
};

export default nextConfig;
