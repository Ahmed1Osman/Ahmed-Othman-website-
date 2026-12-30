import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      { source: '/projects/hakeem-7b', destination: '/projects', permanent: false },
      ...['ai-lead-qualification', 'ai-customer-support', 'invoice-processing', 'content-repurposing'].map((slug) => ({
        source: `/automation/${slug}`,
        destination: '/automation',
        permanent: false,
      })),
    ];
  },
  async rewrites() {
    return [{ source: '/ahmed-othman-ai-engineer.jpg', destination: '/profile.jpeg' }];
  },
};

export default nextConfig;
