import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/peacebuilding", destination: "/our-work", permanent: true },
      { source: "/donate", destination: "/get-involved#donation", permanent: true },
    ];
  },
};

export default nextConfig;
