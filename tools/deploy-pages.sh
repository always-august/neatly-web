#!/bin/sh
# dist/ 를 만들어 gh-pages 브랜치로 올린다. GitHub Pages 는 이 브랜치의 루트를 서빙한다.
set -e
cd "$(dirname "$0")/.."
node build.mjs
REMOTE=$(git remote get-url origin)
TMP=$(mktemp -d)
cp -R dist/. "$TMP"/
touch "$TMP/.nojekyll"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$OLDPWD" config user.name)" -c user.email="$(git -C "$OLDPWD" config user.email)" commit -qm "Deploy $(git -C "$OLDPWD" rev-parse --short HEAD)"
git push -qf "$REMOTE" gh-pages
echo "gh-pages 로 올렸어요"
