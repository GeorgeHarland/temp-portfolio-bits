import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['avatars.githubusercontent.com', 'raw.githubusercontent.com'], // Allow GitHub avatars and raw content
  },
};

export default nextConfig;