import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import { readFileSync } from "node:fs";
import { BASE, CANONICAL_ORIGIN } from "./src/canonical.mjs";

// Defaults build the copy served at iteratorshq.com; SITE_URL and SITE_BASE build another copy.
const site = process.env.SITE_URL || CANONICAL_ORIGIN;
const base = process.env.SITE_BASE || BASE;
const sidebar = JSON.parse(readFileSync(new URL("./src/generated/sidebar.json", import.meta.url), "utf8"));

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  redirects: { "/docs/": `${base}docs/getting-started/` },
  integrations: [
    starlight({
      title: "madrileño",
      favicon: "/favicon.svg",
      customCss: ["./src/styles/starlight.css"],
      components: {
        Head: "./src/components/StarlightHead.astro",
        SiteTitle: "./src/components/StarlightSiteTitle.astro",
        SocialIcons: "./src/components/StarlightSocialIcons.astro",
        ThemeSelect: "./src/components/StarlightThemeSelect.astro",
      },
      head: [
        { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
        { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true } },
        { tag: "link", attrs: { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@600;700&display=swap" } },
        { tag: "meta", attrs: { property: "og:image", content: "https://raw.githubusercontent.com/madrileno-dev/.github/main/brand/png/social-backend.png" } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1280" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "640" } },
        { tag: "meta", attrs: { property: "og:image:alt", content: "madrileño, a production Scala 3 backend template" } },
        { tag: "meta", attrs: { name: "twitter:image", content: "https://raw.githubusercontent.com/madrileno-dev/.github/main/brand/png/social-backend.png" } },
        { tag: "meta", attrs: { name: "twitter:image:alt", content: "madrileño, a production Scala 3 backend template" } },
      ],
      sidebar,
      lastUpdated: false,
      expressiveCode: {
        shiki: { langAlias: { hocon: "properties" } },
      },
      plugins: [starlightLinksValidator({ errorOnLocalLinks: false, exclude: ["/support/", "/manifesto/", `${base}support/`, `${base}manifesto/`] })],
    }),
  ],
});
