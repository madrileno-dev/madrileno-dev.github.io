#!/bin/sh
# Builds both copies of the site into dist/: the madrileno.dev copy at the root and the
# iteratorshq.com copy under open-source/madrileno/. Expects the checkouts in .sources/.
set -eu
SOURCES="--madrileno .sources/madrileno --brand .sources/brand --ref main"

SITE_BASE=/ pnpm sync $SOURCES
SITE_BASE=/ SITE_URL="${ROOT_SITE_URL:-https://madrileno.dev}" pnpm build
# Only the canonical copy lists its pages in a sitemap.
rm -f dist/sitemap-index.xml dist/sitemap-0.xml

env -u SITE_BASE -u SITE_URL pnpm sync $SOURCES
env -u SITE_BASE -u SITE_URL pnpm build --outDir dist/open-source/madrileno
