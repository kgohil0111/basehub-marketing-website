import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [
    { source: "/contact-us", destination: "/contact", permanent: true },
    { source: "/ask-ai-rag", destination: "/ask-ai", permanent: true },
    { source: "/pricing", destination: "/packages", permanent: true },
  ],
};

export default nextConfig;
