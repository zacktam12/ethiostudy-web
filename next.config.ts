import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: "http://23.22.146.215/api/v1/:path*",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      // {
      //   protocol: "http",
      //   hostname: "localhost",
      //   port: "3000",
      //   pathname: "/uploads/",
      // },
      // // EC2 local uploads (only if STORAGE_TYPE=local)
      // {
      //   protocol: "http",
      //   hostname: "23.22.146.215",
      //   pathname: "/uploads/",
      // },
      // R2 CDN (when STORAGE_TYPE=r2)
      {
        protocol: "https",
        hostname: "ethiostudy-cdn.oriemiobango.workers.dev",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
