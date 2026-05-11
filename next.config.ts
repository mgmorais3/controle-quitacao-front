import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/usuario/:path*',
        destination: 'http://localhost:3001/usuario/:path*',
      },
    ];
  },
};

export default nextConfig;
