import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "marsit.uz",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "img.hhcdn.ru",
        pathname: "/**",
      },
    ],
    qualities: [75, 85, 90, 100],
  },
};

export default nextConfig;
