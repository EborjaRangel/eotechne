import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/blog/empleos-riesgo-agentes-ia-robots-2026",
        destination: "/blog/empleos-riesgo-agentes-ia-robots-2027",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
