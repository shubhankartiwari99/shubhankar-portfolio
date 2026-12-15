import type { NextConfig } from "next";

const removedProjects = [
  "song-recommender-system",
  "headlines-text-generation",
  "trigger-word-detection",
  "face-recognition-system",
  "estadisticos",
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      {
        source: "/projects/ai-quality-assurance-financial-services",
        destination: "/projects/auto-regeneration-policy",
        permanent: true,
      },
      { source: "/projects/kaggle-portfolio", destination: "/", permanent: true },
      ...removedProjects.map((slug) => ({
        source: `/projects/${slug}`,
        destination: "/projects#earlier",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
