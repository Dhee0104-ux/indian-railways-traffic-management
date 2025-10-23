import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export for Netlify
  output: 'export',
  
  // Disable trailing slash for better compatibility
  trailingSlash: false,
  
  // Images configuration for static export
  images: {
    unoptimized: true,
  },
  
  // Base path for deployment (if needed)
  // basePath: process.env.BASE_PATH || '',
  
  typescript: {
    ignoreBuildErrors: false,
  },
  
  reactStrictMode: true,
  
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
