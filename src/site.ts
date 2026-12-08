export const links = {
  repo: "https://github.com/madrileno-dev/madrileno",
  frontendRepo: "https://github.com/madrileno-dev/madrileno-frontend",
  mobileRepo: "https://github.com/madrileno-dev/madrileno-mobile",
  org: "https://github.com/madrileno-dev",
  iterators: "https://www.iteratorshq.com/",
  iteratorsOpenSource: "https://www.iteratorshq.com/open-source/",
  iteratorsContact: "https://www.iteratorshq.com/contact/",
};

// Puts the build's base path in front of a link to one of the site's own pages.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const withBase = (path: string): string => `${base}${path}`;

export type NavLink = { label: string; href: string; external?: boolean; icon?: "github" };

export function navLinks(): NavLink[] {
  return [
    { label: "Docs", href: withBase("/docs/getting-started/") },
    { label: "Manifesto", href: withBase("/manifesto/") },
    { label: "Support", href: withBase("/support/") },
    { label: "GitHub", href: links.repo, external: true, icon: "github" },
  ];
}
