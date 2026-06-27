import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow importing from @react-three packages
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
