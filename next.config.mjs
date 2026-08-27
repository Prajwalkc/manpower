import { fileURLToPath } from "node:url";
import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root so stray lockfiles above this repo are ignored.
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
  // Emit a fully static site into ./out so GitHub Pages can serve it.
  output: "export",
  // Directory-style URLs (/about/index.html) — what static hosts serve best.
  trailingSlash: true,
  // The Image Optimization API needs a server; static export has none.
  images: { unoptimized: true },
  // Inline this as a literal so the preview-demand branch is statically false
  // and the mock data is tree-shaken out of the bundle entirely, rather than
  // shipping to browsers as unreachable code.
  env: {
    NEXT_PUBLIC_SHOW_PREVIEW_DEMANDS:
      process.env.NEXT_PUBLIC_SHOW_PREVIEW_DEMANDS ?? "0",
  },
};

export default nextConfig;
