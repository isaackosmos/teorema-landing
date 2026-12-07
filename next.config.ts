import type { NextConfig } from "next";

// The old test address (teorema-landing.vercel.app) is still linked from
// places outside this repo; send it to the official domain. Matches only that
// exact host, so preview deployments (other *.vercel.app hosts) keep working.
const LEGACY_HOST = "teorema-landing.vercel.app";
const OFFICIAL_ORIGIN = "https://apps.teorema.inf.br";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${OFFICIAL_ORIGIN}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
