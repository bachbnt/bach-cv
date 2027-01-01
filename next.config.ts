import type { NextConfig } from 'next';

const now = new Date();

const nextConfig: NextConfig = {
  // the month of the build: what the static HTML counts the years in software up to (`lib/query/use-career-years.ts`)
  env: {
    BUILD_MONTH: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
  },
  // A static site: Firebase Hosting serves `out/`. Content is read in the browser, so no server is needed.
  output: 'export',
  // parallel dev servers and builds can each use their own folder: NEXT_DIST_DIR=.next-name
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: { unoptimized: true },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
