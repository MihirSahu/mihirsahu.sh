import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the reviewed Troupe documents without the React shell or scripts.
  async rewrites() {
    return [
      { source: "/troupe/privacy", destination: "/troupe/privacy/index.html" },
      { source: "/troupe/support", destination: "/troupe/support/index.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/troupe/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
        pathname: "/b/isbn/**",
      },
    ],
  },
};

export default nextConfig;
