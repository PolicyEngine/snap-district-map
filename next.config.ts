import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH !== undefined
  ? process.env.NEXT_PUBLIC_BASE_PATH
  : '/us/snap-district-map';

const publicUrl = 'https://www.policyengine.org/us/snap-district-map';
const directVisit = [
  {
    type: 'header' as const,
    key: 'x-forwarded-host',
    value: 'snap-district-map\\.vercel\\.app',
  },
];

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    return [
      // The host root is outside the configured base path.
      {
        source: '/',
        basePath: false,
        has: directVisit,
        destination: publicUrl,
        permanent: true,
      },
      // Send the bare base path directly to the URL without a trailing slash.
      {
        source: '/',
        has: directVisit,
        destination: publicUrl,
        permanent: true,
      },
      {
        source: '/:path*',
        has: directVisit,
        destination: `${publicUrl}/:path*`,
        permanent: true,
      },
    ];
  },
  // recharts and react-simple-maps depend on browser-only APIs; transpile via
  // Next to avoid ESM/CJS mismatch errors during build.
  transpilePackages: ['recharts', 'react-simple-maps'],
  // Pin the workspace root so Turbopack does not silently pick up a stray
  // lockfile from a parent directory during local development or CI.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
