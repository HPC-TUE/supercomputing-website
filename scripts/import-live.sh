#!/bin/sh
# Re-import from a checkout of the live site, keep the newest press link, refresh optimized assets.
set -e
node scripts/migrate-from-mkdocs.mjs "$1"
grep -rl "ad.nl/eindhoven" src/content/news src/data/generated 2>/dev/null | xargs -I{} sed -i '' 's#https://www.ad.nl/eindhoven/chipgigant#https://www.ed.nl/regionale-economie/chipgigant#g; s#(AD.nl;#(ed.nl;#' {} || true
sed -i "" 's/"role": "Lead, Supercomputing Center"/"role": "Lead"/' src/data/generated/team.json
node scripts/optimize-assets.mjs
node scripts/compress-public.mjs
