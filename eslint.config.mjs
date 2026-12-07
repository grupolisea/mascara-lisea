/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/hub/:path*",
        destination: "https://34-67-11-70.sslip.io/:path*",
      },
    ];
  },
};

export default nextConfig;
