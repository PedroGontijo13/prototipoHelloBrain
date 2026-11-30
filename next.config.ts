import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  async redirects() {
    return [
      { source: "/prototipo-2", destination: "/", permanent: false },
      { source: "/prototipo-2/produto/:handle", destination: "/produto/:handle", permanent: false },
    ];
  },
};

export default nextConfig;
