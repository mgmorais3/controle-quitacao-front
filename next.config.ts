import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/usuario',
        destination: 'http://localhost:3001/usuario',
      },
    ];
  },
};

export default nextConfig;
