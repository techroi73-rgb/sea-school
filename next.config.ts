import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    qualities: [75, 90, 95],
    localPatterns: [
      { pathname: "/media/**" },
      { pathname: "/crest.png" },
      { pathname: "/astronaut.png" },
      { pathname: "/robot-scout.png" },
      { pathname: "/25-years-logo.png" },
      { pathname: "/principal-asha.jpg" },
      { pathname: "/excellent-infrastructure.jpg" },
    ],
    minimumCacheTTL: 86400,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/toppers.html",
        destination: "/2022-23-results.html",
        permanent: true,
      },
      {
        source: "/toppers1.html",
        destination: "/2023-24-results.html",
        permanent: true,
      },
    ];
  },
};
export default config;
