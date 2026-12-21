/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  experimental: {
    // Limit concurrent build work on shared hosting.
    cpus: 1,
    webpackMemoryOptimizations: true,
    optimizePackageImports: ["lucide-react", "motion", "radix-ui"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;

