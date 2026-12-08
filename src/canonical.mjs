// The canonical home of the site. Every copy points its canonical tags here.
export const CANONICAL_ORIGIN = "https://www.iteratorshq.com";
export const BASE = "/open-source/madrileno/";

/** Canonical URL of a page, given its path in the current build and that build's base. */
export function canonicalUrl(pathname, currentBase) {
  const path = pathname.slice(currentBase.replace(/\/$/, "").length);
  return `${CANONICAL_ORIGIN}${BASE.replace(/\/$/, "")}${path}`;
}
