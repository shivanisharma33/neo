import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/**
 * `next dev` and `next build` must not share an output folder: a production build
 * wipes `.next`, which deletes the chunks a running dev server is serving and
 * causes "Cannot find module './NNN.js'" (HTTP 500). The dev server gets its own
 * folder so both can run side by side safely.
 *
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
export default function nextConfig(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    reactStrictMode: true,
    poweredByHeader: false,
    images: { formats: ["image/avif", "image/webp"] },
  };
}
