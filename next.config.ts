import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

// GitHub project pages are served from /<repo>. configure-pages sets BASE_PATH
// in Actions. A local build leaves it empty and serves from the site root.
const basePath = process.env.BASE_PATH || "";

/** Reads the app version from package.json so there is one source of truth. */
function readAppVersion(): string {
  const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as { version?: string };
  return pkg.version ?? "";
}

/**
 * Short commit hash baked into the static export: GitHub Actions supplies
 * GITHUB_SHA; local builds ask git directly and fall back to empty if unavailable.
 */
function readBuildSha(): string {
  const fromEnv = process.env.GITHUB_SHA?.trim();
  if (fromEnv) return fromEnv.slice(0, 7);
  try {
    return execSync("git rev-parse --short=7 HEAD", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  // Inlined into client code at build time (like -D defines in C/C++).
  env: {
    NEXT_PUBLIC_APP_VERSION: readAppVersion(),
    NEXT_PUBLIC_BUILD_SHA: readBuildSha(),
  },
  // The dev server only allows localhost by default. Opening it at 127.0.0.1
  // needs an entry here, or the page never leaves the server-rendered shell.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
