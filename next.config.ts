import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Keep file tracing scoped to this project, even when it is checked out
  // inside a larger workspace that has its own lockfile.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
