#!/bin/sh
# tools/site.sh [deploy]: writes the pages and copies the brand files into the site, then puts it live if asked.
set -e
cd "$(dirname "$0")/.."
rm -rf site/kit
mkdir -p site/fonts site/kit
python3 tools/pages.py
cp type/fonts/*.woff2 site/fonts/
cp brand/logo/icon.svg site/icon.svg
cp brand/logo/icon-180.png site/apple-touch-icon.png
cp brand/kit/scold-brand-kit.pdf site/kit/
mkdir -p site/kit/logo && cp brand/logo/*.svg site/kit/logo/
ffmpeg -v error -y -i brand/kit/1-cover.png -vf "scale=1200:-2,crop=1200:630" site/og.png
(cd brand && zip -qr ../site/kit/scold-logos.zip logo -x '*.pxd')
(cd type && zip -qr ../site/kit/crest-fonts.zip fonts)
[ "$1" = deploy ] || exit 0
cd site && env -u CLOUDFLARE_API_TOKEN npx -y wrangler deploy
