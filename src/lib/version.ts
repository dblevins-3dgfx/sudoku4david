// Formats the build-time version strings shown in the header and Preferences.
//
// next.config.ts bakes NEXT_PUBLIC_APP_VERSION (from package.json) and
// NEXT_PUBLIC_BUILD_SHA (from GITHUB_SHA or git HEAD) into the bundle at build
// time, much like -D preprocessor defines in C/C++. Next.js replaces literal
// `process.env.NEXT_PUBLIC_*` lookups during compilation, so they must be read
// directly by name rather than destructured.

/** Formats a semver string for display (e.g. "0.1.1" -> "v0.1.1"), or "" if blank. */
export function formatVersion(version: string): string {
  const trimmed = version.trim();
  if (!trimmed) return "";
  return trimmed.startsWith("v") ? trimmed : `v${trimmed}`;
}

/** Keeps the first seven hex characters of a commit SHA, or "" if not a hex hash. */
export function shortSha(sha?: string): string {
  const trimmed = (sha ?? "").trim();
  if (!/^[0-9a-f]{4,}$/i.test(trimmed)) return "";
  return trimmed.slice(0, 7).toLowerCase();
}

/** Formats the version together with its short commit hash, e.g. "v0.1.1 (a1b2c3d)". */
export function formatBuildVersion(version: string, sha?: string): string {
  const label = formatVersion(version);
  const hash = shortSha(sha);
  if (label && hash) return `${label} (${hash})`;
  if (label) return label;
  return hash ? `(${hash})` : "";
}

/** Short version shown beside the title in the header (e.g. "v0.1.1"). */
export const APP_VERSION = formatVersion(process.env.NEXT_PUBLIC_APP_VERSION ?? "");

/** Full version with commit hash shown at the bottom of Preferences (e.g. "v0.1.1 (a1b2c3d)"). */
export const BUILD_VERSION = formatBuildVersion(
  process.env.NEXT_PUBLIC_APP_VERSION ?? "",
  process.env.NEXT_PUBLIC_BUILD_SHA,
);
