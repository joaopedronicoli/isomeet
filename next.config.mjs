/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "isomeet.pelg.com.br",
      },
    ],
  },
  async rewrites() {
    if (process.env.NODE_ENV === "production") {
      return [
        {
          source: "/uploads/:path*",
          destination: "/api/files/:path*",
        },
      ];
    }
    return [];
  },
};

export default nextConfig;
