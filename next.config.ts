import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['@google/generative-ai', 'groq-sdk'],
  reactStrictMode: true,
};

export default nextConfig;
