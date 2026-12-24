#!/bin/sh
# tools/site.sh [deploy]: copies the brand files into the site, then puts it live if asked.
set -e
cd "$(dirname "$0")/.."
mkdir -p site/fonts site/kit
cp type/fonts/*.woff2 site/fonts/
cp brand/logo/icon.svg site/icon.svg
cp brand/logo/icon-180.png site/apple-touch-icon.png
cp brand/kit/scold-brand-kit.pdf site/kit/
for p in 2-logo 3-colour 4-type 5-screens; do
  cp "brand/kit/$p.png" site/kit/
  ffmpeg -v error -y -i "brand/kit/$p.png" -vf scale=1200:-2 -q:v 3 "site/kit/$p.jpg"
done
ffmpeg -v error -y -i brand/kit/1-cover.png -vf "scale=1200:-2,crop=1200:630" site/og.png
rm -f site/kit/*.zip
(cd brand && zip -qr ../site/kit/scold-logos.zip logo -x '*.pxd')
(cd type && zip -qr ../site/kit/crest-fonts.zip fonts)
[ "$1" = deploy ] || exit 0
cd site && env -u CLOUDFLARE_API_TOKEN npx -y wrangler deploy
