/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  devIndicators: false,
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: `images.unsplash.com`,

      },
      {
        protocol: "https",
        hostname: "vai.placehold.com",
      }
    ]
  }
};

export default nextConfig;
