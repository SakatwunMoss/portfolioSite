import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "d9rd7e11a18ii.cloudfront.net" },
      { protocol: "https", hostname: "koukan-buhin.com" },
      { protocol: "https", hostname: "earphone-compare.com" },
      { protocol: "https", hostname: "ramen-compare.com" },
    ],
  },
};

export default nextConfig;
