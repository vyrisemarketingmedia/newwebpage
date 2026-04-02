import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.110", "192.168.0.103"],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
