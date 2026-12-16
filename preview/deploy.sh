#!/bin/sh
# Publica la versión web en GitHub Pages (rama gh-pages): https://mkultra666.github.io/rpc-app/telefono/
set -e
cd "$(dirname "$0")/.."
npx expo export --platform web
mkdir -p dist/telefono
cp preview/telefono.html dist/telefono/index.html
cp dist/index.html dist/404.html   # las rutas de la app (p. ej. /evento/…) abren la app
touch dist/.nojekyll               # para que GitHub sirva la carpeta _expo
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="RPC" commit -qm "Publicar app web"
git push -q -f "$(cd .. && git remote get-url origin)" gh-pages
rm -rf .git
echo "Publicado: https://mkultra666.github.io/rpc-app/telefono/"
